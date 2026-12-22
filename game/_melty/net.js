// Melty Net for web games (Melty's originals): a browser client for Melty's multiplayer room servers
// (docs/melty-net.md). One dependency-free ES module, served to games as it is: no Node APIs, only the browser's
// WebSocket, DataView, Uint8Array and TextEncoder. It speaks the room servers' own wire protocol (version 1,
// services/melty-net/protocol.ts) and does what the reference client does (services/melty-net/client.ts) for a game:
// make or join a room (with Melty's join ticket), see who's in it, spawn entities and send their snapshots, draw the
// others' a little in the past (sample()), send events, and share the room's state.
//
//   import { MeltyNet, FLAG } from "./net.js";
//   const net = new MeltyNet();
//   net.on("peer-joined", (p) => console.log(`${p.name} joined`));       // listen before connect() to hear the room as it is
//   const welcome = await net.connect({ url: "wss://ue1.net.melty.gg/", game: "my-game", name: "Ann", ticket });
//   net.spawn(1, 0, [0, 0, 0, 0, 0, 0, 1], { skin: 3 }, "", FLAG.VIEWER);
//   // each frame: your player's snapshot (they go out together, one message a frame), the others drawn where sample() says
//   net.snapshot(1, me.transform(), me.animation());
//   for (const e of net.entities()) drawPuppet(e, net.sample(e.key));
//
// Not here (a web game doesn't need them, or not yet): smaller snapshots (SNAPSHOTS_V2), pacing (BUDGET), datagrams
// and direct paths, resuming a session on a new connection, the game channel, distributed and story authority,
// companions. Voice on the player's own connection (FEATURE.VOICE: C.HEAR, C.VOICE, S.VOICE, S.EAR) is opt-in via
// connect({ voice: true }); without it this client answers the server's FEATURES with 0.
//
// Payloads, spawn data, event payloads and state values: pass a Uint8Array, a string (sent as UTF-8) or anything else
// JSON can hold (sent as its JSON); what comes back is a Bytes (a Uint8Array) with .text() and .json().

// ---------------------------------------------------------------------------------------------------- the protocol
// The same numbers as services/melty-net/protocol.ts (tests/originals-net-client.test.mjs checks they stay so).

export const PROTOCOL_VERSION = 1;
/** The longest frame either side takes (its length field included). */
export const MAX_FRAME = 64 * 1024;

/** What a client sends (HELLO, SPAWN, SNAPSHOT, DESPAWN, EVENT, STATE_SET, VIEW, PING, BYE, SNAPSHOTS, TEAM, VOICE, FEATURES and HEAR here). */
export const C = Object.freeze({
  HELLO: 1,
  SPAWN: 2,
  SNAPSHOT: 3,
  DESPAWN: 4,
  EVENT: 5,
  STATE_SET: 6,
  VIEW: 7,
  PING: 8,
  BYE: 9,
  SNAPSHOTS: 10,
  TEAM: 11,
  VOICE: 12,
  DGRAM: 13,
  FEATURES: 14,
  BUDGET: 15,
  HEAR: 16,
  ACK: 17,
  CHAN: 18,
  EXITED: 19,
  AUTHORITY: 20,
  STORY: 21,
});

/** What a room server sends (this client reads REJECT to ADOPTED, PONG, TEAM, LAST, VOICE, EAR, FEATURES and RATE; it skips the rest). */
export const S = Object.freeze({
  REJECT: 100,
  WELCOME: 101,
  PEER_JOINED: 102,
  PEER_LEFT: 103,
  SPAWNED: 104,
  SNAPSHOTS: 105,
  DESPAWNED: 106,
  EVENT: 107,
  STATE: 108,
  STATE_REJECT: 109,
  MASTER: 110,
  ADOPTED: 111,
  PONG: 112,
  TEAM: 113,
  LAST: 114,
  VOICE: 115,
  EAR: 116,
  DGRAM_OFFER: 117,
  DIRECT: 118,
  FEATURES: 119,
  SNAPSHOTS_V2: 120,
  SESSION: 121,
  ACK: 122,
  RESUMED: 123,
  GOAWAY: 124,
  ROUTES: 125,
  CHAN: 126,
  RATE: 127,
  AUTHORITY: 128,
  HOST_LEFT: 129,
  STORY: 130,
});

/** HELLO's mode. */
export const MODE = Object.freeze({ CREATE: 0, JOIN: 1, COMPANION: 2, RESUME: 3 });
/** HELLO's mode with a join ticket: this bit set in the mode byte, the ticket (str) right after the room code. */
export const HELLO_TICKET = 0x80;
/** An entity's flags (SPAWN); TELEPORT also goes on a snapshot: show it there at once. */
export const FLAG = Object.freeze({ GLOBAL: 1, TELEPORT: 2, ROOM: 4, VIEWER: 8, SHARED: 16 });
/** EVENT's target. */
export const TARGET = Object.freeze({ OTHERS: 0, ALL: 1, PEER: 2, MASTER: 3, CONTROLLER: 4 });
/** S.SNAPSHOTS' last byte: how often its entries come. */
export const RATE = Object.freeze({ FULL: 0, THINNED: 1 });
/** C.PING's path bits: this client's are always WEBSOCKET. */
export const PING_PATH = Object.freeze({ DATAGRAMS: 1, DIRECT: 2, WEBSOCKET: 4 });
/** What a server can do beyond protocol 1 (S.FEATURES offers them): this client takes VOICE when connect({ voice: true }) asks for it. */
export const FEATURE = Object.freeze({ SNAPSHOTS_V2: 1, BUDGET: 2, DGRAM_AEAD: 4, VOICE: 8, TICKETS: 16, RESUME: 32, CHANNEL: 64, AUTHORITY: 128, STORY: 256 });
/** STATE_SET's version that matches whatever is there (an unconditional set). */
export const ANY_VERSION = 0xffffffff;
/** REJECT's code. */
export const REJECT = Object.freeze({
  BAD_VERSION: 1,
  BAD_HELLO: 2,
  ROOM_NOT_FOUND: 3,
  ROOM_FULL: 4,
  SERVER_FULL: 5,
  PROTOCOL: 6,
  RATE: 7,
  TIMEOUT: 8,
  CLOSING: 9,
  TICKET: 10,
});
/** A room's address as Melty passes it around (`<room code>.meltynet`). */
export const ADDRESS_SUFFIX = ".meltynet";
export const IDENTITY = Object.freeze([0, 0, 0, 0, 0, 0, 1]);

/**
 * A room server's limits (its defaults, services/melty-net/server.ts DEFAULT_LIMITS, and the lengths it checks). Going
 * over one ends the connection with a REJECT, so this client throws first, saying which.
 */
export const LIMITS = Object.freeze({
  maxEntitiesPerPeer: 256,
  maxSpawnData: 4096,
  maxSnapshotPayload: 1024,
  maxEventPayload: 8192,
  maxStateValue: 16_384,
  /** A state key's characters (1 to this). */
  maxStateKey: 128,
  /** A level's and an event type's characters (the server cuts longer ones short). */
  maxLevel: 64,
  maxEventType: 64,
  maxVoicePacket: 1000,
  messagesPerSecond: 400,
  bytesPerSecond: 256 * 1024,
});

/**
 * What this client sends a second at most, under the server's LIMITS (which count every frame, PINGs too, and every
 * byte with its WebSocket framing): what's over waits its turn, in order.
 */
const SEND_MESSAGES_PER_SECOND = 300;
const SEND_BYTES_PER_SECOND = 224 * 1024;
/** A WebSocket message's own bytes (its header and mask), counted with each frame against the server's byte limit. */
const WS_OVERHEAD = 14;
/** The most that may wait to go (bytes) before a send throws: a game sending faster than the room takes. */
const OUTBOX_MAX = 1024 * 1024;
/** A SNAPSHOTS frame's most bytes (well under MAX_FRAME), as the reference client splits them. */
const SNAPSHOTS_FRAME_MAX = 60_000;
/** Max WebSocket bufferedAmount (bytes) allowed before dropping stale live voice packets (sendVoice). */
const VOICE_BACKPRESSURE_MAX = 65_536;

// Drawing others' entities (client.ts's, the same numbers).
/** Snapshots kept an entity. */
const HISTORY = 32;
/** A snapshot within this many ms of an entity's newest is that one again. */
const SAME_MS = 1;
/** Past an entity's newest snapshot, carried on along its last motion this long (ms), then eased to a stop. */
const EXTRAPOLATE_MS = 200;
const EXTRAPOLATE_EASE_MS = 80;
const HOLD_MS = EXTRAPOLATE_MS + 2 * EXTRAPOLATE_EASE_MS;
/** A stall: time stands still for its entity up to this long (ms), then catches up this much faster than real time. */
const STRETCH_MAX_MS = 500;
const CATCH_UP = 0.3;
const BACK_MS = 2 * EXTRAPOLATE_EASE_MS;
/** Where late snapshots put an entity carried on past its newest: glided to, the difference decaying by e this often (ms). */
const CORRECT_MS = 120;
const CORRECT_MAX_MS = 1000;
const PACE_WINDOW_MS = 1000;
const VELOCITY_WINDOW_MS = 100;

/** The timings sample() uses (client.ts's): EXTRAPOLATE_MS, HOLD_MS, … */
export const TIMING = Object.freeze({
  EXTRAPOLATE_MS,
  EXTRAPOLATE_EASE_MS,
  HOLD_MS,
  STRETCH_MAX_MS,
  CATCH_UP,
  BACK_MS,
  CORRECT_MS,
  CORRECT_MAX_MS,
  PACE_WINDOW_MS,
  VELOCITY_WINDOW_MS,
});

// ------------------------------------------------------------------------------------------------------- bytes

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/** Bytes that came from the room (a payload, spawn data, an event's payload, a state value): .text() and .json() read them. */
export class Bytes extends Uint8Array {
  /** As UTF-8 text. */
  text() {
    return decoder.decode(this);
  }

  /** As JSON (undefined when empty). */
  json() {
    return this.length ? JSON.parse(this.text()) : undefined;
  }
}

const EMPTY = new Bytes(0);

/** A copy of some bytes as Bytes. */
function copyBytes(view) {
  const out = new Bytes(view.length);
  out.set(view);
  return out;
}

/**
 * What a payload, spawn data, event payload or state value is sent as: a Uint8Array (or any ArrayBuffer or view of one)
 * as it is, a string as UTF-8, null or undefined as nothing, anything else as its JSON.
 * @param {unknown} value
 * @returns {Uint8Array}
 */
export function toBytes(value) {
  if (value === undefined || value === null) return EMPTY;
  if (value instanceof Uint8Array) return value;
  if (typeof value === "string") return encoder.encode(value);
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  const json = JSON.stringify(value);
  if (json === undefined) throw new TypeError(`Melty Net: can't send ${typeof value} (a Uint8Array, a string, or something JSON holds)`);
  return encoder.encode(json);
}

// ------------------------------------------------------------------------------------------------ writing frames

/** A frame being written: its length goes first (filled in by frame()), then its type, then its fields, little-endian. */
class Writer {
  /** @param {number} type */
  constructor(type, size = 64) {
    this.buf = new Uint8Array(Math.max(16, size));
    this.view = new DataView(this.buf.buffer);
    this.at = 4;
    this.type = type;
    this.u8(type);
  }

  room(n) {
    if (this.at + n <= this.buf.length) return;
    let size = this.buf.length * 2;
    while (size < this.at + n) size *= 2;
    const next = new Uint8Array(size);
    next.set(this.buf.subarray(0, this.at));
    this.buf = next;
    this.view = new DataView(next.buffer);
  }

  u8(v) {
    this.room(1);
    this.buf[this.at] = v & 0xff;
    this.at += 1;
    return this;
  }

  u16(v) {
    this.room(2);
    this.view.setUint16(this.at, v & 0xffff, true);
    this.at += 2;
    return this;
  }

  u32(v) {
    this.room(4);
    this.view.setUint32(this.at, v >>> 0, true);
    this.at += 4;
    return this;
  }

  f32(v) {
    this.room(4);
    this.view.setFloat32(this.at, Number.isFinite(v) ? v : 0, true);
    this.at += 4;
    return this;
  }

  f64(v) {
    this.room(8);
    this.view.setFloat64(this.at, Number.isFinite(v) ? v : 0, true);
    this.at += 8;
    return this;
  }

  /** A u16 length, then the bytes. */
  bytes(v) {
    if (v.length > 0xffff) throw new RangeError(`Melty Net: bytes longer than 65535 (${v.length})`);
    this.u16(v.length);
    this.room(v.length);
    this.buf.set(v, this.at);
    this.at += v.length;
    return this;
  }

  /** A u16 length, then the UTF-8. */
  str(v) {
    const b = encoder.encode(String(v));
    if (b.length > 0xffff) throw new RangeError(`Melty Net: a string longer than 65535 bytes (${b.length})`);
    return this.bytes(b);
  }

  /** x, y, z, qx, qy, qz, qw as f32s; [x, y, z] alone is turned no way (IDENTITY's rotation). */
  transform(t) {
    const rotation = t.length <= 3 ? IDENTITY : null;
    for (let i = 0; i < 7; i++) this.f32(rotation && i >= 3 ? rotation[i] : (t[i] ?? 0));
    return this;
  }

  get size() {
    return this.at;
  }

  /** The finished frame, length first: never more than MAX_FRAME (it throws, saying so, rather than send one). */
  frame() {
    if (this.at > MAX_FRAME) throw new RangeError(`Melty Net: that message would be ${this.at} bytes (type ${this.type}); a frame is ${MAX_FRAME} at most`);
    this.view.setUint32(0, this.at - 4, true);
    return this.buf.slice(0, this.at);
  }
}

/**
 * Each message this client sends, as its frame's bytes (length first): the same bytes protocol.ts's Writer makes for
 * them. connect() and the client's methods use these; a game needn't.
 */
export const frames = Object.freeze({
  /**
   * HELLO: create (mode 0, with the room's options after) or join (mode 1, with the room's code); with a ticket, the mode
   * byte's top bit set and the ticket right after the room code.
   */
  hello({ mode, game, name, user = "", near = "", room = "", ticket = "", create = {} }) {
    const w = new Writer(C.HELLO, 96 + (ticket ? ticket.length : 0))
      .u16(PROTOCOL_VERSION)
      .u8(mode | (ticket ? HELLO_TICKET : 0))
      .str(game)
      .str(name)
      .str(user)
      .str(near)
      .str(room);
    if (ticket) w.str(ticket);
    if (mode === MODE.CREATE) {
      const o = create ?? {};
      w.u16(o.maxPlayers ?? 16).u8(o.tickRate ?? 20).f32(o.nearRadius ?? 0).f32(o.farRadius ?? 0);
      w.u8(o.teams ?? 0).u8(o.teamAssign ?? 0).u8(o.direct ?? 0);
    }
    return w.frame();
  },
  spawn(localId, kind, flags, transform, data = EMPTY, level = "") {
    return new Writer(C.SPAWN, 64 + data.length).u32(localId).u16(kind).u8(flags).transform(transform).bytes(data).str(level).frame();
  },
  snapshot(owner, localId, transform, flags, payload, at) {
    return new Writer(C.SNAPSHOT, 56 + payload.length).u16(owner).u32(localId).transform(transform).u8(flags).bytes(payload).f64(at).frame();
  },
  /**
   * SNAPSHOTS: many entities' snapshots, as few frames as they fit (each at most `most` bytes), each ending with when
   * they were taken (`at`, once: the newest's).
   * @param {{ owner: number, localId: number, transform: ArrayLike<number>, flags: number, payload: Uint8Array }[]} list
   */
  snapshots(list, at, most = SNAPSHOTS_FRAME_MAX) {
    const out = [];
    let w = null;
    let count = 0;
    const flush = () => {
      if (!w || !count) return;
      const frame = w.f64(at).frame();
      new DataView(frame.buffer).setUint16(5, count, true);
      out.push(frame);
      w = null;
      count = 0;
    };
    for (const s of list) {
      const payload = s.payload ?? EMPTY;
      if (w && (count >= 0xffff || w.size + 37 + payload.length + 8 > most)) flush();
      if (!w) w = new Writer(C.SNAPSHOTS, 1024).u16(0);
      w.u16(s.owner).u32(s.localId).transform(s.transform).u8(s.flags).bytes(payload);
      count++;
    }
    flush();
    return out;
  },
  despawn(owner, localId) {
    return new Writer(C.DESPAWN).u16(owner).u32(localId).frame();
  },
  event(target, peer, type, payload, at) {
    return new Writer(C.EVENT, 24 + type.length + payload.length).u8(target).u16(peer).str(type).bytes(payload).f64(at).frame();
  },
  /** STATE_SET: op 0 set, 1 delete. */
  stateSet(key, op, expectVersion, value = EMPTY) {
    return new Writer(C.STATE_SET, 16 + key.length + value.length).str(key).u8(op).u32(expectVersion).bytes(value).frame();
  },
  view(x, y, z) {
    return new Writer(C.VIEW).f32(x).f32(y).f32(z).frame();
  },
  ping(time, rtt = 0, path = PING_PATH.WEBSOCKET) {
    return new Writer(C.PING, 16).f64(time).u16(Math.min(0xffff, Math.max(0, Math.round(rtt)))).u8(path).frame();
  },
  bye() {
    return new Writer(C.BYE).frame();
  },
  team(team) {
    return new Writer(C.TEAM).u8(team).frame();
  },
  features(bits) {
    return new Writer(C.FEATURES, 16).u32(bits).frame();
  },
  hear(on, voiceRadius = 0) {
    return new Writer(C.HEAR, 16).u8(on ? 1 : 0).f32(Number.isFinite(voiceRadius) && voiceRadius > 0 ? voiceRadius : 0).frame();
  },
  voice(seq, opus) {
    return new Writer(C.VOICE, 16 + opus.length).u16(seq).bytes(opus).frame();
  },
});

// ------------------------------------------------------------------------------------------------ reading frames

/** A frame's fields, read in order; reading past its end throws a RangeError (the connection ends, saying why). */
class Reader {
  /** @param {Uint8Array} buf */
  constructor(buf) {
    this.buf = buf;
    this.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    this.at = 0;
  }

  need(n) {
    if (this.at + n > this.buf.length) throw new RangeError("frame ended early");
  }

  u8() {
    this.need(1);
    return this.buf[this.at++];
  }

  u16() {
    this.need(2);
    const v = this.view.getUint16(this.at, true);
    this.at += 2;
    return v;
  }

  u32() {
    this.need(4);
    const v = this.view.getUint32(this.at, true);
    this.at += 4;
    return v;
  }

  f32() {
    this.need(4);
    const v = this.view.getFloat32(this.at, true);
    this.at += 4;
    return Number.isFinite(v) ? v : 0;
  }

  f64() {
    this.need(8);
    const v = this.view.getFloat64(this.at, true);
    this.at += 8;
    return Number.isFinite(v) ? v : 0;
  }

  bytes() {
    const n = this.u16();
    this.need(n);
    const v = copyBytes(this.buf.subarray(this.at, this.at + n));
    this.at += n;
    return v;
  }

  str() {
    const n = this.u16();
    this.need(n);
    const v = decoder.decode(this.buf.subarray(this.at, this.at + n));
    this.at += n;
    return v;
  }

  transform() {
    return [this.f32(), this.f32(), this.f32(), this.f32(), this.f32(), this.f32(), this.f32()];
  }

  get done() {
    return this.at >= this.buf.length;
  }

  get left() {
    return Math.max(0, this.buf.length - this.at);
  }
}

// ------------------------------------------------------------------------------------------------------ addresses

/** Whether a host is this PC: `localhost`, 127.x.x.x or ::1 (the only hosts a ws:// address may name). */
export function isLoopbackHost(host) {
  const h = String(host).trim().toLowerCase().replace(/^\[(.*)\]$/, "$1");
  if (h === "localhost" || h === "::1") return true;
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(h);
  return m !== null && Number(m[1]) === 127 && m.slice(2).every((p) => Number(p) <= 255);
}

/**
 * Why a server address may not be used, or null when it may: wss:// goes anywhere; ws://, unencrypted, only to this PC
 * (a test's or the lab's own server), as every Melty Net client refuses it elsewhere.
 * @param {string} url
 */
export function refusedUrl(url) {
  let parsed;
  try {
    parsed = new URL(String(url ?? "").trim());
  } catch {
    return `Melty Net: "${url}" isn't an address (wss://<region>.net.melty.gg/)`;
  }
  const scheme = parsed.protocol.replace(/:$/, "").toLowerCase();
  if (scheme === "wss") return null;
  if (scheme === "ws") {
    if (isLoopbackHost(parsed.hostname)) return null;
    return `ws:// is unencrypted, so it only goes to this PC (127.0.0.1, ::1, localhost): use wss:// for ${parsed.hostname}`;
  }
  return `Melty Net: a web game reaches a room server by WebSocket (wss://, or ws:// on this PC), not ${scheme}://`;
}

/** A room's code from a code or a `.meltynet` address. */
function roomCodeOf(room) {
  return String(room).trim().toLowerCase().replace(/\.meltynet$/, "");
}

// -------------------------------------------------------------------------------------------- drawing entities

/** Position by straight line, rotation by normalized quaternion blend (the shorter way round). */
export function blend(a, b, f) {
  const t = Math.min(1, Math.max(0, f));
  let dot = a[3] * b[3] + a[4] * b[4] + a[5] * b[5] + a[6] * b[6];
  const s = dot < 0 ? -1 : 1;
  dot *= s;
  const qx = a[3] + (b[3] * s - a[3]) * t;
  const qy = a[4] + (b[4] * s - a[4]) * t;
  const qz = a[5] + (b[5] * s - a[5]) * t;
  const qw = a[6] + (b[6] * s - a[6]) * t;
  const n = Math.hypot(qx, qy, qz, qw) || 1;
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, qx / n, qy / n, qz / n, qw / n];
}

/**
 * How far along its last motion an entity is carried on, ms past its newest snapshot (in ms of that motion): all of it
 * for EXTRAPOLATE_MS, then easing to a stop; past HOLD_MS (a sender that stopped), back to where it last was over BACK_MS.
 */
function carriedOn(dt) {
  if (dt <= 0) return 0;
  if (dt <= EXTRAPOLATE_MS) return dt;
  const eased = (x) => EXTRAPOLATE_MS + EXTRAPOLATE_EASE_MS * (1 - Math.exp(-(x - EXTRAPOLATE_MS) / EXTRAPOLATE_EASE_MS));
  if (dt <= HOLD_MS) return eased(dt);
  const k = Math.min(1, (dt - HOLD_MS) / BACK_MS);
  return eased(HOLD_MS) * (1 - k * k * (3 - 2 * k));
}

/** An entity's own pace (units a ms) over the PACE_WINDOW_MS of history to its newest, not across a jump: a glide's most. */
function paceOf(h) {
  if (h.length < 2) return 0;
  const newest = h[h.length - 1].t;
  let best = 0;
  let i = h.length - 1;
  while (i > 0) {
    const b = h[i];
    if (newest - b.t > PACE_WINDOW_MS) break;
    let j = i - 1;
    let jump = b.teleport;
    while (j > 0 && b.t - h[j].t < VELOCITY_WINDOW_MS) {
      if (h[j].teleport) jump = true;
      j--;
    }
    const a = h[j];
    if (!jump && b.t > a.t) {
      const p = b.transform;
      const q = a.transform;
      best = Math.max(best, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) / (b.t - a.t));
    }
    i = j;
  }
  return best;
}

/**
 * An entity's history at a time: blended between the snapshots either side (never across a TELEPORT); past its newest
 * (ahead), carried on along its last motion (carriedOn), at its speed over VELOCITY_WINDOW_MS at least.
 */
function rawAt(h, at) {
  if (at <= h[0].t) return { transform: h[0].transform, payload: h[0].payload, next: h[0].payload, f: 0, ahead: false };
  for (let i = h.length - 1; i >= 0; i--) {
    const a = h[i];
    if (a.t > at) continue;
    const b = h[i + 1];
    if (!b) {
      const ahead = at > a.t;
      let j = i - 1;
      while (j > 0 && a.t - h[j].t < VELOCITY_WINDOW_MS && !h[j].teleport) j--;
      const before = h[j];
      if (!before || a.teleport || a.t <= before.t) return { transform: a.transform, payload: a.payload, next: a.payload, f: 0, ahead };
      const k = carriedOn(at - a.t) / (a.t - before.t);
      const p = a.transform;
      const q = before.transform;
      return { transform: [p[0] + (p[0] - q[0]) * k, p[1] + (p[1] - q[1]) * k, p[2] + (p[2] - q[2]) * k, p[3], p[4], p[5], p[6]], payload: a.payload, next: a.payload, f: 0, ahead };
    }
    if (b.teleport) return { transform: a.transform, payload: a.payload, next: b.payload, f: 0, ahead: false };
    const f = b.t > a.t ? (at - a.t) / (b.t - a.t) : 1;
    return { transform: blend(a.transform, b.transform, f), payload: a.payload, next: b.payload, f, ahead: false };
  }
  return { transform: h[0].transform, payload: h[0].payload, next: h[0].payload, f: 0, ahead: false };
}

/** A jump (a TELEPORT, a SPAWNED again): shown at once, not caught up to, and no correction glided out. */
function jumped(e) {
  e._lag = 0;
  e._shownAhead = false;
  e._correct = undefined;
}

/**
 * The time an entity is shown at: `at`, less its lag. Stalled past HOLD_MS beyond its newest, its lag grows so it's shown
 * no further (time stands still for it, up to STRETCH_MAX_MS); with newer snapshots to show, it catches up (CATCH_UP).
 */
function stretched(e, h, at) {
  const newest = h[h.length - 1].t;
  const lag = e._lag ?? 0;
  const was = e._lookedAt ?? 0;
  e._lookedAt = at;
  if (at - lag > newest + HOLD_MS) {
    if (lag >= STRETCH_MAX_MS) return at - lag;
    e._lag = Math.min(STRETCH_MAX_MS, at - newest - HOLD_MS);
    return at - e._lag;
  }
  if (lag > 0 && was && at > was) e._lag = Math.max(0, lag - Math.min(at - was, 1000) * CATCH_UP);
  return at - (e._lag ?? 0);
}

/**
 * A snapshot into an entity's history at its time: a newer one is added (true); one within SAME_MS of the newest stands
 * in for it (a jump kept); an older one is dropped.
 */
function pushSnapshot(e, at, transform, payload, teleport) {
  const h = e.history;
  const last = h.length ? h[h.length - 1] : null;
  if (last && last.t > at + SAME_MS) return false;
  if (teleport) jumped(e);
  if (last && at - last.t <= SAME_MS) {
    h[h.length - 1] = { t: last.t, transform, payload, teleport: teleport || last.teleport };
    return false;
  }
  h.push({ t: at, transform, payload, teleport });
  if (h.length > HISTORY) h.shift();
  return true;
}

/** Another player's entity (or one of the room's), as this client has it. */
class RemoteEntity {
  constructor(key, owner, localId) {
    /** "owner:localId": its name everywhere. */
    this.key = key;
    this.owner = owner;
    this.localId = localId;
    this.kind = 0;
    this.flags = 0;
    /** @type {Bytes} */
    this.data = EMPTY;
    /** The player that moves it now (its owner, or the master for a room entity whose owner left). */
    this.controller = 0;
    this.level = "";
    /** Its snapshots, oldest first: { t (server ms), transform, payload, teleport }. Read only. */
    this.history = [];
    // sample()'s own, per entity (client.ts's): its lag after a stall, when it was last looked at and shown, whether that
    // was past its newest, the place that gave, the correction being glided out, its pace then, its newest then.
    this._lag = 0;
    this._lookedAt = 0;
    this._shownAt = 0;
    this._shownAhead = false;
    this._shownRaw = undefined;
    this._correct = undefined;
    this._glidePace = 0;
    this._shownNewest = undefined;
  }
}

// ---------------------------------------------------------------------------------------------------- the client

const TARGETS = { others: TARGET.OTHERS, all: TARGET.ALL, peer: TARGET.PEER, master: TARGET.MASTER };

/** A refusal from the room server (REJECT: its code, REJECT, and its words), or the client's own reason to stop. */
export class MeltyNetError extends Error {
  constructor(message, code = 0) {
    super(message);
    this.name = "MeltyNetError";
    /** REJECT's code (0: not the server's refusal). */
    this.code = code;
  }
}

function whole(v, max, what) {
  if (!Number.isInteger(v) || v < 0 || v > max) throw new RangeError(`Melty Net: ${what} is a whole number from 0 to ${max} (not ${v})`);
  return v;
}

function transformOf(t, what = "a transform") {
  if (!t || typeof t.length !== "number" || (t.length !== 3 && t.length < 7)) throw new TypeError(`Melty Net: ${what} is [x, y, z, qx, qy, qz, qw] (or [x, y, z])`);
  return t;
}

function within(bytes, max, what) {
  if (bytes.length > max) throw new RangeError(`Melty Net: ${what} too big (${bytes.length} > ${max} bytes)`);
  return bytes;
}

function report(error) {
  if (typeof globalThis.reportError === "function") globalThis.reportError(error);
  else
    setTimeout(() => {
      throw error;
    });
}

/**
 * One player's connection to a Melty Net room. Make one, listen (on), connect() once; close() when the game leaves.
 *
 * Events (on(name, fn), each with one object): "peer-joined" { peer, name, user, team }, "peer-left" { peer },
 * "master" { peer, from }, "spawned" (a RemoteEntity), "despawned" (a RemoteEntity), "adopted" { entities }, "event"
 * { from, type, payload, at }, "state" { key, value, version, by, deleted }, "state-reject" { key, version }, "team"
 * { peer, team }, "last" { transform, level }, "voice" { peer, seq, opus, x, y, z }, "ear" { transform },
 * "features" { offered, taken, voiceSupported }, "rate" { ms }, "reject" { code, message }, "close" { reason, code, error }.
 */
export class MeltyNet {
  /**
   * @param {{ interpolationMs?: number, pingMs?: number, now?: () => number, WebSocket?: typeof WebSocket }} [options]
   *   interpolationMs: how far behind the server's clock others are drawn (100); pingMs: how often to PING (1000);
   *   now: this client's clock (Date.now); WebSocket: the WebSocket to use (the browser's).
   */
  constructor(options = {}) {
    /** How far behind the server's clock sample() draws others' entities (ms). */
    this.interpolationMs = options.interpolationMs ?? 100;
    this.pingMs = options.pingMs ?? 1000;
    /** This player's peer id in the room (1–65535; 0 until the welcome). */
    this.peer = 0;
    /** The room's code, and its address as Melty hands it to joiners (`<code>.meltynet`). */
    this.room = "";
    this.address = "";
    /** The room's master: who carries its ROOM entities. */
    this.master = 0;
    this.tickRate = 20;
    this.maxPlayers = 0;
    this.nearRadius = 0;
    this.farRadius = 0;
    /** The room's teams (0: none), and this player's (team(n) asks for another). */
    this.teams = 0;
    this.myTeam = 0;
    /** The welcome as it came (connect()'s answer), null before. */
    this.welcome = null;
    /** The round trip to the server (ms, the last PONG's), and the server's clock less this client's (ms). */
    this.rttMs = 0;
    this.clockOffsetMs = 0;
    /** How often the server would like this player's snapshots (ms, S.RATE; 0 until it says). */
    this.sendEveryMs = 0;
    /** Where this player's player last was in this room, when the room remembered it (it's back), else null. */
    this.last = null;
    /** What the server offered beyond protocol 1 (S.FEATURES). */
    this.offeredFeatures = 0;
    /** True once the server offered FEATURE.VOICE and this client negotiated it (connect({ voice: true })). */
    this.voiceSupported = false;
    this.connected = false;
    this.closed = false;

    this._now = options.now ?? Date.now;
    this._WebSocket = options.WebSocket ?? globalThis.WebSocket;
    this._ws = null;
    this._name = "";
    this._user = "";
    this._voiceEnabled = false;
    /** @type {{ on: boolean, radius: number } | null} */
    this._wantHearing = null;
    this._featuresReceived = false;
    this._listeners = new Map();
    this._peers = new Map();
    this._entities = new Map();
    this._state = new Map();
    /** This player's own entities (their localIds), against LIMITS.maxEntitiesPerPeer. */
    this._own = new Set();
    /** Room entities whose controller (the master) left: the next master's, once MASTER says who. */
    this._orphans = [];
    this._pongs = [];
    this._lastPing = 0;
    this._pinger = null;
    this._welcomed = null;
    this._failed = null;
    this._connectTimer = null;
    /** What arrived of a frame not yet whole. */
    this._pending = EMPTY;
    // Sending: frames waiting their turn (the server's rate), snapshots waiting for the end of this task (latest wins).
    this._out = [];
    this._outBytes = 0;
    this._snaps = new Map();
    this._snapsAt = 0;
    this._snapsQueued = false;
    this._msgTokens = SEND_MESSAGES_PER_SECOND;
    this._byteTokens = SEND_BYTES_PER_SECOND;
    this._tokensAt = 0;
    this._pumpTimer = null;
    this._onPageHide = null;
  }

  // ------------------------------------------------------------------------------------------------ events

  /**
   * Listen: fn gets the event's one object. Returns a function that stops listening.
   * @param {string} name
   * @param {(value: any) => void} fn
   */
  on(name, fn) {
    let set = this._listeners.get(name);
    if (!set) this._listeners.set(name, (set = new Set()));
    set.add(fn);
    return () => this.off(name, fn);
  }

  off(name, fn) {
    this._listeners.get(name)?.delete(fn);
  }

  once(name, fn) {
    const off = this.on(name, (value) => {
      off();
      fn(value);
    });
    return off;
  }

  _emit(name, value) {
    const set = this._listeners.get(name);
    if (!set) return;
    for (const fn of [...set]) {
      try {
        fn(value);
      } catch (error) {
        // A listener's bug doesn't stop the rest of what came (the next frames) from being read.
        report(error);
      }
    }
  }

  // ----------------------------------------------------------------------------------------------- connect

  /**
   * Connects and makes a room (no `room`; `create` its options) or joins one (`room`: its code or `.meltynet` address).
   * Resolves with the welcome; rejects with the server's REJECT (a MeltyNetError with its code and words), or why it
   * couldn't connect. A ws:// address to anywhere but this PC is refused before connecting.
   * @param {{ url: string, game: string, name: string, user?: string, near?: string, ticket?: string, room?: string,
   *   create?: { maxPlayers?: number, tickRate?: number, nearRadius?: number, farRadius?: number, teams?: number, teamAssign?: number },
   *   timeoutMs?: number, closeOnPageHide?: boolean, voice?: boolean, voiceRadius?: number }} options
   *   closeOnPageHide: leave (BYE) when the page goes away (true); voice: negotiate FEATURE.VOICE when offered (false);
   *   voiceRadius: when set with voice: true, automatically sends C.HEAR(true, voiceRadius) once S.FEATURES confirms voice.
   */
  connect(options) {
    let url;
    let hello;
    try {
      if (this._ws || this.closed) throw new MeltyNetError("Melty Net: this client has connected once already: make a new MeltyNet");
      if (!options || typeof options !== "object") throw new TypeError("Melty Net: connect({ url, game, name, … })");
      const refused = refusedUrl(options.url);
      if (refused) throw new MeltyNetError(refused);
      url = String(options.url).trim();
      if (typeof options.game !== "string" || !options.game.trim()) throw new TypeError("Melty Net: connect() needs the game (its id)");
      if (options.room !== undefined && options.create !== undefined) throw new TypeError("Melty Net: connect() makes a room (create) or joins one (room), not both");
      if (options.room !== undefined && !roomCodeOf(options.room)) throw new TypeError("Melty Net: connect()'s room is empty");
      this._name = String(options.name ?? "");
      this._user = String(options.user ?? "");
      this._voiceEnabled = options.voice === true;
      this.voiceSupported = false;
      this._featuresReceived = false;
      if (this._voiceEnabled && options.voiceRadius !== undefined) {
        const safeRadius = typeof options.voiceRadius === "number" && Number.isFinite(options.voiceRadius) && options.voiceRadius > 0 ? options.voiceRadius : 0;
        this._wantHearing = { on: true, radius: safeRadius };
      } else {
        this._wantHearing = null;
      }
      const join = options.room !== undefined;
      hello = frames.hello({
        mode: join ? MODE.JOIN : MODE.CREATE,
        game: options.game,
        name: this._name,
        user: this._user,
        near: String(options.near ?? ""),
        room: join ? roomCodeOf(options.room) : "",
        ticket: String(options.ticket ?? ""),
        create: options.create ?? {},
      });
      if (typeof this._WebSocket !== "function") throw new MeltyNetError("Melty Net: no WebSocket here");
    } catch (error) {
      return Promise.reject(error);
    }
    return new Promise((resolve, reject) => {
      this._welcomed = resolve;
      this._failed = reject;
      let ws;
      try {
        ws = new this._WebSocket(url);
      } catch (error) {
        this._finish({ reason: `couldn't open ${url}`, error });
        return;
      }
      this._ws = ws;
      ws.binaryType = "arraybuffer";
      // The page going away (a tab closed, another page): BYE, so the others see this player go at once rather than
      // after the server's wait for a connection that went without a word.
      if (options.closeOnPageHide !== false && typeof globalThis.addEventListener === "function") {
        this._onPageHide = () => this.close();
        globalThis.addEventListener("pagehide", this._onPageHide);
      }
      const timeoutMs = options.timeoutMs ?? 15_000;
      this._connectTimer = setTimeout(() => this._finish({ reason: `no welcome from ${url} in ${timeoutMs} ms` }), timeoutMs);
      ws.onopen = () => {
        this._tokensAt = performanceNow();
        this._enqueue(hello);
        this._pump();
      };
      ws.onmessage = (event) => this._message(event.data);
      // An error is followed by its close, which says the rest.
      ws.onerror = () => undefined;
      ws.onclose = (event) => {
        const code = event?.code ?? 0;
        const why = event?.reason ? `: ${event.reason}` : "";
        this._finish({ reason: this.connected ? `connection closed (${code}${why})` : `couldn't connect to ${url} (${code}${why})` });
      };
    });
  }

  /** Leaves the room (BYE: the others are told at once) and closes the connection. What waited to go goes first. */
  close() {
    if (this.closed) return;
    const ws = this._ws;
    if (ws && ws.readyState === 1 && this.connected) {
      this._takeSnapshots(true);
      try {
        for (const frame of this._out) ws.send(frame);
        ws.send(frames.bye());
      } catch {
        // Closing anyway.
      }
      this._out = [];
      this._outBytes = 0;
    }
    this._finish({ reason: "closed" });
  }

  /** The server's clock now, as best this client can tell (ms; from the welcome, then the quickest PONGs). */
  serverNow() {
    return this._now() + this.clockOffsetMs;
  }

  /** Bytes waiting to go (over the server's rate): a game that keeps this growing sends more than the room takes. */
  get queuedBytes() {
    return this._outBytes;
  }

  // ------------------------------------------------------------------------------------------------- players

  /** Who's in the room, this player too (me: true), by peer id. */
  players() {
    const list = [];
    if (this.peer && !this.closed) list.push({ peer: this.peer, name: this._name, user: this._user, team: this.myTeam, me: true, master: this.master === this.peer });
    for (const [peer, p] of this._peers) list.push({ peer, name: p.name, user: p.user, team: p.team, me: false, master: this.master === peer });
    return list.sort((a, b) => a.peer - b.peer);
  }

  // ------------------------------------------------------------------------------------------------ entities

  /** The others' entities (and the room's) as this client has them. */
  entities() {
    return [...this._entities.values()];
  }

  /** One by its key ("owner:localId"). */
  entity(key) {
    return this._entities.get(key);
  }

  /**
   * Starts showing an entity of this player's to the room (spawning one again moves it there at once). localId: any
   * u32 of this player's; kind: the game's own (u16); data: its spawn data (a skin, a name); level: the map it's in.
   */
  spawn(localId, kind, transform, data, level = "", flags = 0) {
    whole(localId, 0xffffffff, "an entity's localId");
    whole(kind, 0xffff, "an entity's kind");
    whole(flags, 0xff, "an entity's flags");
    transformOf(transform);
    const bytes = within(toBytes(data), LIMITS.maxSpawnData, "spawn data");
    const lvl = String(level ?? "");
    if (lvl.length > LIMITS.maxLevel) throw new RangeError(`Melty Net: a level's name is ${LIMITS.maxLevel} characters at most ("${lvl.slice(0, 20)}…")`);
    if (!this._live()) return;
    if (!this._own.has(localId) && this._own.size + this._adoptedCount() >= LIMITS.maxEntitiesPerPeer) {
      throw new RangeError(`Melty Net: too many entities (a player has at most ${LIMITS.maxEntitiesPerPeer}): despawn one first`);
    }
    this._send(frames.spawn(localId, kind, flags, transform, bytes, lvl));
    this._own.add(localId);
  }

  /**
   * Where an entity of this player's is now, and whatever the game needs with it (an animation, health…). Snapshots
   * taken in the same task (a frame's) go out together, one message; the newest of an entity's wins. teleport: show it
   * there at once (a jump); owner: an adopted room entity's original owner; at: when it was taken, on the server's
   * clock (serverNow() by default).
   */
  snapshot(localId, transform, payload, options = {}) {
    const entry = this._snapEntry({ localId, transform, payload, teleport: options.teleport, owner: options.owner }, options.at);
    if (!this._live()) return;
    this._queueSnap(entry);
    if (!this._snapsQueued) {
      this._snapsQueued = true;
      queueMicrotask(() => {
        this._snapsQueued = false;
        this._takeSnapshots(false);
        this._pump();
      });
    }
  }

  /**
   * Many entities' snapshots now, as SNAPSHOTS (one message, or as few as fit a frame): a host moving its NPCs each tick.
   * @param {{ localId: number, transform: ArrayLike<number>, payload?: unknown, teleport?: boolean, owner?: number }[]} list
   */
  snapshots(list, options = {}) {
    if (!Array.isArray(list)) throw new TypeError("Melty Net: snapshots([{ localId, transform, payload? }, …])");
    const entries = list.map((s) => this._snapEntry(s, options.at));
    if (!this._live()) return;
    for (const entry of entries) this._queueSnap(entry);
    this._takeSnapshots(true);
    this._pump();
  }

  /** Takes an entity of this player's out of the room (owner: an adopted room entity's original owner). */
  despawn(localId, owner = 0) {
    whole(localId, 0xffffffff, "an entity's localId");
    const o = this._ownerOf(owner);
    if (!this._live()) return;
    this._snaps.delete(`${o}:${localId}`);
    this._send(frames.despawn(o, localId));
    if (!o) this._own.delete(localId);
  }

  /**
   * An entity as it should be drawn now: its transform blended between the two snapshots around `at` (the server's
   * clock less interpolationMs by default), carried on a little past its newest, and the earlier snapshot's payload
   * with the next one's and how far towards it (f, 0–1). Null when there's none to draw. Sample each entity once a frame.
   * @param {string} key
   * @param {number} [at]
   */
  sample(key, at) {
    const e = this._entities.get(key);
    const h = e?.history;
    if (!e || !h || !h.length) return null;
    // Shown past its newest while it eased to a stop, and newer snapshots have come since: its time goes back to the
    // moment of its motion the place it was shown at stood for, so it goes on from there (catching up) without a glide.
    const newest = h[h.length - 1].t;
    if (e._shownAhead && e._shownNewest !== undefined && newest > e._shownNewest && e._shownAt) {
      const stood = e._shownNewest + carriedOn(e._shownAt - e._shownNewest);
      if (stood < e._shownAt) {
        e._lag = Math.min(STRETCH_MAX_MS + EXTRAPOLATE_EASE_MS, (e._lag ?? 0) + e._shownAt - stood);
        e._shownAt = stood;
      }
    }
    e._shownNewest = newest;
    const when = stretched(e, h, at ?? this.serverNow() - this.interpolationMs);
    const s = rawAt(h, when);
    // Shown past its newest, then placed elsewhere by the snapshots that came since: the difference glides out.
    const c = e._correct ?? [0, 0, 0];
    const shownAt = e._shownAt ?? 0;
    if (e._shownAhead && e._shownRaw) {
      const then = rawAt(h, shownAt).transform;
      e._glidePace = paceOf(h);
      for (let i = 0; i < 3; i++) c[i] += e._shownRaw[i] - then[i];
    }
    if (c[0] || c[1] || c[2]) {
      const pace = e._glidePace ?? 0;
      const size = Math.hypot(c[0], c[1], c[2]);
      const tau = pace > 0 ? Math.max(CORRECT_MS, Math.min(CORRECT_MAX_MS, size / pace)) : CORRECT_MS;
      const k = Math.exp(-(when > shownAt && shownAt > 0 ? when - shownAt : 0) / tau);
      for (let i = 0; i < 3; i++) c[i] *= k;
      if (Math.abs(c[0]) < 1e-6 && Math.abs(c[1]) < 1e-6 && Math.abs(c[2]) < 1e-6) c[0] = c[1] = c[2] = 0;
    }
    e._correct = c;
    e._shownAt = when;
    e._shownAhead = s.ahead;
    e._shownRaw = s.transform;
    const p = s.transform;
    const transform = c[0] || c[1] || c[2] ? [p[0] + c[0], p[1] + c[1], p[2] + c[2], p[3], p[4], p[5], p[6]] : p;
    return { transform, payload: s.payload, next: s.next, f: s.f };
  }

  // -------------------------------------------------------------------------------------------- events, state

  /**
   * Something that happened, for the others (the default), everyone ('all'), one player ('peer', with peer) or the
   * room's master ('master'). Events always arrive, in order.
   * @param {string} type
   * @param {unknown} [payload]
   * @param {{ target?: 'others' | 'all' | 'peer' | 'master', peer?: number, at?: number }} [options]
   */
  send(type, payload, options = {}) {
    const name = String(type ?? "");
    if (name.length > LIMITS.maxEventType) throw new RangeError(`Melty Net: an event's type is ${LIMITS.maxEventType} characters at most ("${name.slice(0, 20)}…")`);
    const target = TARGETS[options.target ?? "others"];
    if (target === undefined) throw new TypeError(`Melty Net: an event goes to 'others', 'all', 'peer' or 'master' (not ${options.target})`);
    const peer = target === TARGET.PEER ? whole(options.peer, 0xffff, "an event's peer") : 0;
    const bytes = within(toBytes(payload), LIMITS.maxEventPayload, "event");
    if (!this._live()) return;
    this._send(frames.event(target, peer, name, bytes, options.at ?? this.serverNow()));
  }

  /**
   * Sets a room-wide value: everyone (later joiners too) gets it ("state"). With expectVersion, only while it's still
   * that version (0: not set yet); else "state-reject".
   * @param {string} key
   * @param {unknown} value
   * @param {{ expectVersion?: number }} [options]
   */
  setState(key, value, options = {}) {
    const k = this._stateKey(key);
    const bytes = within(toBytes(value), LIMITS.maxStateValue, "state value");
    const expect = whole(options.expectVersion ?? ANY_VERSION, ANY_VERSION, "expectVersion");
    if (!this._live()) return;
    this._send(frames.stateSet(k, 0, expect, bytes));
  }

  /** Deletes a room-wide value (with expectVersion, only while it's still that version). */
  deleteState(key, options = {}) {
    const k = this._stateKey(key);
    const expect = whole(options.expectVersion ?? ANY_VERSION, ANY_VERSION, "expectVersion");
    if (!this._live()) return;
    this._send(frames.stateSet(k, 1, expect, EMPTY));
  }

  /** A room-wide value as this client last heard it: { value, version, by }, or undefined. */
  getState(key) {
    return this._state.get(key);
  }

  /** Where this player looks from, when it isn't its VIEWER entity (a free camera): what's near it comes most often. */
  view(x, y, z) {
    if (!this._live()) return;
    this._send(frames.view(x, y, z));
  }

  /** Moves this player to another team (1…the room's teams); "team" says when it has, or that it stayed (full). */
  team(n) {
    whole(n, 0xff, "a team");
    if (n < 1) throw new RangeError("Melty Net: teams are numbered from 1");
    if (!this._live()) return;
    this._send(frames.team(n));
  }

  /**
   * Starts or stops hearing other players' voices on this connection (C.HEAR, when FEATURE.VOICE was negotiated).
   * If called before S.FEATURES arrives on a voice-enabled connection, the preference is deferred and sent as soon as
   * FEATURE.VOICE negotiation completes. Spawn a FLAG.VIEWER entity so the room server knows this player's position.
   * voiceRadius: max hearing distance in game units (0: nearest speakers regardless of distance).
   */
  setHearing(on, voiceRadius = 0) {
    const radius = typeof voiceRadius === "number" && Number.isFinite(voiceRadius) && voiceRadius > 0 ? voiceRadius : 0;
    if (!this._live()) return false;
    if (this.voiceSupported) {
      this._wantHearing = { on: Boolean(on), radius };
      this._send(frames.hear(Boolean(on), radius));
      return true;
    }
    if (this._voiceEnabled && !this._featuresReceived) {
      this._wantHearing = { on: Boolean(on), radius };
      return true;
    }
    return false;
  }

  /**
   * Sends one Opus voice packet (C.VOICE, at most LIMITS.maxVoicePacket = 1000 bytes) when FEATURE.VOICE was negotiated.
   * Non-blocking: sends directly without flushing pending snapshots, and drops stale live audio (returning false) when
   * the reliable outbox is non-empty, socket bufferedAmount exceeds 64 KB, or the send-rate budget is exhausted.
   * seq: packet sequence number (u16, 0–65535).
   */
  sendVoice(seq, opusBytes) {
    whole(seq, 0xffff, "a voice packet's seq");
    if (!(opusBytes instanceof Uint8Array)) throw new TypeError("Melty Net: sendVoice() expects a Uint8Array of Opus bytes");
    within(opusBytes, LIMITS.maxVoicePacket, "voice packet");
    if (!this._live() || !this.voiceSupported) return false;
    const ws = this._ws;
    if (!ws || ws.readyState !== 1) return false;
    if (this._out.length > 0 || (ws.bufferedAmount || 0) > VOICE_BACKPRESSURE_MAX) return false;
    const frame = frames.voice(seq, opusBytes);
    const now = performanceNow();
    const dt = Math.max(0, now - this._tokensAt) / 1000;
    this._tokensAt = now;
    this._msgTokens = Math.min(SEND_MESSAGES_PER_SECOND, this._msgTokens + dt * SEND_MESSAGES_PER_SECOND);
    this._byteTokens = Math.min(SEND_BYTES_PER_SECOND, this._byteTokens + dt * SEND_BYTES_PER_SECOND);
    const cost = frame.length + WS_OVERHEAD;
    if (this._msgTokens < 1 || this._byteTokens < cost) return false;
    this._msgTokens -= 1;
    this._byteTokens -= cost;
    ws.send(frame);
    return true;
  }

  // -------------------------------------------------------------------------------------------------- inside

  /** Whether this client may send: in a room (throws before the welcome), not closed (does nothing after). */
  _live() {
    if (this.closed) return false;
    if (!this.connected) throw new MeltyNetError("Melty Net: not in a room yet (await connect() first)");
    return true;
  }

  _ownerOf(owner) {
    whole(owner ?? 0, 0xffff, "an owner");
    return owner && owner !== this.peer ? owner : 0;
  }

  _stateKey(key) {
    const k = String(key ?? "");
    if (!k || k.length > LIMITS.maxStateKey) throw new RangeError(`Melty Net: a state key is 1 to ${LIMITS.maxStateKey} characters ("${k.slice(0, 20)}")`);
    return k;
  }

  _adoptedCount() {
    let n = 0;
    for (const e of this._entities.values()) if (e.controller === this.peer && e.owner !== this.peer) n++;
    return n;
  }

  /**
   * A snapshot to queue: its transform and payload copied (it goes at the end of the task, and a game may reuse one
   * array or buffer for all its entities meanwhile).
   */
  _snapEntry(s, at) {
    whole(s?.localId, 0xffffffff, "an entity's localId");
    const t = transformOf(s.transform);
    const transform = t.length <= 3 ? [t[0], t[1], t[2], 0, 0, 0, 1] : [t[0], t[1], t[2], t[3], t[4], t[5], t[6]];
    const bytes = within(toBytes(s.payload), LIMITS.maxSnapshotPayload, "snapshot payload");
    const theirs = s.payload instanceof ArrayBuffer || ArrayBuffer.isView(s.payload);
    const payload = theirs && bytes.length ? bytes.slice() : bytes;
    const owner = this._ownerOf(s.owner);
    return { owner, localId: s.localId, transform, flags: s.teleport ? FLAG.TELEPORT : 0, payload, at: at ?? this.serverNow() };
  }

  /** A snapshot waiting to go: the newest of its entity's (a jump in one it replaces is kept). */
  _queueSnap(entry) {
    const key = `${entry.owner}:${entry.localId}`;
    const before = this._snaps.get(key);
    if (before) entry.flags |= before.flags & FLAG.TELEPORT;
    this._snaps.set(key, entry);
    if (entry.at > this._snapsAt) this._snapsAt = entry.at;
  }

  /**
   * The snapshots waiting, into the outbox: one SNAPSHOT, or SNAPSHOTS for more. Not while the outbox waits on the rate
   * (they stay latest-wins until it's clear), unless `now` (another message goes after them, or snapshots()).
   */
  _takeSnapshots(now) {
    if (!this._snaps.size || (!now && this._out.length)) return;
    const list = [...this._snaps.values()];
    this._snaps.clear();
    const at = this._snapsAt;
    this._snapsAt = 0;
    if (list.length === 1) {
      const s = list[0];
      this._enqueue(frames.snapshot(s.owner, s.localId, s.transform, s.flags, s.payload, s.at));
    } else {
      for (const frame of frames.snapshots(list, at)) this._enqueue(frame);
    }
  }

  /** A message (not a snapshot): what snapshots wait go before it, then it, in order, as the rate allows. */
  _send(frame) {
    this._takeSnapshots(true);
    this._enqueue(frame);
    this._pump();
  }

  _enqueue(frame) {
    if (this._outBytes + frame.length > OUTBOX_MAX) {
      throw new MeltyNetError(`Melty Net: sending faster than the room takes (${Math.round(this._outBytes / 1024)} KB waiting; it takes ${LIMITS.messagesPerSecond} messages and ${LIMITS.bytesPerSecond / 1024} KB a second): send less`);
    }
    this._out.push(frame);
    this._outBytes += frame.length;
  }

  /** Sends what waits, as the server's rate allows (SEND_MESSAGES_PER_SECOND, SEND_BYTES_PER_SECOND); the rest later. */
  _pump() {
    const ws = this._ws;
    if (!ws || ws.readyState !== 1 || this.closed) return;
    const now = performanceNow();
    const dt = Math.max(0, now - this._tokensAt) / 1000;
    this._tokensAt = now;
    this._msgTokens = Math.min(SEND_MESSAGES_PER_SECOND, this._msgTokens + dt * SEND_MESSAGES_PER_SECOND);
    this._byteTokens = Math.min(SEND_BYTES_PER_SECOND, this._byteTokens + dt * SEND_BYTES_PER_SECOND);
    for (;;) {
      while (this._out.length) {
        const frame = this._out[0];
        const cost = frame.length + WS_OVERHEAD;
        if (this._msgTokens < 1 || this._byteTokens < cost) break;
        this._out.shift();
        this._outBytes -= frame.length;
        this._msgTokens -= 1;
        this._byteTokens -= cost;
        ws.send(frame);
      }
      // Clear: the snapshots that waited go now.
      if (this._out.length || !this._snaps.size) break;
      this._takeSnapshots(true);
    }
    if (this._out.length && !this._pumpTimer) {
      const cost = this._out[0].length + WS_OVERHEAD;
      const wait = Math.max((1 - this._msgTokens) / SEND_MESSAGES_PER_SECOND, (cost - this._byteTokens) / SEND_BYTES_PER_SECOND) * 1000;
      this._pumpTimer = setTimeout(() => {
        this._pumpTimer = null;
        this._pump();
      }, Math.max(1, Math.ceil(wait)));
    }
  }

  /** A PING (each a little later than the last): sent at once, or not this time when the outbox waits on the rate. */
  _ping() {
    const ws = this._ws;
    if (!ws || ws.readyState !== 1 || this.closed || this._out.length) return;
    const t = Math.max(this._now(), this._lastPing + 0.001);
    this._lastPing = t;
    this._pump();
    if (this._msgTokens < 1) return;
    this._msgTokens -= 1;
    this._byteTokens -= 16 + WS_OVERHEAD;
    ws.send(frames.ping(t, this.rttMs, PING_PATH.WEBSOCKET));
  }

  /** What came: one or more whole frames (a WebSocket message's), read in order. */
  _message(data) {
    if (this.closed || !(data instanceof ArrayBuffer)) return;
    let bytes = new Uint8Array(data);
    if (this._pending.length) {
      const both = new Uint8Array(this._pending.length + bytes.length);
      both.set(this._pending);
      both.set(bytes, this._pending.length);
      bytes = both;
    }
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let at = 0;
    while (bytes.length - at >= 4) {
      const length = view.getUint32(at, true);
      if (length < 1 || length + 4 > MAX_FRAME) return this._finish({ reason: `bad message from the server (a frame of ${length} bytes)`, code: REJECT.PROTOCOL });
      if (bytes.length - at - 4 < length) break;
      const frame = bytes.subarray(at + 4, at + 4 + length);
      at += 4 + length;
      try {
        this._receive(frame);
      } catch (error) {
        if (!(error instanceof RangeError)) throw error;
        return this._finish({ reason: `bad message from the server (${error.message})`, code: REJECT.PROTOCOL, error });
      }
      if (this.closed) return;
    }
    this._pending = at < bytes.length ? bytes.slice(at) : EMPTY;
    // Timers in a hidden tab can run once a minute: what comes keeps the PINGs going (the server ends a connection
    // silent for 30 s).
    if (this.connected && this._now() - this._lastPing > this.pingMs * 1.5) this._ping();
  }

  _receive(frame) {
    const r = new Reader(frame);
    const type = r.u8();
    switch (type) {
      case S.WELCOME: {
        const peer = r.u16();
        const room = r.str();
        const master = r.u16();
        const tickRate = r.u8();
        const maxPlayers = r.u16();
        const serverTime = r.f64();
        this.clockOffsetMs = serverTime - this._now();
        const nearRadius = r.f32();
        const farRadius = r.f32();
        const teams = r.done ? 0 : r.u8();
        const team = r.done ? 0 : r.u8();
        Object.assign(this, { peer, room, address: `${room}${ADDRESS_SUFFIX}`, master, tickRate, maxPlayers, nearRadius, farRadius, teams, myTeam: team });
        this.welcome = { peer, room, address: this.address, master, tickRate, maxPlayers, serverTime, nearRadius, farRadius, teams, team };
        this.connected = true;
        clearTimeout(this._connectTimer);
        this._connectTimer = null;
        this._pinger = setInterval(() => this._ping(), this.pingMs);
        this._pinger?.unref?.();
        this._ping();
        const welcomed = this._welcomed;
        this._welcomed = this._failed = null;
        welcomed?.(this.welcome);
        return;
      }
      case S.REJECT: {
        const code = r.u8();
        const message = r.str();
        this._emit("reject", { code, message });
        this._finish({ reason: message, code, error: new MeltyNetError(message, code) });
        return;
      }
      case S.PEER_JOINED: {
        const peer = r.u16();
        const name = r.str();
        const user = r.str();
        const team = r.done ? 0 : r.u8();
        this._peers.set(peer, { name, user, team });
        this._emit("peer-joined", { peer, name, user, team });
        return;
      }
      case S.PEER_LEFT: {
        const peer = r.u16();
        this._peers.delete(peer);
        // As the server does: its room entities go to the master (the next one, when it was the master: MASTER).
        for (const e of this._entities.values()) {
          if (e.controller !== peer || !(e.flags & FLAG.ROOM)) continue;
          if (this.master !== peer) e.controller = this.master;
          else this._orphans.push(e);
        }
        this._emit("peer-left", { peer });
        return;
      }
      case S.SPAWNED: {
        const owner = r.u16();
        const localId = r.u32();
        const kind = r.u16();
        const flags = r.u8();
        const transform = r.transform();
        const data = r.bytes();
        const controller = r.u16();
        const level = r.done ? "" : r.str();
        const key = `${owner}:${localId}`;
        const e = this._entities.get(key) ?? new RemoteEntity(key, owner, localId);
        Object.assign(e, { kind, flags, data, controller, level });
        // Spawned again (a jump): its history starts over there, so it stays in time order.
        e.history = [{ t: this.serverNow() - this.interpolationMs, transform, payload: EMPTY, teleport: true }];
        e._lookedAt = 0;
        e._shownAt = 0;
        jumped(e);
        this._entities.set(key, e);
        this._emit("spawned", e);
        return;
      }
      case S.SNAPSHOTS: {
        const t = r.f64();
        const count = r.u16();
        const entries = [];
        for (let i = 0; i < count; i++) {
          const owner = r.u16();
          const localId = r.u32();
          const transform = r.transform();
          const flags = r.u8();
          const payload = r.bytes();
          entries.push({ key: `${owner}:${localId}`, transform, flags, payload, age: 0 });
        }
        // Each entry's age (how long before t it was taken), from a server that says.
        if (count && r.left >= 2 + 2 * count) {
          const n = r.u16();
          if (n === count) for (const entry of entries) entry.age = r.u16();
        }
        for (const { key, transform, flags, payload, age } of entries) {
          const e = this._entities.get(key);
          if (e) pushSnapshot(e, t - age, transform, payload, (flags & FLAG.TELEPORT) !== 0);
        }
        return;
      }
      case S.DESPAWNED: {
        const key = `${r.u16()}:${r.u32()}`;
        const e = this._entities.get(key);
        this._entities.delete(key);
        if (e) this._emit("despawned", e);
        return;
      }
      case S.EVENT: {
        const from = r.u16();
        const name = r.str();
        const payload = r.bytes();
        // When it happened, on the server's clock (NaN from a server before events had times).
        const at = r.left >= 8 ? r.f64() : NaN;
        this._emit("event", { from, type: name, payload, at });
        return;
      }
      case S.STATE: {
        const key = r.str();
        const deleted = r.u8() === 1;
        const version = r.u32();
        const by = r.u16();
        const value = r.bytes();
        if (deleted) this._state.delete(key);
        else this._state.set(key, { value, version, by });
        this._emit("state", { key, value: deleted ? null : value, version, by, deleted });
        return;
      }
      case S.STATE_REJECT: {
        const key = r.str();
        this._emit("state-reject", { key, version: r.u32() });
        return;
      }
      case S.MASTER: {
        this.master = r.u16();
        for (const e of this._orphans.splice(0)) e.controller = this.master;
        // Handed over (the master before is still here but was away): its room entities are the new one's.
        const from = r.done ? 0 : r.u16();
        if (from && from !== this.master) {
          for (const e of this._entities.values()) if (e.flags & FLAG.ROOM && e.controller === from) e.controller = this.master;
        }
        this._emit("master", { peer: this.master, from });
        return;
      }
      case S.ADOPTED: {
        const count = r.u16();
        const list = [];
        for (let i = 0; i < count; i++) {
          const owner = r.u16();
          const localId = r.u32();
          const key = `${owner}:${localId}`;
          list.push({ owner, localId, key });
          const e = this._entities.get(key);
          if (e) e.controller = this.peer;
        }
        this._emit("adopted", { entities: list });
        return;
      }
      case S.PONG: {
        const sent = r.f64();
        const server = r.f64();
        const rtt = Math.max(0, this._now() - sent);
        this._pongs.push({ rtt, offset: server - (sent + rtt / 2) });
        if (this._pongs.length > 10) this._pongs.shift();
        // The least-delayed reply says most about the clocks.
        this.clockOffsetMs = this._pongs.reduce((a, b) => (b.rtt < a.rtt ? b : a)).offset;
        this.rttMs = rtt;
        return;
      }
      case S.TEAM: {
        const peer = r.u16();
        const team = r.u8();
        if (peer === this.peer) this.myTeam = team;
        else {
          const p = this._peers.get(peer);
          if (p) p.team = team;
        }
        this._emit("team", { peer, team });
        return;
      }
      case S.LAST: {
        this.last = { transform: r.transform(), level: r.str() };
        this._emit("last", this.last);
        return;
      }
      case S.VOICE: {
        const peer = r.u16();
        const seq = r.u16();
        const x = r.f32();
        const y = r.f32();
        const z = r.f32();
        const opus = r.bytes();
        this._emit("voice", { peer, seq, opus, x, y, z });
        return;
      }
      case S.EAR: {
        const transform = r.transform();
        this._emit("ear", { transform });
        return;
      }
      case S.FEATURES: {
        // What the server can do beyond protocol 1: take FEATURE.VOICE when requested and offered, none otherwise.
        this.offeredFeatures = r.u32();
        this._featuresReceived = true;
        const take = this._voiceEnabled ? this.offeredFeatures & FEATURE.VOICE : 0;
        this.voiceSupported = (take & FEATURE.VOICE) !== 0;
        this._send(frames.features(take));
        const pendingHearing = this._wantHearing;
        this._emit("features", { offered: this.offeredFeatures, taken: take, voiceSupported: this.voiceSupported });
        if (!this.closed && this.voiceSupported && pendingHearing && this._wantHearing === pendingHearing) {
          this._send(frames.hear(pendingHearing.on, pendingHearing.radius));
        }
        return;
      }
      case S.RATE: {
        const ms = r.u16();
        if (ms !== this.sendEveryMs) {
          this.sendEveryMs = ms;
          this._emit("rate", { ms });
        }
        return;
      }
      default:
        // Something this client doesn't take (it took no features, so none should come): skipped, as the protocol says.
        return;
    }
  }

  /** The end: the connection closed, refused, or this client's close(). Said once ("close"); connect() rejects if it waited. */
  _finish({ reason, code = 0, error = null }) {
    if (this.closed) return;
    this.closed = true;
    this.connected = false;
    clearInterval(this._pinger);
    clearTimeout(this._pumpTimer);
    clearTimeout(this._connectTimer);
    this._pinger = this._pumpTimer = this._connectTimer = null;
    if (this._onPageHide) globalThis.removeEventListener?.("pagehide", this._onPageHide);
    this._onPageHide = null;
    this._snaps.clear();
    this._out = [];
    this._outBytes = 0;
    this._wantHearing = null;
    this._featuresReceived = false;
    const ws = this._ws;
    if (ws) {
      ws.onopen = ws.onmessage = ws.onerror = ws.onclose = null;
      try {
        if (ws.readyState < 2) ws.close(1000);
      } catch {
        // Gone already.
      }
    }
    const failed = this._failed;
    this._welcomed = this._failed = null;
    failed?.(error ?? new MeltyNetError(reason, code));
    this._emit("close", { reason, code, error });
  }
}

/** This client's own clock for its sending rate: monotonic where there is one. */
function performanceNow() {
  return typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
}
