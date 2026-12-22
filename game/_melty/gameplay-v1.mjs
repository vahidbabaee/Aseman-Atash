// Shared by the browser SDK and the release scanner. Only the browser loads game code.
export const GAMEPLAY_FILE = "melty.components.json";
const slots = ["movement", "camera", "physics"];
const inputs = {
  movement: ["dt", "x", "y", "z", "vx", "vy", "vz", "moveX", "moveZ"],
  camera: ["dt", "x", "y", "z", "yaw", "pitch"],
};
const buttons = ["grounded", "jump", "sprint"];
const outputs = {
  movement: ["vx", "vy", "vz"],
  camera: ["x", "y", "z", "targetX", "targetY", "targetZ"],
  physics: ["gravityY", "friction"],
};

function fail(message) {
  throw new Error(GAMEPLAY_FILE + " — " + message);
}

/** A fixed path per slot and id keeps imports local to the reviewed game. */
export function parseGameplay(text) {
  if (typeof text !== "string" || text.length > 16384) fail("Expected a small JSON manifest.");
  let data;
  try { data = JSON.parse(text); } catch { fail("Invalid JSON."); }
  const names = Object.keys(data?.slots ?? {});
  if (data?.version !== 1 || !names.length || names.some(name => !slots.includes(name)))
    fail("Use version 1 and one or more of movement, camera and physics.");
  return names.flatMap(slot => {
    const ids = data.slots[slot];
    if (!Array.isArray(ids) || !ids.length || ids.length > 32 || new Set(ids).size !== ids.length)
      fail("List 1–32 unique choices for " + slot + ", default first.");
    return ids.map(id => {
      if (typeof id !== "string" || !/^[a-z][a-z0-9-]{0,47}$/.test(id)) fail("Invalid id in " + slot + ".");
      return { slot, id, path: "gameplay/" + slot + "/" + id + ".mjs" };
    });
  });
}

// Never hand a module the scene, controller, body, or any mutable objects from the host.
function snapshot(slot, state) {
  const input = {};
  for (const key of inputs[slot]) {
    const n = state?.[key];
    if (!Number.isFinite(n)) fail(slot + " needs a finite " + key + ".");
    input[key] = n;
  }
  if (input.dt < 0) fail(slot + " needs a nonnegative time step.");
  if (slot === "movement") {
    if (input.moveX ** 2 + input.moveZ ** 2 > 1.000001) fail("Normalize the movement input.");
    for (const key of buttons) {
      if (typeof state[key] !== "boolean") fail("movement needs a boolean " + key + ".");
      input[key] = state[key];
    }
  }
  return Object.freeze(input);
}

function readValues(slot, value, label) {
  const result = {};
  for (const key of outputs[slot]) {
    const n = value?.[key];
    if (!Number.isFinite(n)) fail(label + " must return a finite " + key + ".");
    result[key] = n;
  }
  if (slot === "physics" && result.friction < 0) fail(label + " has negative friction.");
  if (slot === "camera" && result.x === result.targetX && result.y === result.targetY && result.z === result.targetZ)
    fail(label + " needs a look target distinct from its position.");
  return Object.freeze(result);
}

async function bytesFor(url) {
  const response = await fetch(url, { redirect: "error", cache: "no-store" });
  if (!response.ok) fail("Could not read " + url.pathname + ".");
  const bytes = await response.arrayBuffer();
  const hash = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  const sha256 = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, "0")).join("");
  return { bytes, sha256 };
}

async function loadPart({ path, slot }, url) {
  const { default: part } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url);
  if (part?.version !== 1 || part.slot !== slot) fail(path + " has the wrong slot or version.");
  if (slot === "physics") return readValues(slot, part.settings, path);
  if (typeof part.step !== "function" || part.step.constructor?.name === "AsyncFunction")
    fail(path + " needs a synchronous step function.");
  return part.step;
}

/** Load once at startup. Each game, player or episode has its own selection. */
export async function loadGameplay() {
  // This bridge is installed by Web Gym before the game loads. The game's page
  // is not a trust boundary. Hashes detect build drift, not dishonest games.
  const run = globalThis.__meltyGameplayRun;
  try {
    return await loadKit(run);
  } catch (error) {
    if (run) run.error = "Could not load the episode's gameplay components. Check the manifest and hashes.";
    throw error;
  }
}

async function loadKit(run) {
  // Resolve against the game's copy at runtime. A bare new URL with import.meta.url
  // is treated as an asset reference when Next bundles the shared manifest parser.
  const root = new globalThis.URL("../", import.meta.url);
  const response = await fetch(new URL(GAMEPLAY_FILE, root), { redirect: "error", cache: "no-store" });
  if (!response.ok) fail("Could not read the manifest.");
  const entries = parseGameplay(await response.text());
  const defaults = {};
  for (const { slot, id } of entries) defaults[slot] ??= id;
  const expected = run?.expected;
  const selected = { ...defaults };
  if (expected) {
    if (expected.version !== 1 || Object.keys(expected.slots ?? {}).length !== Object.keys(defaults).length)
      fail("Episode components do not match the manifest.");
    for (const slot of Object.keys(defaults)) {
      const id = expected.slots[slot]?.id;
      if (!entries.some(p => p.slot === slot && p.id === id)) fail("Missing pinned " + slot + ".");
      selected[slot] = id;
    }
  }

  const registry = new Map();
  const unavailable = [];
  const measured = {};
  const parts = run ? entries.filter(p => selected[p.slot] === p.id) : entries;
  // In a scored run, hash every selected file before executing any of them.
  // Import those exact bytes so a later network response can't change the run.
  const verified = run && await Promise.all(parts.map(async ({ slot, id, path }) => {
    const { bytes, sha256 } = await bytesFor(new URL(path, root));
    if (expected && expected.slots[slot].sha256 !== sha256) fail("Checksum mismatch for " + path + ".");
    measured[slot] = Object.freeze({ id, sha256 });
    return bytes;
  }));
  const modules = await Promise.all(parts.map(async (part, index) => {
    const blob = verified && URL.createObjectURL(new Blob([verified[index]], { type: "text/javascript" }));
    try {
      return await loadPart(part, blob || new URL(part.path, root).href);
    } catch (error) {
      if (part.id === selected[part.slot]) throw error;
      return null;
    } finally {
      if (blob) URL.revokeObjectURL(blob);
    }
  }));
  parts.forEach(({ slot, id }, i) => {
    if (!modules[i]) {
      unavailable.push(Object.freeze({ slot, id }));
      return;
    }
    if (!registry.has(slot)) registry.set(slot, new Map());
    registry.get(slot).set(id, modules[i]);
  });
  const choices = Object.freeze(Object.fromEntries([...registry].map(([slot, variants]) =>
    [slot, Object.freeze([...variants.keys()])])));
  function resolve(selection) {
    const active = { ...selected };
    for (const [slot, id] of Object.entries(selection)) {
      if (!registry.get(slot)?.has(id)) fail("Unknown selection " + slot + "/" + id + ".");
      active[slot] = id;
    }
    return active;
  }
  const recorded = Object.freeze({ version: 1, slots: Object.freeze(measured) });
  async function pin(selection = {}) {
    const active = resolve(selection);
    if (run) return recorded;
    const hashes = await Promise.all(entries.filter(p => active[p.slot] === p.id).map(async ({ slot, id, path }) => {
      const { sha256 } = await bytesFor(new URL(path, root));
      return [slot, { id, sha256 }];
    }));
    return { version: 1, slots: Object.fromEntries(hashes) };
  }
  function start(selection = {}, { locked = false } = {}) {
    let active;
    try { active = resolve(selection); }
    catch (error) {
      if (run) run.error = "The game requested a different component selection.";
      throw error;
    }
    const stable = { ...selected };
    const previous = { ...selected };
    const checked = new Set();
    let lastSwapError = null;
    if (run) run.actual = recorded;
    function step(slot, state) {
      let input;
      try { input = snapshot(slot, state); }
      catch (error) {
        if (run) run.error = "Invalid input to " + slot + ".";
        throw error;
      }
      const id = active[slot];
      const invoke = choice => readValues(slot, registry.get(slot).get(choice)(input), slot + "/" + choice);
      try {
        const result = invoke(id);
        if ((run || locked) && !checked.has(slot)) {
          const repeat = invoke(id);
          if (outputs[slot].some(key => result[key] !== repeat[key])) fail(slot + "/" + id + " must be deterministic.");
          checked.add(slot);
        }
        stable[slot] = id;
        return result;
      } catch (error) {
        if (run) run.error = "The episode's " + slot + " component failed.";
        if (run || locked || previous[slot] === id) throw error;
        const fallback = previous[slot];
        active[slot] = stable[slot] = fallback;
        lastSwapError = Object.freeze({ slot, id, fallback });
        return invoke(fallback);
      }
    }
    return Object.freeze({
      get selected() { return Object.freeze({ ...active }); },
      get lastSwapError() { return lastSwapError; },
      physics: registry.get("physics")?.get(active.physics),
      movement: registry.has("movement") ? state => step("movement", state) : undefined,
      camera: registry.has("camera") ? state => step("camera", state) : undefined,
      swap(slot, id) {
        if (run || locked) fail("Selection is locked for this episode.");
        if (slot === "physics") fail("Select physics at reset.");
        if (!registry.get(slot)?.has(id)) fail("Unknown selection " + slot + "/" + id + ".");
        if (id === active[slot]) return;
        previous[slot] = stable[slot];
        active[slot] = id;
      },
    });
  }
  return Object.freeze({ choices, unavailable: Object.freeze(unavailable), start, pin });
}
