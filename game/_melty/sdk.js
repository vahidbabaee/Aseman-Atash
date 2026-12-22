// Melty's SDK for originals (web games published on Melty). Every game's host serves it at /_melty/sdk.js:
//
//   import { melty } from "/_melty/sdk.js";
//   await melty.init();
//   melty.ready();                                   // the first frame a player can play: on Melty, its loader goes
//   melty.player                                     // { id, name, signedIn }: id is this game's own for the player
//   await melty.leaderboard("best-time").submit(4210);
//   await melty.leaderboard("best-time").top(10);    // also .me(), .around(10)
//   await melty.achievements.unlock("first-win");    // also .list()
//   await melty.content.publish("course", { data, title, description, thumb, meta });
//   await melty.content.list("course", { search, sort: "newest" });  // what players made: also .get(), .remove(),
//                                                    // .report(), .played()
//   melty.track("level_complete");                   // counted per day, no player data
//   melty.onPause((paused) => ...);                  // the window hidden or left: pause the game
//   melty.onMute((muted) => ...);                    // be quiet (hidden, or Melty's own sound over the game)
//   melty.close();                                   // close the game back to Melty (from the Esc / pause menu)
//   await melty.input.lockPointer(canvas);           // raw mouse look (unadjustedMovement with automatic fallback)
//   const mouse = melty.input.createMouseFilter();   // drops pointer-lock/tab-switch jump spikes with zero smoothing
//   melty.invite.code / melty.invite.link(code)      // a friend's invite into a room
//   await melty.invite.copy();                       // Melty copies the invite to this room (a Copy invite press)
//   const { value: room } = await melty.net.join(); // Melty Net: make a room, or join one with { room: code };
//                                                    // room is a connected MeltyNet (/_melty/net.js, net.d.ts)
//
// Every call answers { ok: true, value } or { ok: false, error, message } and never throws, so a game carries on
// whatever happens. Leaderboards, achievements and kinds of content are the ones the game's melty.json declares.
//
// Played on Melty, the game gets a play token in its address (#melty=…) from Melty's page or app; the SDK keeps it for
// the tab and takes it out of the address. Anywhere else (a game's own local server while it's made), it plays in local
// mode: a pretend player, scores, achievements and published content kept in this browser, and Melty Net only on this
// PC's room server.

const STORE = "melty.sdk";
const API = "/_melty/api/";
const onMelty = /\.play\.[a-z0-9.-]+$/i.test(location.hostname) || /\.play\.localhost$/i.test(location.hostname);

const ok = (value) => ({ ok: true, value });
const no = (error, message) => ({ ok: false, error, message });

let token = null;
let started = null;
let invite = { code: null, base: null };
/** Each room Melty took the report of: its game's join code on Melty (net/room's answer), for melty.gg/j/<code> links. */
const playCodes = new Map();
const pauses = new Set();
const mutes = new Set();
const queue = [];
let flushTimer = 0;
let pointerResetEpoch = 0;

/**
 * Tells Melty's page around the game (when there is one) where the game is: "sdk" as it starts (Melty then keeps its
 * loader over the game until "ready"), "ready" at its first playable frame. Never throws: the page may refuse.
 */
function tellPage(what) {
  try {
    if (typeof window !== "undefined" && window.parent && window.parent !== window) window.parent.postMessage({ melty: what }, "*");
  } catch {
    // The game carries on without Melty's page hearing it.
  }
}
let readied = false;

function readFragment() {
  const hash = location.hash.startsWith("#") ? location.hash.slice(1) : "";
  const params = new URLSearchParams(hash);
  const found = params.get("melty");
  const join = params.get("join");
  const base = params.get("invite");
  if (found || join || base) {
    try {
      sessionStorage.setItem(`${STORE}.play`, JSON.stringify({ token: found, join, base }));
    } catch {
      // A tab that can't keep it: this load still has it.
    }
    // Out of the address, so it isn't copied or shared with it.
    params.delete("melty");
    params.delete("join");
    params.delete("invite");
    const rest = params.toString();
    history.replaceState(history.state, "", `${location.pathname}${location.search}${rest ? `#${rest}` : ""}`);
    return { token: found, join, base };
  }
  try {
    return JSON.parse(sessionStorage.getItem(`${STORE}.play`) ?? "null") ?? {};
  } catch {
    return {};
  }
}

async function call(path, init = {}) {
  if (!onMelty) return no("unavailable", "Not on Melty: local mode.");
  try {
    const response = await fetch(`${API}${path}`, {
      ...init,
      headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}), ...(init.headers ?? {}) },
      keepalive: init.keepalive ?? false,
    });
    const body = await response.json().catch(() => null);
    if (body && typeof body.ok === "boolean") return body;
    return no("network", `Melty answered ${response.status}.`);
  } catch (error) {
    return no("network", error instanceof Error ? error.message : String(error));
  }
}

// ---------------------------------------------------------------- local mode (not on Melty)

function local(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(`${STORE}.${key}`) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}
function keep(key, value) {
  try {
    localStorage.setItem(`${STORE}.${key}`, JSON.stringify(value));
  } catch {
    // Storage off: kept for this load only.
  }
}
/** This tab's own pretend player in local mode: each tab (each window, private or not) a different name and user, so
 * the players in a room on this PC can be told apart. Kept for the tab's life in sessionStorage. */
let tabPlayer;
function localTab() {
  if (tabPlayer) return tabPlayer;
  try {
    const saved = JSON.parse(sessionStorage.getItem(`${STORE}.tab`));
    if (saved?.user?.startsWith("local-") && saved.name) return tabPlayer = saved;
  } catch {
    // A tab without storage keeps its player in memory.
  }
  const pick = words => words[Math.floor(Math.random() * words.length)];
  const color = pick(["Amber", "Cobalt", "Coral", "Golden", "Jade", "Ivory", "Silver", "Violet", "Ruby", "Indigo"]);
  const animal = pick(["Fox", "Owl", "Panda", "Otter", "Falcon", "Tiger", "Gecko", "Lynx", "Raven", "Puffin"]);
  tabPlayer = { ownerKey: crypto.randomUUID(), name: color + animal + Math.floor(10 + Math.random() * 90), user: "local-" + Math.random().toString(36).slice(2, 12) };
  try {
    sessionStorage.setItem(`${STORE}.tab`, JSON.stringify(tabPlayer));
  } catch {
    // Session storage is optional.
  }
  return tabPlayer;
}

// ---------------------------------------------------------------- the room, told to Melty

/**
 * How often a room's page says it's still in it: a little more often than a mashup host's Melty app (every minute), as
 * a hidden tab's timers run late and melty.gg counts a game gone two minutes after the last word.
 */
const ROOM_BEAT_MS = 45_000;
/** A word Melty didn't take (it couldn't answer, or a room just made wasn't listed yet) is said again this soon. */
const ROOM_RETRY_MS = 5_000;
/** How long melty.invite.copy() waits for Melty's page around the game to answer. */
const COPY_WAIT_MS = 8_000;

/**
 * On Melty, the room the player is in is told to melty.gg as it's joined, every 45 seconds while it plays, and once more
 * as the game leaves it (net/room): the player's play session holds it, so their friends see them playing and can join them, and
 * a ticket into it is had only through that session. Nothing the game does changes; a word that doesn't arrive costs
 * nothing (the next one says it again).
 */
/**
 * Whether the page is going away (a reload, a tab closed, another page): heard before the room's own client closes it
 * (this listener is added as the SDK loads, before any room's). Back from the browser's page cache, it isn't.
 */
let pageLeaving = false;
addEventListener("pagehide", () => {
  pageLeaving = true;
});
addEventListener("pageshow", () => {
  pageLeaving = false;
});

function localLobby(url, me) {
  const base = new URL(url);
  base.protocol = base.protocol === "wss:" ? "https:" : "http:";
  return async (path, body, keepalive = false) => {
    try {
      const response = await fetch(`${base.origin}/_melty_local/${path}`, {
        ...(body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...body, ...me }) } : {}),
        keepalive, signal: AbortSignal.timeout(3000),
      });
      const answer = await response.json();
      if (typeof answer?.ok === "boolean" && answer.error !== "not_found") return answer;
    } catch {
      // A standalone relay has no lobby routes.
    }
    return no("unavailable", "This room server has no lobby service.");
  };
}

function attachLobby(room, place, local, initial) {
  const raw = room.room;
  const apply = value => {
    room.code = value.shortCode ?? room.code;
    room.visibility = value.visibility ?? room.visibility;
    const play = value.playCode ?? (onMelty ? value.code : null);
    if (play) {
      playCodes.set(raw, play);
      if (room.code) playCodes.set(room.code, play);
    }
  };
  room.code = null;
  room.visibility = initial?.visibility ?? "friends";
  apply(place);
  const send = async (changes, update = false, left = false) => {
    try {
      const body = { room: raw, ...changes };
      const result = local
        ? await local(update || left ? `rooms/${room.code}/${left ? "leave" : "update"}` : "rooms", body, left)
        : await call("net/room", { method: "POST", body: JSON.stringify({ ...body, ...(left ? { left } : {}), ...(update ? { update } : {}) }), keepalive: left });
      if (result.ok && !left) apply(result.value);
      return result;
    } catch {
      return no("invalid_request", "Invalid room options.");
    }
  };
  room.setVisibility = visibility => send({ visibility }, true);
  room.setMeta = meta => send({ meta }, true);
  room.setJoinable = joinable => send({ joinable }, true);
  let retry, timer;
  const beat = async (again) => {
    if (!room.connected || room.closed) return;
    const result = await send(initial);
    if (result.ok) initial = undefined;
    else if (!local && !again && !room.closed && result.error !== "rate_limited") retry = setTimeout(() => void beat(true), ROOM_RETRY_MS);
  };
  if (!local) timer = setInterval(() => {
    clearTimeout(retry);
    void beat(false);
  }, ROOM_BEAT_MS);
  room.on("close", ({ reason } = {}) => {
    clearInterval(timer);
    clearTimeout(retry);
    if (reason === "closed" && !pageLeaving && (!local || room.code)) void send({}, false, true);
  });
  let timeout;
  return Promise.race([beat(false), new Promise(resolve => { timeout = setTimeout(resolve, 3000); })]).finally(() => clearTimeout(timeout));
}

async function listRooms(options = {}) {
  try {
    await melty.init();
    const query = new URLSearchParams();
    for (const key of ["visibility", "includeFull", "limit"]) if (options[key] !== undefined) query.set(key, String(options[key]));
    if (options.filter !== undefined) query.set("filter", JSON.stringify(options.filter));
    if (onMelty) return call("net/rooms?" + query);
    return localLobby(options.url ?? "ws://127.0.0.1:7792", localTab())("rooms?" + query);
  } catch {
    return no("invalid_request", "Invalid room search.");
  }
}

async function connectRoom(options = {}, quick = false) {
  try {
    await melty.init();
    const { MeltyNet } = await import("./net.js");
    const { room: requested, meta, filter, createIfEmpty, joinable, visibility, maxPlayers } = options;
    const url = options.url ?? "ws://127.0.0.1:7792";
    const me = onMelty ? null : localTab();
    const local = me && localLobby(url, me);
    const voice = options.voice === true;
    const voiceRadius = Number.isFinite(options.voiceRadius) && options.voiceRadius > 0 ? options.voiceRadius : 0;
    const exclude = [];
    for (;;) {
      const matching = quick && exclude.length < 3;
      const search = { filter, meta, createIfEmpty, maxPlayers, exclude };
      let asked;
      if (local) {
        if (matching) asked = await local("quick-match", search);
        else if (requested && !quick) asked = await local("resolve", { room: requested });
        if (!asked || (!quick && asked.error === "unavailable")) asked = ok({ room: quick ? undefined : requested });
      } else {
        asked = await call(matching ? "net/quick-match" : "net/ticket", {
          method: "POST", body: JSON.stringify(matching ? search : { room: quick ? undefined : requested, maxPlayers }),
        });
      }
      if (!asked.ok) return asked;
      const place = asked.value;
      const room = new MeltyNet(options.client ?? {});
      const create = {
        maxPlayers: Math.min(place.maxPlayers ?? 256, Math.max(2, Math.trunc(maxPlayers ?? 8))),
        tickRate: options.tickRate ?? 20, nearRadius: options.nearRadius ?? 0, farRadius: options.farRadius ?? 0,
        ...(options.teams ? { teams: options.teams } : {}),
      };
      try {
        await room.connect({
          ...(local ? { url, game: "local-original", user: me.user, name: me.name } : { url: place.url, game: place.game, name: place.name, user: place.user }),
          ...(place.ticket ? { ticket: place.ticket } : {}), ...(voice ? { voice: true, voiceRadius } : {}),
          ...(place.room ? { room: place.room } : { create }),
        });
      } catch (error) {
        if (matching && (error?.code === 3 || error?.code === 4) && place.room) {
          exclude.push(place.room);
          if (exclude.length === 3 && createIfEmpty === false) return no("no_rooms", "No open rooms match.");
          continue;
        }
        return no(error?.code === 4 ? "room_full" : error?.code === 3 ? "room_not_found" : "unavailable", String(error?.message ?? error));
      }
      if (voice) room.setHearing(true, voiceRadius);
      await attachLobby(room, place, local, place.room ? undefined : {
        ...(quick || visibility !== undefined ? { visibility: quick ? "public" : visibility } : {}), joinable: joinable ?? true,
        maxPlayers: room.maxPlayers ?? create.maxPlayers, meta: quick && meta === undefined ? filter : meta,
      });
      return ok(hearRoomAsItIs(room));
    }
  } catch (error) {
    return no("unavailable", String(error?.message ?? error));
  }
}

// ---------------------------------------------------------------- the room as it is when joined

// The room's join burst (who is in it, what is spawned, the shared values) reaches the client before join() answers,
// so a listener added after join() would never hear of it. Listeners for "peer-joined", "spawned" and "state" added
// after join() answered first get the room as it is then: one call per other player, per entity and per shared value,
// in a microtask (before any later message from the room), the same objects the live events carry; once() hears only
// the first.
function hearRoomAsItIs(room) {
  const on = room.on.bind(room);
  const now = {
    "peer-joined": () => room.players().filter((p) => !p.me).map((p) => ({ peer: p.peer, name: p.name, user: p.user, team: p.team })),
    spawned: () => room.entities(),
    state: () => [...(room._state ?? new Map())].map(([key, s]) => ({ key, value: s.value, version: s.version, by: s.by, deleted: false })),
  };
  room.on = (name, fn) => {
    const off = on(name, fn);
    const current = now[name];
    if (current && room.connected && !room.closed) {
      const items = current();
      queueMicrotask(() => {
        for (const item of items) {
          if (!room._listeners.get(name)?.has(fn)) return; // stopped listening (off(), or once() heard one)
          try {
            fn(item);
          } catch (error) {
            queueMicrotask(() => {
              throw error;
            });
          }
        }
      });
    }
    return off;
  };
  return room;
}

// ---------------------------------------------------------------- saves

const emptySave = (slot, storage) => ok({
  exists: false, slot, data: null, version: 0, format: null, sizeBytes: 0,
  uncompressedBytes: 0, sha256: null, meta: null, updatedAt: null, storage,
});
const saveFull = () => no("quota_exceeded", "Save storage is full or unavailable.");
const saveLarge = () => no("too_large", "This save exceeds the size limit.");
const saveText = (bytes) => new TextDecoder("utf-8", { fatal: true }).decode(bytes);
const saveTransform = async (bytes, transform) =>
  new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(transform)).arrayBuffer());

async function encodeSave(data, meta) {
  const encoder = new TextEncoder();
  const binary = data instanceof Uint8Array || data instanceof ArrayBuffer;
  const json = binary ? null : JSON.stringify(data);
  if (json === undefined) return no("invalid_save", "Expected JSON or binary data.");
  const raw = binary ? new Uint8Array(data).slice() : encoder.encode(json);
  if (!raw.length) return no("invalid_save", "Empty binary save.");
  if (raw.length > 25_165_824) return saveLarge();
  let header;
  if (meta != null) {
    if (typeof meta !== "object" || ![Object.prototype, null].includes(Object.getPrototypeOf(meta))) return no("invalid_save", "Expected metadata object.");
    const text = JSON.stringify(meta);
    const bytes = encoder.encode(text);
    if (bytes.length > 2048) return saveLarge();
    meta = JSON.parse(text);
    header = btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  }
  let bytes = raw;
  if (raw.length > 512 && typeof CompressionStream !== "undefined") {
    try {
      const zipped = await saveTransform(raw, new CompressionStream("gzip"));
      if (zipped.length < raw.length) bytes = zipped;
    } catch {
      // Identity works when compression is unavailable.
    }
  }
  if (bytes.length > 3_145_728) return saveLarge();
  return ok({ bytes, json, header, encoding: bytes === raw ? "identity" : "gzip",
    summary: { format: binary ? "binary" : "json", sizeBytes: bytes.length, uncompressedBytes: raw.length, meta: meta ?? null } });
}

async function decodeSave(summary, bytes, encoding) {
  if (encoding === "gzip") bytes = await saveTransform(bytes, new DecompressionStream("gzip"));
  const data = summary.format === "binary" ? bytes : JSON.parse(saveText(bytes));
  return ok({ ...summary, exists: true, data });
}

const DRAFT_SAVES_DISABLED = Symbol("draft_saves_disabled");

async function cloudSave(method, slot, version, file) {
  if (!onMelty) return no("unavailable", "Not on Melty: local mode.");
  const path = method === "list" ? "saves" : `saves/${slot}`;
  const ifVersion = version === undefined ? {} : { "X-Melty-Save-If-Version": String(version) };
  const init = method === "list" ? {}
    : method === "delete" ? { method: "DELETE", headers: ifVersion }
    : method === "set" ? {
      method: "POST", body: file.bytes, headers: {
        ...ifVersion, "content-type": "application/octet-stream",
        "X-Melty-Save-Format": file.summary.format, "X-Melty-Save-Encoding": file.encoding,
        ...(file.header ? { "X-Melty-Save-Meta": file.header } : {}),
      },
    } : {};
  const response = await fetch(API + path, {
    ...init,
    headers: { ...(token ? { authorization: `Bearer ${token}` } : {}), ...(init.headers ?? {}) },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    if (response.status === 403 && body?.ok === false && body?.error === "draft_saves_disabled") return DRAFT_SAVES_DISABLED;
    if (method === "get" && response.status === 404 && body?.error === "not_found") return emptySave(slot, "cloud");
    if (body && typeof body.ok === "boolean") return body;
    return no(method === "get" && response.status === 401 ? "signed_out" : "network", `Melty answered ${response.status}.`);
  }
  if (method !== "get") {
    const body = await response.json().catch(() => null);
    return body && typeof body.ok === "boolean" ? body : no("network", `Melty answered ${response.status}.`);
  }
  const field = key => response.headers.get("X-Melty-Save-" + key);
  const format = field("Format");
  if (format !== "json" && format !== "binary") return no("network", "Invalid save response.");
  const meta = field("Meta");
  return decodeSave({
    slot, version: Number(field("Version")), format, storage: "cloud",
    sizeBytes: Number(field("Size")), uncompressedBytes: Number(field("Uncompressed-Size")),
    sha256: field("Sha256"), updatedAt: field("Updated-At"),
    meta: meta ? JSON.parse(saveText(Uint8Array.from(atob(meta.replaceAll("-", "+").replaceAll("_", "/")), c => c.charCodeAt(0)))) : null,
  }, new Uint8Array(await response.arrayBuffer()), field("Encoding"));
}

let saveDatabase;
let draftSaves = false;
function openSaves() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("melty.sdk.saves.v1", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("slots", { keyPath: ["namespace", "slot"] });
    request.onsuccess = () => resolve(request.result);
    request.onerror = request.onblocked = reject;
  }).catch(() => null);
}

// The read, version check and mutation share one transaction across tabs.
function indexedSave(db, namespace, method, slot, change) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("slots", ["get", "list"].includes(method) ? "readonly" : "readwrite");
    const store = tx.objectStore("slots");
    const key = [namespace, slot];
    const request = method === "get" ? store.get(key) : store.getAll();
    let result;
    request.onsuccess = () => {
      const rows = method === "get" ? [request.result].filter(Boolean) : request.result.filter(row => row.namespace === namespace);
      result = change(rows, row => row ? store.put(row) : store.delete(key));
    };
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(tx.error);
  });
}

async function localSave(method, slot, version, file, namespace = onMelty ? "guest" : "local") {
  const db = await (saveDatabase ??= openSaves());
  if (!db && file && (file.json === null || file.summary.uncompressedBytes > 524288)) return saveFull();
  const sha256 = file && Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", file.bytes)), b => b.toString(16).padStart(2, "0")).join("");
  const change = (rows, write) => {
    const old = rows.find(row => row.slot === slot);
    const currentVersion = old?.summary.version ?? 0;
    const usedBytes = rows.reduce((n, row) => n + row.summary.sizeBytes, 0);
    const quota = { usedBytes, maxBytes: 16_777_216, maxSlots: 8 };
    if (method === "list") {
      const slots = rows.map(row => row.summary).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      return ok({ slots, quota, storage: "local" });
    }
    if (method === "get") return old ?? emptySave(slot, "local");
    if (version !== undefined && version !== currentVersion) {
      return { ...no("save_conflict", "This save changed."), currentVersion, updatedAt: old?.summary.updatedAt ?? null };
    }
    if (method === "delete") {
      if (old) write(null);
      return ok({ slot, deleted: !!old, storage: "local" });
    }
    if (!old && rows.length >= quota.maxSlots) return no("slot_limit", "No save slots left.");
    if (usedBytes - (old?.summary.sizeBytes ?? 0) + file.summary.sizeBytes > quota.maxBytes) return saveFull();
    const summary = { ...file.summary, slot, sha256, storage: "local", updatedAt: new Date().toISOString(), version: currentVersion + 1 };
    write({ namespace, slot, summary, ...(db ? { bytes: file.bytes, encoding: file.encoding } : { json: file.json }) });
    return ok(summary);
  };
  let result;
  if (db) result = await indexedSave(db, namespace, method, slot, change);
  else {
    const prefix = `${STORE}.save.${namespace}.`;
    const rows = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(prefix)) rows.push(JSON.parse(localStorage.getItem(key)));
    }
    result = change(rows, row => row ? localStorage.setItem(prefix + slot, JSON.stringify(row)) : localStorage.removeItem(prefix + slot));
  }
  if (!result.summary) return result;
  if (!db) return ok({ ...result.summary, exists: true, data: JSON.parse(result.json) });
  return decodeSave(result.summary, result.bytes, result.encoding);
}

async function saveCall(method, slot = "default", options = {}, data) {
  try {
    await melty.init();
    if (typeof slot !== "string" || !/^[a-z0-9][a-z0-9_-]{0,39}$/.test(slot)) return no("invalid_slot", "Invalid save slot.");
    const version = options.ifVersion;
    if (version !== undefined && (!Number.isSafeInteger(version) || version < 0)) return no("invalid_save", "Invalid version.");
    const encoded = method === "set" ? await encodeSave(data, options.meta) : null;
    if (encoded && !encoded.ok) return encoded;
    // A token still selects cloud storage if me failed or the token has expired.
    if (melty.env.local || (melty.env.melty && !melty.env.signedIn && !token)) {
      return await localSave(method, slot, version, encoded?.value).catch(saveFull);
    }
    if (draftSaves) {
      return await localSave(method, slot, version, encoded?.value, "draft").catch(saveFull);
    }
    const result = await cloudSave(method, slot, version, encoded?.value).catch(() => no("network", "Couldn't read this save."));
    if (result === DRAFT_SAVES_DISABLED) {
      draftSaves = true;
      return await localSave(method, slot, version, encoded?.value, "draft").catch(saveFull);
    }
    return result;
  } catch {
    return no("invalid_save", "Couldn't encode this save.");
  }
}

// ---------------------------------------------------------------- the SDK

const player = { id: null, name: null, signedIn: false };

export const melty = {
  /** Where it's playing: on Melty (signed in or a guest) or in local mode. */
  env: { melty: onMelty, local: !onMelty, signedIn: false },
  get player() {
    return { ...player };
  },
  save: {
    get: slot => saveCall("get", slot),
    set: (data, options) => saveCall("set", options?.slot, options, data),
    list: () => saveCall("list"),
    delete: (slot, options) => saveCall("delete", slot, options),
  },
  invite: {
    /** The room code a friend's invite brought the player with, or null. */
    get code() {
      return invite.code;
    },
    /**
     * A link that opens this game on Melty and joins the room with this code: melty.gg/j/<code> once Melty has the room
     * (a moment after join()), the longer link before that, which leads to the same place.
     */
    link(code) {
      if (!invite.base) return null;
      const play = playCodes.get(code);
      if (play) {
        try {
          return `${new URL(invite.base).origin}/j/${encodeURIComponent(play)}`;
        } catch {
          // A base that isn't an address: the longer link below.
        }
      }
      return `${invite.base}${invite.base.includes("?") ? "&" : "?"}join=${encodeURIComponent(code)}`;
    },
    /**
     * Melty copies the invite into this player's room and says so over the game ("Invite copied"; where the browser won't
     * let it copy, it shows the link with a Copy button). Call it from the player's own press (a Copy invite button): the
     * game itself never gets the clipboard. Answers { link, copied } (copied false: show the link for the player to copy),
     * or not ok: signed_out, no_room (no room yet), busy (asked again at once), no_press (not from the player's press),
     * unavailable (local mode, or a Melty that can't copy for the game here: show melty.invite.link(code) to copy by hand).
     */
    async copy() {
      await melty.init();
      if (!onMelty) return no("unavailable", "Not on Melty: local mode.");
      if (window.parent === window) return no("unavailable", "Melty can't copy for the game here: show the invite link instead.");
      const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
      return new Promise((resolve) => {
        const done = (answer) => {
          clearTimeout(timer);
          window.removeEventListener("message", hear);
          resolve(answer);
        };
        const hear = (event) => {
          const data = event.data;
          if (event.source !== window.parent || !data || data.melty !== "invite-copied" || data.id !== id) return;
          if (data.ok && typeof data.link !== "string") return done(no("unavailable", "Melty couldn't copy the invite."));
          done(data.ok ? ok({ link: data.link, copied: data.copied === true }) : no(String(data.error || "unavailable"), String(data.message || "Melty couldn't copy the invite.")));
        };
        const timer = setTimeout(() => done(no("unavailable", "Melty didn't answer: show the invite link instead.")), COPY_WAIT_MS);
        window.addEventListener("message", hear);
        window.parent.postMessage({ melty: "invite-copy", id }, "*");
      });
    },
  },

  /** Starts the SDK (again: the same answer). */
  init() {
    started ??= (async () => {
      tellPage("sdk");
      const found = readFragment();
      token = found.token ?? null;
      invite = { code: found.join ?? null, base: found.base ?? null };
      if (!onMelty) {
        Object.assign(player, { id: "local-player", name: localTab().name, signedIn: false });
        return ok({ ...melty.env });
      }
      const me = await call("me");
      if (me.ok) Object.assign(player, me.value);
      melty.env.signedIn = Boolean(player.signedIn);
      return ok({ ...melty.env });
    })();
    return started;
  },

  /** The first frame the player can play: Melty counts the load as done, and its loader over the game goes. */
  ready() {
    if (!readied) {
      readied = true;
      tellPage("ready");
    }
    melty.track("melty_ready");
  },

  leaderboard(key) {
    return {
      async submit(value, meta) {
        await melty.init();
        if (typeof value !== "number" || !Number.isFinite(value)) return no("invalid_run", "A score is a finite number.");
        if (!onMelty) {
          const board = local(`board.${key}`, []);
          board.push({ value, at: new Date().toISOString() });
          keep(`board.${key}`, board.slice(-200));
          return ok({ best: value, rank: null, improved: true, local: true });
        }
        return call(`scores/${encodeURIComponent(key)}`, { method: "POST", body: JSON.stringify({ value, ...(meta ? { meta } : {}) }) });
      },
      async top(limit = 10) {
        return view(key, "top", limit);
      },
      async me() {
        return view(key, "me", 1);
      },
      async around(limit = 10) {
        return view(key, "around", limit);
      },
    };
  },

  achievements: {
    async list() {
      await melty.init();
      if (!onMelty) return ok(Object.entries(local("achievements", {})).map(([id, at]) => ({ id, unlocked: true, at })));
      return call("achievements");
    },
    async unlock(id) {
      await melty.init();
      if (!onMelty) {
        const have = local("achievements", {});
        have[id] ??= new Date().toISOString();
        keep("achievements", have);
        return ok({ id, unlocked: true, local: true });
      }
      return call(`achievements/${encodeURIComponent(id)}`, { method: "POST" });
    },
  },

  /**
   * What players make in the game and share with its other players (a course, a level, a car), kept by Melty. `kind` is
   * one the game's melty.json declares ("content": [{ "kind": "course" }]); everything is this game's only.
   * An item: { id, title, description, author: { id, name }, publishedAt, plays, thumbUrl, mine, meta }.
   */
  content: {
    /**
     * Publishes one: `data` is the thing itself (anything JSON), `title` its name, `description` a line about it, `thumb`
     * a small picture (a canvas, a Blob, or a data URL: JPEG, PNG or WebP), `meta` a small object a list shows without
     * the data (a course's par and holes). Needs a signed-in player. Answers the item; the same data published again by
     * the same player is the same item, with its words and picture brought up to date.
     */
    async publish(kind, item = {}) {
      await melty.init();
      if (item === null || typeof item !== "object" || item.data === undefined || item.data === null) return no("invalid_request", "Publish { data, title }: data is the thing itself, as JSON.");
      const picture = await pictureOf(item.thumb);
      if (!picture.ok) return picture;
      const body = { data: item.data, title: item.title, description: item.description, thumb: picture.value, meta: item.meta };
      if (!onMelty) return localContent.publish(kind, body);
      let text;
      try {
        text = JSON.stringify(body);
      } catch (error) {
        return no("invalid_request", `data isn't JSON: ${error instanceof Error ? error.message : String(error)}`);
      }
      return call(`content/${encodeURIComponent(kind)}`, { method: "POST", body: text });
    },
    /**
     * A page of what players published: { items, cursor }. Options: search (words in a title or description), sort
     * ("newest", the default, or "plays": most played first), limit (up to 50), cursor (a page's own, for the next
     * page; null when there are no more), mine (true: only this player's own).
     */
    async list(kind, options = {}) {
      await melty.init();
      if (!onMelty) return localContent.list(kind, options ?? {});
      const query = new URLSearchParams();
      if (options?.search) query.set("search", String(options.search));
      if (options?.sort) query.set("sort", String(options.sort));
      if (options?.limit) query.set("limit", String(options.limit));
      if (options?.cursor) query.set("cursor", String(options.cursor));
      if (options?.mine) query.set("mine", "1");
      const asked = query.toString();
      return call(`content/${encodeURIComponent(kind)}${asked ? `?${asked}` : ""}`);
    },
    /** One item, with its `data`. */
    async get(kind, id) {
      await melty.init();
      if (!onMelty) return localContent.get(kind, id);
      return call(`content/${encodeURIComponent(kind)}/${encodeURIComponent(id)}`);
    },
    /** Takes the player's own item down. */
    async remove(kind, id) {
      await melty.init();
      if (!onMelty) return localContent.remove(kind, id);
      return call(`content/${encodeURIComponent(kind)}/${encodeURIComponent(id)}/remove`, { method: "POST" });
    },
    /** Reports one to Melty, with the player's reason: it leaves this player's lists. */
    async report(kind, id, reason) {
      await melty.init();
      if (!onMelty) return localContent.report(kind, id);
      return call(`content/${encodeURIComponent(kind)}/${encodeURIComponent(id)}/report`, { method: "POST", body: JSON.stringify({ reason: typeof reason === "string" ? reason : "" }) });
    },
    /** Counts a play of one (as the player starts it): Melty counts one a player a day, and never the author's own. */
    async played(kind, id) {
      await melty.init();
      if (!onMelty) return localContent.played(kind, id);
      return call(`content/${encodeURIComponent(kind)}/${encodeURIComponent(id)}/played`, { method: "POST" });
    },
  },

  /** Counts an event of the game's own (lowercase letters, digits, _), per day; nothing about the player is kept. */
  track(name) {
    if (typeof name !== "string" || !/^[a-z0-9_]{1,40}$/.test(name) || !onMelty) return;
    queue.push({ name });
    if (queue.length >= 50) flush();
    else if (!flushTimer) flushTimer = setTimeout(flush, 5000);
  },

  /** Calls fn(true) when the player leaves the window (hidden or another window in front), fn(false) back. */
  onPause(fn) {
    pauses.add(fn);
    return () => pauses.delete(fn);
  },

  /**
   * Calls fn(true) when the game should be quiet (the window hidden, or Melty asks: its own sound playing over the
   * game), fn(false) when it may play sound again.
   */
  onMute(fn) {
    mutes.add(fn);
    return () => mutes.delete(fn);
  },

  /**
   * Closes the game cleanly and returns the player to Melty (wired to the game's Esc / pause menu "Close Game" or
   * "Quit to Melty" button). Exits pointer lock and fullscreen if active, tells Melty's host frame ({ melty: "close" }),
   * or closes Melty Desktop's standalone player window when top-level. Dispatches a "melty:close" window event so local
   * previews and playtests can observe it. Synchronous and safe to await; never throws.
   */
  close() {
    flush();
    try {
      if (typeof document !== "undefined") {
        if (document.pointerLockElement && typeof document.exitPointerLock === "function") {
          document.exitPointerLock();
        }
        if (document.fullscreenElement && typeof document.exitFullscreen === "function") {
          void Promise.resolve(document.exitFullscreen()).catch(() => undefined);
        }
      }
    } catch {
      // Pointer lock or fullscreen may already be released.
    }
    let via = "local";
    try {
      if (typeof window !== "undefined") {
        if (typeof CustomEvent === "function" && typeof window.dispatchEvent === "function") {
          window.dispatchEvent(new CustomEvent("melty:close"));
        }
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ melty: "close" }, "*");
          via = "host";
        } else {
          if (onMelty && typeof fetch === "function") {
            void fetch("/_melty/close", { method: "POST", keepalive: true }).catch(() => undefined);
          }
          if (typeof window.close === "function") {
            window.close();
          }
          via = onMelty ? "window" : "local";
        }
      }
    } catch {
      // Host or window refused close; carry on without throwing.
    }
    return ok({ closed: true, via, ...(!onMelty ? { local: true } : {}) });
  },

  /**
   * Raw mouse-look helpers for 3D games: requests unadjusted pointer lock (bypassing Windows mouse acceleration and
   * Chromium's pointer-lock spike bug) with automatic fallback, and filters single-event OS/tab-switch jump spikes
   * without adding smoothing or sluggishness.
   */
  input: {
    async lockPointer(element) {
      const target = element ?? (typeof document !== "undefined" ? document.body : null);
      if (!target || typeof target.requestPointerLock !== "function") {
        return no("unavailable", "Pointer lock isn't supported in this browser.");
      }
      const noPressErrors = new Set(["SecurityError", "WrongDocumentError", "NotAllowedError", "AbortError", "InvalidStateError"]);
      const runRequest = async (invoke, unadjustedOnPromise) => {
        const doc = typeof document !== "undefined" ? document : null;
        const canListen = Boolean(doc && typeof doc.addEventListener === "function");
        let syncOutcome = null;
        let finishWait = null;
        const onChange = () => {
          const outcome =
            doc && doc.pointerLockElement === target
              ? ok({ unadjusted: false })
              : no("no_press", "Pointer lock was refused or unavailable.");
          if (finishWait) finishWait(outcome);
          else syncOutcome = outcome;
        };
        const onError = () => {
          const outcome = no("no_press", "Pointer lock was refused or unavailable.");
          if (finishWait) finishWait(outcome);
          else syncOutcome = outcome;
        };
        const cleanup = () => {
          if (canListen) {
            doc.removeEventListener?.("pointerlockchange", onChange);
            doc.removeEventListener?.("pointerlockerror", onError);
          }
        };
        if (canListen) {
          doc.addEventListener("pointerlockchange", onChange);
          doc.addEventListener("pointerlockerror", onError);
        }
        let ret;
        try {
          ret = invoke();
        } catch (error) {
          cleanup();
          throw error;
        }
        if (ret && typeof ret.then === "function") {
          cleanup();
          await ret;
          return ok({ unadjusted: unadjustedOnPromise });
        }
        // Non-Promise browser (Safari / Firefox < 130): requestPointerLock returns undefined and
        // silently ignores unadjustedMovement, so unadjusted is always false here.
        if (syncOutcome) {
          cleanup();
          return syncOutcome;
        }
        if (!doc) {
          cleanup();
          return no("no_press", "Pointer lock was refused or unavailable.");
        }
        if (doc.pointerLockElement === target) {
          cleanup();
          return ok({ unadjusted: false });
        }
        if (!canListen) {
          return no("no_press", "Pointer lock was refused or unavailable.");
        }
        return new Promise((resolve) => {
          let settled = false;
          const done = (answer) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            finishWait = null;
            cleanup();
            resolve(answer);
          };
          finishWait = done;
          const timer = setTimeout(() => {
            done(
              doc.pointerLockElement === target
                ? ok({ unadjusted: false })
                : no("no_press", "Pointer lock was refused or unavailable.")
            );
          }, 400);
        });
      };

      try {
        return await runRequest(() => target.requestPointerLock({ unadjustedMovement: true }), true);
      } catch (firstError) {
        const name = firstError && typeof firstError === "object" ? String(firstError.name ?? "") : "";
        if (name !== "NotSupportedError" && name !== "TypeError") {
          const message = firstError instanceof Error ? firstError.message : "Pointer lock needs a click or press.";
          return no(noPressErrors.has(name) ? "no_press" : "unavailable", message);
        }
        try {
          return await runRequest(() => target.requestPointerLock(), false);
        } catch (fallbackError) {
          const fbName = fallbackError && typeof fallbackError === "object" ? String(fallbackError.name ?? "") : "";
          const fbMessage = fallbackError instanceof Error ? fallbackError.message : String(fallbackError);
          return no(noPressErrors.has(fbName) ? "no_press" : "unavailable", fbMessage);
        }
      }
    },
    createMouseFilter({ maxSpike = 220, warmupEvents = 2, rawCeiling = 260 } = {}) {
      const capNum = Number(maxSpike);
      const cap = Number.isFinite(capNum) && capNum > 0 ? Math.max(50, capNum) : 220;
      const warmupNum = Number(warmupEvents);
      const warmup = Number.isFinite(warmupNum) ? Math.max(0, Math.floor(warmupNum)) : 2;
      const ceilNum = Number(rawCeiling);
      const ceiling = Number.isFinite(ceilNum) && ceilNum > 0 ? Math.max(50, ceilNum) : 260;
      const OUTLIER_FLOOR_PX = 150;
      const OUTLIER_RATIO = 6;
      const RECENT_PREV_RATIO = 2.5;
      const RECENT_PREV_WINDOW_MS = 40;
      const COHERENT_DROP_WINDOW_MS = 30;
      const REVERSAL_PREV_PX = 40;
      const REVERSAL_SPIKE_PX = 180;
      const REVERSAL_WINDOW_MS = 25;
      const HISTORY_SIZE = 7;
      const HISTORY_WINDOW_MS = 200;
      const readLockEl = () => (typeof document !== "undefined" && document ? (document.pointerLockElement ?? null) : null);
      const readFullscreenEl = () => (typeof document !== "undefined" && document ? (document.fullscreenElement ?? null) : null);
      const readVisible = () => (typeof document !== "undefined" && document && typeof document.visibilityState === "string" ? document.visibilityState : "visible");
      const readNow = (now) => {
        if (Number.isFinite(now) && now >= 0) return now;
        return typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
      };
      let skip = warmup;
      let raw = false;
      let lastLockEl = readLockEl();
      let lastFullscreenEl = readFullscreenEl();
      let lastVisible = readVisible();
      let lastPointerResetEpoch = pointerResetEpoch;
      const history = [];
      let pendingDrop = null;
      const clearHistory = () => {
        history.length = 0;
        pendingDrop = null;
      };
      const recentMedian = () => {
        const n = history.length;
        if (n === 0) return 0;
        const mags = history.map((entry) => entry.mag).sort((a, b) => a - b);
        const mid = n >> 1;
        return n % 2 === 1 ? mags[mid] : (mags[mid - 1] + mags[mid]) / 2;
      };
      const isCoherentWithPending = (ts, dx, dy, mag) => {
        if (!pendingDrop) return false;
        const dt = ts - pendingDrop.t;
        if (dt < 0 || dt > COHERENT_DROP_WINDOW_MS) return false;
        if (pendingDrop.dx * dx + pendingDrop.dy * dy <= 0) return false;
        return mag >= pendingDrop.mag * 0.5 && mag <= pendingDrop.mag * 2;
      };
      return {
        reset(unadjusted = raw) {
          raw = Boolean(unadjusted);
          skip = warmup;
          clearHistory();
          lastLockEl = readLockEl();
          lastFullscreenEl = readFullscreenEl();
          lastVisible = readVisible();
          lastPointerResetEpoch = pointerResetEpoch;
        },
        accept(dx, dy, now) {
          const lockEl = readLockEl();
          const fullscreenEl = readFullscreenEl();
          const vis = readVisible();
          if (
            lockEl !== lastLockEl ||
            fullscreenEl !== lastFullscreenEl ||
            (vis === "visible" && lastVisible !== "visible") ||
            pointerResetEpoch !== lastPointerResetEpoch
          ) {
            lastLockEl = lockEl;
            lastFullscreenEl = fullscreenEl;
            lastVisible = vis;
            lastPointerResetEpoch = pointerResetEpoch;
            skip = warmup;
            clearHistory();
          } else if (vis !== lastVisible) {
            lastVisible = vis;
          }
          if (!Number.isFinite(dx) || !Number.isFinite(dy)) {
            return { dx: 0, dy: 0, dropped: true };
          }
          if (skip > 0) {
            skip -= 1;
            return { dx: 0, dy: 0, dropped: true };
          }
          const ax = Math.abs(dx);
          const ay = Math.abs(dy);
          const mag = Math.max(ax, ay);
          const hardLimit = raw ? ceiling : cap;
          if (mag > hardLimit) {
            pendingDrop = null;
            return { dx: 0, dy: 0, dropped: true };
          }
          const ts = readNow(now);
          while (history.length && (ts - history[0].t > HISTORY_WINDOW_MS || ts < history[0].t)) {
            history.shift();
          }
          const coherent = isCoherentWithPending(ts, dx, dy, mag);
          const prev = history.length ? history[history.length - 1] : null;
          const isReversalFrom = (ref) =>
            Boolean(
              ref &&
                ts - ref.t >= 0 &&
                ts - ref.t <= REVERSAL_WINDOW_MS &&
                ((Math.abs(ref.dx) >= REVERSAL_PREV_PX && ax > REVERSAL_SPIKE_PX && ref.dx * dx < 0) ||
                  (Math.abs(ref.dy) >= REVERSAL_PREV_PX && ay > REVERSAL_SPIKE_PX && ref.dy * dy < 0))
            );
          if (!coherent && (isReversalFrom(prev) || isReversalFrom(pendingDrop))) {
            pendingDrop = { t: ts, dx, dy, mag };
            return { dx: 0, dy: 0, dropped: true };
          }
          if (!coherent && mag > OUTLIER_FLOOR_PX) {
            const med = recentMedian();
            const sameDirPrev =
              prev && ts - prev.t <= RECENT_PREV_WINDOW_MS && prev.dx * dx + prev.dy * dy > 0 ? prev.mag : 0;
            const outlierLimit = Math.max(OUTLIER_FLOOR_PX, med * OUTLIER_RATIO, sameDirPrev * RECENT_PREV_RATIO);
            if (mag > outlierLimit) {
              pendingDrop = { t: ts, dx, dy, mag };
              return { dx: 0, dy: 0, dropped: true };
            }
          }
          pendingDrop = null;
          if (mag > 0) {
            history.push({ t: ts, dx, dy, mag });
            if (history.length > HISTORY_SIZE) history.shift();
          }
          return { dx, dy, dropped: false };
        },
      };
    },
  },

  net: {
    join: options => connectRoom(options),
    listRooms,
    quickMatch: options => connectRoom(options, true),
  },
};

async function view(key, which, limit) {
  await melty.init();
  if (!onMelty) {
    const board = local(`board.${key}`, []).slice().sort((a, b) => b.value - a.value);
    return ok({ board: key, entries: board.slice(0, limit).map((entry, index) => ({ rank: index + 1, player: { id: "local-player", name: "You" }, value: entry.value, at: entry.at, me: true })), local: true });
  }
  return call(`scores/${encodeURIComponent(key)}?view=${which}&limit=${limit}`);
}

// ---------------------------------------------------------------- content

/** A picture for publishing, as a data URL: from a canvas, a Blob, or a data URL already. */
async function pictureOf(thumb) {
  if (thumb === undefined || thumb === null || thumb === "") return ok(null);
  if (typeof thumb === "string") return ok(thumb);
  try {
    if (typeof thumb.toDataURL === "function") return ok(thumb.toDataURL("image/jpeg", 0.8));
    if (typeof Blob !== "undefined" && thumb instanceof Blob) {
      return ok(
        await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(reader.error ?? new Error("The picture couldn't be read."));
          reader.readAsDataURL(thumb);
        })
      );
    }
  } catch (error) {
    return no("invalid_request", `thumb couldn't be read: ${error instanceof Error ? error.message : String(error)}`);
  }
  return no("invalid_request", "thumb is a canvas, a Blob or a data URL.");
}

/**
 * Local mode's content: kept in this browser, the pretend player the author of all of it, so a game's builder and
 * browser work before it's on Melty. The same answers as Melty's, each marked local; the newest 100 of a kind are kept.
 */
const localContent = {
  kind(kind) {
    return typeof kind === "string" && /^[a-z0-9][a-z0-9_-]{0,39}$/.test(kind) ? null : no("invalid_kind", "A kind is lowercase letters, digits, - and _ (up to 40), declared in melty.json.");
  },
  shown(item) {
    return { id: item.id, title: item.title, description: item.description, author: { id: "local-player", name: "You" }, publishedAt: item.publishedAt, plays: item.plays, thumbUrl: item.thumb ?? null, mine: true, meta: item.meta ?? null, local: true };
  },
  publish(kind, body) {
    const bad = this.kind(kind);
    if (bad) return bad;
    let data;
    try {
      data = JSON.stringify(body.data);
    } catch (error) {
      return no("invalid_request", `data isn't JSON: ${error instanceof Error ? error.message : String(error)}`);
    }
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title) return no("invalid_request", "It needs a title.");
    if ([...title].length > 60) return no("invalid_request", "A title is at most 60 characters.");
    const description = typeof body.description === "string" ? body.description.trim() : "";
    if ([...description].length > 300) return no("invalid_request", "A description is at most 300 characters.");
    const items = local(`content.${kind}`, []);
    const same = items.find((each) => each.data === data);
    const item = same ?? { id: `local-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`, data, plays: 0, publishedAt: new Date().toISOString() };
    Object.assign(item, { title, description, meta: body.meta && typeof body.meta === "object" ? body.meta : null, thumb: body.thumb ?? item.thumb ?? null });
    if (!same) items.push(item);
    keep(`content.${kind}`, items.slice(-100));
    return ok({ ...this.shown(item), ...(same ? { existing: true } : {}) });
  },
  list(kind, options) {
    const bad = this.kind(kind);
    if (bad) return bad;
    const search = typeof options.search === "string" ? options.search.trim().toLowerCase() : "";
    const limit = Math.max(1, Math.min(50, Math.floor(Number(options.limit)) || 20));
    const from = Math.max(0, Math.floor(Number(options.cursor)) || 0);
    const items = local(`content.${kind}`, [])
      .filter((each) => !each.reported && (!search || `${each.title} ${each.description}`.toLowerCase().includes(search)))
      .sort((a, b) => (options.sort === "plays" ? b.plays - a.plays : 0) || (a.publishedAt < b.publishedAt ? 1 : -1));
    return ok({ items: items.slice(from, from + limit).map((each) => this.shown(each)), cursor: items.length > from + limit ? String(from + limit) : null, local: true });
  },
  find(kind, id) {
    const items = local(`content.${kind}`, []);
    return { items, item: items.find((each) => each.id === id) };
  },
  get(kind, id) {
    const bad = this.kind(kind);
    if (bad) return bad;
    const { item } = this.find(kind, id);
    if (!item) return no("not_found", "No such item: it may have been removed.");
    let data = null;
    try {
      data = JSON.parse(item.data);
    } catch {
      // Kept text that isn't JSON any more: nothing to give.
    }
    return ok({ ...this.shown(item), data });
  },
  remove(kind, id) {
    const bad = this.kind(kind);
    if (bad) return bad;
    const { items, item } = this.find(kind, id);
    if (!item) return no("not_found", "No such item: it may have been removed.");
    keep(`content.${kind}`, items.filter((each) => each !== item));
    return ok({ id, removed: true, local: true });
  },
  report(kind, id) {
    const bad = this.kind(kind);
    if (bad) return bad;
    const { items, item } = this.find(kind, id);
    if (!item) return no("not_found", "No such item: it may have been removed.");
    item.reported = true;
    keep(`content.${kind}`, items);
    return ok({ id, reported: true, local: true });
  },
  played(kind, id) {
    const bad = this.kind(kind);
    if (bad) return bad;
    const { items, item } = this.find(kind, id);
    if (!item) return no("not_found", "No such item: it may have been removed.");
    item.plays += 1;
    keep(`content.${kind}`, items);
    return ok({ counted: true, plays: item.plays, local: true });
  },
};

function flush() {
  clearTimeout(flushTimer);
  flushTimer = 0;
  if (!queue.length) return;
  const events = queue.splice(0, 100);
  void call("events", { method: "POST", body: JSON.stringify({ events }), keepalive: true });
}

function tell(fns, value) {
  for (const fn of fns) {
    try {
      fn(value);
    } catch {
      // A game's own handler failing doesn't stop the others.
    }
  }
}
const paused = (value) => tell(pauses, value);
let hostMuted = false;
const muted = () => tell(mutes, hostMuted || document.hidden);
addEventListener("visibilitychange", () => {
  if (typeof document !== "undefined" && !document.hidden) pointerResetEpoch += 1;
  paused(document.hidden);
  muted();
});
// Melty's page or app around the game: { melty: "mute", muted } (only Melty frames a game: its policy says who may).
addEventListener("message", (event) => {
  const data = event.data;
  if (event.source !== parent || parent === window || !data) return;
  // Replaying a missed notification must never initialize a game, report a
  // second play, or uncover the frame before the game actually said ready.
  if (data.melty === "ready-query") {
    if (readied) tellPage("ready");
    else if (started) tellPage("sdk");
    return;
  }
  if (data.melty !== "mute" || typeof data.muted !== "boolean") return;
  hostMuted = data.muted;
  muted();
});
addEventListener("blur", () => paused(true));
addEventListener("focus", () => {
  pointerResetEpoch += 1;
  paused(false);
});
addEventListener("pagehide", flush);

export default melty;
