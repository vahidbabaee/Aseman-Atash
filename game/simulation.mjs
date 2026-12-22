import {preferences,tx,baseName,english,onLocale} from './language.mjs'
import {exhaust,kindle,launchShot} from './ignition.mjs'
import {driverPose,boardingPath,boardingCamera} from './motion.mjs'
import {trimVehicle} from './convoy.mjs'
import {minimap,loadMaps,terrainMap,baseMap} from './navigation.mjs'
import {plants} from "./flora.mjs"
import {installRoad} from './highway.mjs'
import {loadSky,daylight,mountain} from './atmosphere.mjs'
import {livery} from './livery.mjs'
import {route,legIndex,scenic,fromRoad,grade} from './land.mjs'
import {furnish,tunnel,loadStation,grounding,bigScreen} from './bunker.mjs'
import {loadGameplay} from '/_melty/gameplay-v1.mjs'
import {loadCrew,Crew as sh} from './crew.mjs'
import {loadSurfaces,finishMaterials,layers} from './finishes.mjs'
import {melty,firstFrame,onPause,setVolume,book,reward,placePlayer} from './station.mjs'
import {architecture} from './architecture.mjs'
import { T as ii, Sky as Ma } from "./renderer.mjs";
const {Vector4:Ae,Euler:Ai,NormalBlending:As,SphereGeometry:Be,NoColorSpace:Cn,Scene:En,PointLight:Es,Quaternion:Fe,HemisphereLight:Fr,DirectionalLight:Gr,RepeatWrapping:Gs,Points:Ir,PCFShadowMap:Js,CylinderGeometry:Jt,DynamicDrawUsage:Nc,ClampToEdgeWrapping:Ni,CatmullRomCurve3:Nr,WebGLRenderer:Oc,FogExp2:Pr,PlaneGeometry:Qt,Vector3:R,InstancedMesh:Ri,TorusGeometry:Tn,UnsignedByteType:Ui,CircleGeometry:Vn,AmbientLight:Vr,Matrix4:Vt,InstancedBufferGeometry:Wr,IcosahedronGeometry:Ys,Shape:Zi,RedFormat:Zr,RingGeometry:Zs,MeshBasicMaterial:Zt,AdditiveBlending:_i,Vector2:at,LatheGeometry:bs,BufferAttribute:ce,ConeGeometry:dn,MeshStandardMaterial:ee,ShaderMaterial:ei,HalfFloatType:fn,Mesh:ht,PMREMGenerator:jr,SRGBColorSpace:ke,DataTexture:ki,Group:kt,ACESFilmicToneMapping:oa,ShaderChunk:pe,BackSide:pi,DoubleSide:qe,BoxGeometry:re,PerspectiveCamera:ri,BufferGeometry:te,WebGLRenderTarget:ui,Color:ut,CanvasTexture:vi,Object3D:we,InstancedBufferAttribute:wn,OrthographicCamera:ws,MathUtils:xa,ExtrudeGeometry:yn,LinearFilter:ze,TubeGeometry:zr}=ii;
 var b0 = Math.PI * 2,
  Dt = (r, t, e) => (r < t ? t : r > e ? e : r),
  Yt = (r, t, e) => r + (t - r) * e,
  X2 = (r) => (r < 0 ? 0 : r > 1 ? 1 : r);
 function Ue(r, t, e) {
  let i = X2((e - r) / (t - r));
  return i * i * (3 - 2 * i);
 }
 var Xe = (r, t, e, i) => Yt(r, t, 1 - Math.exp(-e * i));
 function Bc(r) {
  for (; r > Math.PI;) r -= b0;
  for (; r < -Math.PI;) r += b0;
  return r;
 }
 var S0 = (r, t) => Bc(t - r);
 function E0(r, t, e, i) {
  return r + S0(r, t) * (1 - Math.exp(-e * i));
 }
 var w0 = (r) => (r * Math.PI) / 180;
 function Si(r) {
  let t = r >>> 0;
  return function () {
   t = (t + 1831565813) >>> 0;
   let e = t;
   return ((e = Math.imul(e ^ (e >>> 15), e | 1)), (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)), ((e ^ (e >>> 14)) >>> 0) / 4294967296);
  };
 }
 function Jr(r = 1) {
  let t = Si(r),
   e = new Uint8Array(512),
   i = new Uint8Array(256);
  for (let c = 0; c < 256; c++) i[c] = c;
  for (let c = 255; c > 0; c--) {
   let h = (t() * (c + 1)) | 0,
    d = i[c];
   ((i[c] = i[h]), (i[h] = d));
  }
  for (let c = 0; c < 512; c++) e[c] = i[c & 255];
  let n = new Float32Array(256),
   s = new Float32Array(256);
  for (let c = 0; c < 256; c++) {
   let h = t() * b0;
   ((n[c] = Math.cos(h)), (s[c] = Math.sin(h)));
  }
  let o = (c) => c * c * c * (c * (c * 6 - 15) + 10);
  function a(c, h) {
   let d = Math.floor(c),
    p = Math.floor(h),
    f = c - d,
    u = h - p,
    x = d & 255,
    m = p & 255,
    g = e[e[x] + m],
    y = e[e[x + 1] + m],
    v = e[e[x] + m + 1],
    M = e[e[x + 1] + m + 1],
    S = o(f),
    E = o(u),
    _ = n[g] * f + s[g] * u,
    b = n[y] * (f - 1) + s[y] * u,
    P = n[v] * f + s[v] * (u - 1),
    C = n[M] * (f - 1) + s[M] * (u - 1),
    I = _ + (b - _) * S,
    U = P + (C - P) * S;
   return (I + (U - I) * E) * 1.41;
  }
  function l(c, h, d = 5, p = 2, f = 0.5) {
   let u = 0,
    x = 1,
    m = 1,
    g = 0;
   for (let y = 0; y < d; y++) ((u += a(c * m, h * m) * x), (g += x), (x *= f), (m *= p));
   return u / g;
  }
  return { n2: a, fbm: l };
 }
 var Uu = (r) => Math.pow(r, 2.2);
 var oy = "۰۱۲۳۴۵۶۷۸۹",
  ct = (r) => String(r).replace(/\d/g, (t) => oy[t]);
 function ay(r) {
  return String(r)
   .replace(/[۰-۹]/g, (t) => oy.indexOf(t))
   .replace(/[٠-٩]/g, (t) => "٠١٢٣٤٥٦٧٨٩".indexOf(t));
 }
 var mi = 2e4,
  ly = (r, t) => ({ E: Math.round(mi + r), N: Math.round(mi - t) }),
  cy = (r, t) => ({ x: r - mi, z: mi - t });
 function os(r) {
  return r >= 0 ? 0 : r >= -200 ? r * 0.14 : -28;
 }
 var _e = { x0: -30, x1: 30, z0: -352, z1: -214, h: 16 },
  Pi = { x0: -30, x1: 30, z0: -452, z1: -352, h: 10 },
  Hc = { x: 0, z: -376, yaw: Math.PI },
  Qr = 520,
  hy = 15,
  dy = 27,
  Cs = { x: -40, z: -282.5, flat: 58, R: 225, topY: 96 },
  ot = { x: -21, z: -282.5, hx: 9, hz: 7.5, floorY: -28, topY: 96, speed: 7.2, y: -28, hatch: 0, moving: 0 },
  _n = [-90, -54, -18, 18, 54, 90].map((r, t) => ({ id: t, x: r, z: Qr, w: hy, l: dy })),
  as = { id: 6, x: -62, z: -282.5, w: hy, l: dy, top: !0 };
 _n.push(as);
 var Gc = 58,
  T0 = 46,
  gi = {
   radar: {
    name:
     "ایستگاه رادار \xABدیده‌بان\xBB",
    x: 6800,
    z: -8400,
    hx: 300,
    hz: 300,
   },
   sam: {
    name: "پایگاه پدافند \xABسپر\xBB",
    x: -9500,
    z: -8750,
    hx: 340,
    hz: 340,
   },
   fort: {
    name: "منطقهٔ نظامی \xABقلعه\xBB",
    x: 22400,
    z: -24e3,
    hx: 520,
    hz: 520,
   },
   silo: {
    name: "پایگاه موشکی \xABآذرخش\xBB",
    x: -5200,
    z: -31e3,
    hx: 460,
    hz: 440,
   },
  },
  Ou = 1500,
  ba = 45e3,
  Fu = { radar: 38, sam: 22, fort: 30, silo: 26 };
 var to = Jr(5),
  Wc = Jr(77);
 function q2(r, t, e, i, n, s) {
  let o = Math.abs(r - e) - n,
   a = Math.abs(t - i) - s;
  return Math.hypot(Math.max(o, 0), Math.max(a, 0)) + Math.min(Math.max(o, a), 0);
 }
 var uy = (r, t, e, i, n, s, o) => 1 - Ue(0, o, q2(r, t, e, i, n, s)),
  $2 = [
   { cx: 0, cz: 310, hx: 175, hz: 415, fall: 300, h: 0 },
   ...Object.keys(gi).map((r) => {
    let t = gi[r];
    return { cx: t.x, cz: t.z, hx: t.hx, hz: t.hz, fall: 380, h: Fu[r] };
   }),
  ],
  Y2 = Object.values(gi);
 function Z2(r, t) {
  let e = Math.hypot(r, t),
   i = 1e9;
  for (let d of Y2) i = Math.min(i, Math.hypot(r - d.x, t - d.z) - Math.max(d.hx, d.hz));
  let n = Ue(960, 2250, e) * Ue(250, 1300, i),
   s = Ue(0.02, 0.5, to.fbm(r * 21e-5 + 3, t * 21e-5 - 5, 3) * 0.5 + 0.5),
   o = 1 - Math.abs(Wc.fbm(r * 79e-5 + 13, t * 79e-5 + 7, 4,1.92,.44));
  o *= o;
  let a = s * n * (o * 560 + to.fbm(r * 0.0035, t * 0.0035, 4) * 80),
   l = to.fbm(r * 0.0016 + 40, t * 0.0016 + 2, 4) * 20 * (0.25 + 0.75 * Ue(300, 1500, e)),
   c = Wc.fbm(r * 0.012, t * 0.012, 3) * 1.6 * (0.2 + 0.8 * Ue(200, 900, e)),
   h = Math.sin(r * 0.011 + to.n2(r * 0.004, t * 0.004) * 5) * 1.2 * Ue(400, 1200, e);
  return a + l + c + h;
 }
 var $n = [],
  K2 = 150;
 function fy(r, t, e, i) {
  if (t > -470 && t < 90 && Math.abs(r) < 90) return null;
  let n = { x: r, z: t, R: e, d: i, rim: i * 0.26, r2: e * 2.2 * (e * 2.2) },
   s = null;
  return ($n.length >= K2 && (s = $n.shift()), $n.push(n), { c: n, old: s });
 }
 function py() {
  let r = $n.slice();
  return (($n.length = 0), r);
 }
 function j2(r, t) {
  let e = 0;
  for (let i = 0; i < $n.length; i++) {
   let n = $n[i],
    s = r - n.x,
    o = t - n.z,
    a = s * s + o * o;
   if (a > n.r2) continue;
   let l = Math.sqrt(a) / n.R;
   if (l < 1) {
    let h = 1 - l * l;
    e -= n.d * h * h;
   }
   let c = (l - 1.12) / 0.34;
   c < 3 && c > -3 && (e += n.rim * Math.exp(-c * c));
  }
  return e;
 }
 function J2(r, t) {
  let e = 0;
  for (let i = 0; i < $n.length; i++) {
   let n = $n[i],
    s = r - n.x,
    o = t - n.z,
    a = s * s + o * o;
   if (a > n.r2) continue;
   let l = Math.sqrt(a) / n.R;
   e = Math.max(e, 1 - Ue(0.7, 2.1, l));
  }
  return e;
 }
 function oe(r, t) {
  let e = Z2(r, t);
  for (let n of $2) {
   let s = uy(r, t, n.cx, n.cz, n.hx, n.hz, n.fall);
   s > 0 && (e = Yt(e, n.h, s));
  }
  let i = Math.hypot(r - Cs.x, t - Cs.z);
  if (i < Cs.R) {
   let n = 1 - Ue(Cs.flat, Cs.R, i),
    s = Ue(Cs.flat, Cs.flat + 45, i),
    o = Cs.topY + (Wc.fbm(r * 0.017 + 4, t * 0.017 - 9, 4) * 16 + Math.abs(to.fbm(r * 0.05, t * 0.05, 3)) * 5) * s;
   if (((e = Yt(e, o, n)), s > 0)) {
    let a = 1 - Math.abs(Wc.fbm(r * 0.0065 + 21, t * 0.0065 - 7, 5));
    e += (a * a - 0.42) * 42 * s * Math.sqrt(n);
   }
  }
  // Cut-and-cover entrance. Terrain ends under the headwall and returns outside the retaining walls.
  if(t>-123&&t<6&&Math.abs(r)<43){
    e=Yt(e,0,Ue(-123,-85,t)*(1-Ue(20,43,Math.abs(r))))
    if(t>=-78&&t<=0&&Math.abs(r)<10)e=Yt(os(t),e,Ue(7.5,9.6,Math.abs(r)))
  }
  if(r>-1150&&r<1400&&t>-1280&&t<1490){
    const distance=Math.hypot(r-85,t-195)
    const wall=Ue(122,389,Math.abs(r+Math.min(0,r)*.11))*(1-Ue(1100,1360,distance))
    const south=Ue(588,865,t)*(1-Ue(1190,1460,t))*(1-Ue(610,1050,Math.abs(r)))
    const ridge=Math.max(wall,south)*(1-Ue(960,1140,Math.abs(r)))*Ue(-1230,-885,t)
    if(ridge>0){
      const wave=to.fbm(r*.0037,t*.0036,3,2.01,.42)
      const cut=Math.abs(Wc.fbm(r*.0029-1.5,t*.0024+12,4,1.95,.4))
      const rock=1-Math.min(1,cut)
      let high=101*rock*rock+74*wave+9*to.fbm(r*.013,t*.011,3)
      e+=ridge*Math.max(0,high)*(.74+.52*Ue(610,860,distance))
    }
    if(t>22&&t<590&&r>-242&&r<220){
      const skirt=Ue(20,84,Math.abs(r))*(1-Ue(138,220,Math.abs(r)))*Ue(90,160,t)*(1-Ue(395,478,t))
      e+=skirt*(7.2+10*to.fbm(r*.009+1.78,t*.011,4)+2.35*Wc.fbm(r*.033,t*.023,3))
    }
    if(r>0&&r<694&&t>40&&t<609){
      const d=fromRoad(r,t)
      if(d<40)e=Yt(grade(r,t),e,Ue(14,40,d))
      if(r>132&&r<291&&t>300&&t<458){
        e*=Ue(0,35,q2(r,t,215,382,42,35))
      }
    }
  }
  return ($n.length && (e += j2(r, t)), e);
 }
 function Vu(r, t, e = 0) {
  return Math.abs(r - ot.x) < ot.hx + e && Math.abs(t - ot.z) < ot.hz + e;
 }
 function Q2(r, t, e = 1.5, i = new R()) {
  let n = oe(r - e, t),
   s = oe(r + e, t),
   o = oe(r, t - e),
   a = oe(r, t + e);
  return i.set(n - s, 2 * e, o - a).normalize();
 }
 function ji(r, t, e = 1e9) {
  {
   let q = AXQ(r, t, e);
   if (q !== null) return q;
  }
  if (Math.abs(r - ot.x) < ot.hx + 3.7 && Math.abs(t - ot.z) < ot.hz + 3.7) {
   let s = Math.abs(r - ot.x) < ot.hx && Math.abs(t - ot.z) < ot.hz;
   return ot.hatch < 0.5 && e >= ot.topY - 3 ? ot.topY : s ? (e >= ot.y - 1.9 ? ot.y : ot.floorY) : e >= ot.topY - 3 ? ot.topY : ot.floorY;
  }
  if(t>=-215&&t<=0&&Math.abs(r)<6.1&&(t>=-78||e<1.5))return os(t)
  let i = oe(r, t),
   n = Math.abs(r);
  return t < -78 && t > -215 && n < 6.5 && e < i - 2 ? os(t) : t <= -214 && t > -453 && n < 31 && e < i - 2 ? os(t) : i;
 }
 function Sa(r, t) {
  return ji(r, t, t < -78 && t > -453 && Math.abs(r) < 31 ? -1e3 : 1e9);
 }
 var tE = 2;
 var eE = 48,
  A0 = { x: -65536, z: -65536, s: 131072 },
  Bu = { x0: -70, x1: 70, z0: -130, z1: 70 },
  Hu = { x0: -115, x1: 25, z0: -340, z1: -228 },
  R0 = [0.82, 0.66, 0.44],
  C0 = [0.71, 0.56, 0.43],
  P0 = [0.6, 0.48, 0.38],
  I0 = [0.55, 0.52, 0.48],
  L0 = [0.55, 0.38, 0.24],
  nr = {
   uSunDir: { value: new R(0, 1, 0) },
   uHMap: { value: null },
   uHCenter: { value: new at() },
   uHInfo: { value: new Ae(24e3, -40, 800, 0) },
  };
 function my(r) {
  r.map.repeat.set(1, 1);
  let t = new ee({ vertexColors: !0, map: r.map, normalMap: r.normalMap, normalScale: new at(0.55, 0.55), roughness: 0.96, metalness: 0 });
  return (
   (t.onBeforeCompile = (e) => {
    (Object.assign(e.uniforms, nr),
     (e.vertexShader = e.vertexShader
      .replace(
       "#include <common>",
       `#include <common>
        uniform vec3 uSunDir; uniform sampler2D uHMap; uniform vec2 uHCenter; uniform vec4 uHInfo;
        varying float vSunShade;`,
      )
      .replace(
       "#include <begin_vertex>",
       `#include <begin_vertex>
        vSunShade = 1.0;
        if (uHInfo.w > 0.5) {
          vec3 wpS = (modelMatrix * vec4(transformed, 1.0)).xyz;
          float hl = length(uSunDir.xz);
          if (hl > 0.0001) {
            vec2 dxz = uSunDir.xz / hl; float tanE = uSunDir.y / hl;
            float d = 40.0; float sh = 1.0;
            for (int i = 0; i < 22; i++) {
              vec2 uv = (wpS.xz + dxz * d - uHCenter) / uHInfo.x + 0.5;
              if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) break;
              float hh = texture2D(uHMap, uv).r * uHInfo.z + uHInfo.y;
              float rayY = wpS.y + tanE * d;
              sh = min(sh, smoothstep(-0.02 * d - 4.0, 0.035 * d + 10.0, rayY - hh));
              d *= 1.23;
            }
            vSunShade = sh;
          }
        }`,
      )),
     (e.fragmentShader = e.fragmentShader
      .replace(
       "#include <common>",
       `#include <common>
 varying float vSunShade;`,
      )
      .replace(
       "#include <lights_fragment_end>",
       `#include <lights_fragment_end>
        reflectedLight.directDiffuse *= vSunShade; reflectedLight.directSpecular *= vSunShade;`,
      )));
   }),
   t
  );
 }
 const baked=new Map()
 let horizon
 async function readHorizon(){
   const res=await fetch('./assets/horizon.bin')
   if(res.ok)horizon=new Uint8Array(await res.arrayBuffer())
 }
 async function readValley(){
  const reply=await fetch('./assets/valley.bin')
  if(!reply.ok) return
  const bytes=await reply.arrayBuffer(), v=new DataView(bytes)
  let offset=0
  while(offset<bytes.byteLength){
    const name=[0,4,8].map(k=>v.getInt32(offset+k,true)).join(',')
    const n=v.getInt32(offset+12,true)
    offset+=16
    baked.set(name,new DataView(bytes,offset,n*9))
    offset+=n*9
  }
 }
 var Gu = class {
  constructor(t, e, i = 1.35) {
   ((this.k = i),
    (this.scene = t),
    (this.material = e),
    (this.group = new kt()),
    t.add(this.group),
    (this.cache = new Map()),
    (this.active = new Set()),
    (this.desired = []),
    (this.lastFocus = null),
    (this.frame = 0),
    (this.tmpN = new R()));
  }
  nodeDist(t, e, i, n) {
   let s = Math.max(e - t.x, 0, t.x - (e + n)),
    o = Math.max(i - t.z, 0, t.z - (i + n)),
    a = Math.max(0, t.y - 80);
   return Math.hypot(s, a, o);
  }
  collect(t, e, i, n, s) {
   let o = !1;
   if (n > eE) {
    if(n>64&&e<590&&e+n>-32&&i<498&&i+n>108&&fromRoad(e+n/2,i+n/2)<n*.79+26)o=!0;
    else if (e < Bu.x1 && e + n > Bu.x0 && i < Bu.z1 && i + n > Bu.z0) o = !0;
    else if (e < Hu.x1 && e + n > Hu.x0 && i < Hu.z1 && i + n > Hu.z0) o = !0;
    else if (e < AXD.ev.x + 12 && e + n > AXD.ev.x - 12 && i < AXD.ev.z + 12 && i + n > AXD.ev.z - 12) o = !0;
    else
     for (let l of t)
      if (this.nodeDist(l, e, i, n) < n * this.k) {
       o = !0;
       break;
      }
   }
   if (!o) {
    s.push({ x: e, z: i, s: n });
    return;
   }
   let a = n / 2;
   (this.collect(t, e, i, a, s), this.collect(t, e + a, i, a, s), this.collect(t, e, i + a, a, s), this.collect(t, e + a, i + a, a, s));
  }
  key(t) {
   return t.x + "," + t.z + "," + t.s;
  }
  markDirty(t, e, i) {
   this.dirty || (this.dirty = new Set());
   for (let [n, s] of this.cache) {
    let o = s.n;
    t + i < o.x || t - i > o.x + o.s || e + i < o.z || e - i > o.z + o.s || this.dirty.add(n);
   }
  }
  flushDirty(t = 3) {
   if (!this.dirty || !this.dirty.size) return;
   let e = 0,
    i = [...this.dirty].sort((n, s) => (this.cache.get(s)?.mesh.visible ? 1 : 0) - (this.cache.get(n)?.mesh.visible ? 1 : 0));
   for (let n of i) {
    if (e >= t) break;
    this.dirty.delete(n);
    let s = this.cache.get(n);
    if (!s) continue;
    let o = s.mesh.visible;
    (this.group.remove(s.mesh), s.mesh.geometry.dispose());
    let a = this.createLeaf(s.n);
    ((a.mesh.visible = o), (a.used = s.used), this.cache.set(n, a), e++);
   }
  }
  update(t, e = 3, i = !1) {
   this.frame++;
   let n = i || !this.lastFocus || this.lastFocus.length !== t.length;
   if (!n) {
    for (let a = 0; a < t.length; a++)
     if (t[a].distanceToSquared(this.lastFocus[a]) > 100) {
      n = !0;
      break;
     }
   }
   if (
    (n &&
     ((this.desired = []),
     this.collect(t, A0.x, A0.z, A0.s, this.desired),
     (this.lastFocus = t.map((a) => a.clone())),
     (this.pendingSwap = !0)),
    this.flushDirty(i ? 999 : 3),
    !this.pendingSwap)
   )
    return;
   let s = 0,
    o = 0;
   for (let a of this.desired) {
    let l = this.key(a),
     c = this.cache.get(l);
    if (!c) {
     if ((s >= e || (!baked.has(l)&&s>0)) && !i) {
      o++;
      continue;
     }
     ((c = this.createLeaf(a)), this.cache.set(l, c), s++);
    }
    c.used = this.frame;
   }
   if (o === 0) {
    let a = new Set(this.desired.map((l) => this.key(l)));
    for (let [l, c] of this.cache) {
     let h = a.has(l);
     c.mesh.visible !== h && (c.mesh.visible = h);
    }
    if (((this.pendingSwap = !1), this.cache.size > 420)) {
     let l = [...this.cache.entries()].filter(([c]) => !a.has(c)).sort((c, h) => c[1].used - h[1].used);
     for (let c = 0; c < l.length - 160; c++) {
      let [h, d] = l[c];
      (this.group.remove(d.mesh), d.mesh.geometry.dispose(), this.cache.delete(h));
     }
    }
   }
  }
  createLeaf(t) {
   let { x: e, z: i, s: n } = t,
    s = n >= 768 ? 12 : 24,
    o = n / s,
    a = (s + 1) * (s + 1),
    l = Math.max(2, o * 0.5),
    c = [[], [], [], []],
    h = a + 4 * (s + 1),
    d = new Float32Array(h * 3),
    p = new Float32Array(h * 3),
    f = new Float32Array(h * 3),
    u = new Float32Array(h * 2),
    x = this.tmpN,
    m = Math.max(tE, o * 0.9);
   const ready=(!$n.length||!$n.some(q=>Math.abs(q.x-e-n*.5)<n*.5+q.R*2.1+o&&Math.abs(q.z-i-n*.5)<n*.5+q.R*2.1+o))&&baked.get(this.key(t))
   for (let F = 0; F <= s; F++)
    for (let D = 0; D <= s; D++) {
     let O = F * (s + 1) + D,
      G = e + D * o,
      V = i + F * o,
      st = ready?ready.getFloat32(9*O,true):oe(G, V);
     if(ready){
       const L=O*9, k=O*3, nx=ready.getInt8(L+4)/127, nz=ready.getInt8(L+5)/127
       d[k]=G;d[k+1]=st;d[k+2]=V
       p[k]=nx;p[k+1]=Math.sqrt(Math.max(0,1-nx*nx-nz*nz));p[k+2]=nz
       u[2*O]=G/9;u[2*O+1]=V/9
       for(let q=0;q<3;q++){const value=ready.getUint8(L+6+q)/255;f[k+q]=value*value}
       if(!D)c[0].push(O)
       if(D===s)c[1].push(O)
       if(!F)c[2].push(O)
       if(F===s)c[3].push(O)
       continue
     }
     (Q2(G, V, l, x),
      (d[O * 3] = G),
      (d[O * 3 + 1] = st),
      (d[O * 3 + 2] = V),
      (p[O * 3] = x.x),
      (p[O * 3 + 1] = x.y),
      (p[O * 3 + 2] = x.z),
      (u[O * 2] = G / 9),
      (u[O * 2 + 1] = V / 9));
     let W = 1 - x.y,
      X = Ue(0.06, 0.32, W),
      j = Ue(120, 520, st),
      ft = to.fbm(G * 0.0021 + 9, V * 0.0021 - 3, 3) * 0.5 + 0.5,
      Pt = Ue(0.55, 0.8, ft) * 0.55,
      N = Math.max(uy(G,V,0,310,117,415,78),1-Ue(8,24,fromRoad(G,V))),
      $ = R0[0],
      k = R0[1],
      q = R0[2];
     if (
      (($ = Yt($, L0[0], Pt)),
      (k = Yt(k, L0[1], Pt)),
      (q = Yt(q, L0[2], Pt)),
      ($ = Yt($, I0[0], N * 0.4)),
      (k = Yt(k, I0[1], N * 0.4)),
      (q = Yt(q, I0[2], N * 0.4)),
      ($ = Yt($, C0[0], X)),
      (k = Yt(k, C0[1], X)),
      (q = Yt(q, C0[2], X)),
      ($ = Yt($, P0[0], j * 0.65)),
      (k = Yt(k, P0[1], j * 0.65)),
      (q = Yt(q, P0[2], j * 0.65)),
      $n.length)
     ) {
      let dt = J2(G, V);
      if (dt > 0) {
       let Ft = dt * 0.8;
       (($ = Yt($, 0.085, Ft)), (k = Yt(k, 0.07, Ft)), (q = Yt(q, 0.06, Ft)));
      }
     }
     let Q = 0.86 + Wc.fbm(G * 0.006, V * 0.006, 3) * 0.2 + to.n2(G * 0.05, V * 0.05) * 0.04;
     ((f[O * 3] = Uu($ * Q)),
      (f[O * 3 + 1] = Uu(k * Q)),
      (f[O * 3 + 2] = Uu(q * Q)),
      D === 0 && c[0].push(O),
      D === s && c[1].push(O),
      F === 0 && c[2].push(O),
      F === s && c[3].push(O));
    }
   let g = a,
    y = new Map();
   for (let F of c)
    for (let D of F)
     if (!y.has(D)) {
      for (let O = 0; O < 3; O++) ((d[g * 3 + O] = d[D * 3 + O]), (p[g * 3 + O] = p[D * 3 + O]), (f[g * 3 + O] = f[D * 3 + O]));
      ((d[g * 3 + 1] -= m), (u[g * 2] = u[D * 2]), (u[g * 2 + 1] = u[D * 2 + 1]), y.set(D, g++));
     }
   let v = [],
    M = o <= 2.1,
    S = ot.x - ot.hx - 3.1,
    E = ot.x + ot.hx + 3.1,
    _ = ot.z - ot.hz - 3.1,
    b = ot.z + ot.hz + 3.1;
   for (let F = 0; F < s; F++)
    for (let D = 0; D < s; D++) {
     let O = F * (s + 1) + D,
      G = O + 1,
      V = O + (s + 1),
      st = V + 1;
     if (M) {
      let W = e + D * o,
       X = i + F * o;
      if ((W < 6.03 && W + o > -6.03 && X < -.0001 && X+o > -81) || (W >= S && W + o <= E && X >= _ && X + o <= b) || (W >= AXD.ev.x - AXD.ev.hx - 3.1 && W + o <= AXD.ev.x + AXD.ev.hx + 3.1 && X >= AXD.ev.z - AXD.ev.hz - 3.1 && X + o <= AXD.ev.z + AXD.ev.hz + 3.1)) continue;
     }
     v.push(O, V, G, G, V, st);
    }
   let P = e + n / 2,
    C = i + n / 2;
   for (let F of c)
    for (let D = 0; D < F.length - 1; D++) {
     let O = F[D],
      G = F[D + 1],
      V = y.get(O),
      st = y.get(G),
      W = (d[O * 3] + d[G * 3]) / 2 - P,
      X = (d[O * 3 + 2] + d[G * 3 + 2]) / 2 - C,
      j = d[G * 3] - d[O * 3],
      Pt = (d[G * 3 + 2] - d[O * 3 + 2]) * m,
      N = -j * m;
     if(M&&Math.abs(W+P)<6.68&&X+C>=-81&&X+C<=0)continue;
     Pt * W + N * X >= 0 ? v.push(O, G, V, G, st, V) : v.push(O, V, G, G, V, st);
    }
   let I = new te();
   (I.setAttribute("position", new ce(d, 3)),
    I.setAttribute("normal", new ce(p, 3)),
    I.setAttribute("color", new ce(f, 3)),
    I.setAttribute("uv", new ce(u, 2)),
    I.setIndex(new ce(h > 65535 ? new Uint32Array(v) : new Uint16Array(v), 1)),
    I.computeBoundingSphere(),
    I.computeBoundingBox());
   let U = new ht(I, this.material);
   return (
    (U.receiveShadow = !0),
    (U.matrixAutoUpdate = !1),
    (U.frustumCulled = !0),
    this.group.add(U),
    { mesh: U, used: this.frame, n: t }
   );
  }
 };
 var yy = {
   low: {
    post: 1,
    terrainK: 1.05,
    pr: 0.62,
    aa: !1,
    shadow: !1,
    shadowSize: 1024,
    pool: 2,
    bloom: !1,
    budget: 2,
    maxParticles: 1800,
    aniso: 2,
    rocks: 150,
   },
   medium: {
    post: 2,
    terrainK: 1.3,
    pr: 0.85,
    aa: !1,
    shadow: !0,
    shadowSize: 1536,
    pool: 3,
    bloom: !1,
    budget: 3,
    maxParticles: 3500,
    aniso: 4,
    rocks: 400,
   },
   high: {
    post: 3,
    terrainK: 1.6,
    pr: 1,
    aa: !0,
    shadow: !0,
    shadowSize: 2048,
    pool: 5,
    bloom: !0,
    budget: 4,
    maxParticles: 6e3,
    aniso: 8,
    rocks: 800,
   },
  },
  iE = new R(0.72, 0.44, 0.53).normalize(),
  eo = new ut(0.73, 0.67, 0.56),
  nE = [
   [-18, 0.022, 0.032, 0.07],
   [-10, 0.08, 0.085, 0.15],
   [-5, 0.3, 0.23, 0.3],
   [-1, 0.68, 0.42, 0.3],
   [3, 0.9, 0.58, 0.36],
   [10, 0.81, 0.74, 0.65],
   [25, 0.73, 0.67, 0.56],
  ],
  sE = [
   [-3, 1, 0.42, 0.18],
   [3, 1, 0.58, 0.3],
   [12, 1, 0.8, 0.58],
   [30, 1, 0.88, 0.7],
  ],
  rE = [
   [-16, 0.16, 0.22, 0.46],
   [-6, 0.4, 0.34, 0.5],
   [2, 0.62, 0.52, 0.55],
   [14, 0.66, 0.75, 0.9],
  ];
 function D0(r, t, e) {
  if (t <= r[0][0]) return (e.setRGB(r[0][1], r[0][2], r[0][3]), e);
  for (let n = 1; n < r.length; n++)
   if (t <= r[n][0]) {
    let s = r[n - 1],
     o = r[n],
     a = (t - s[0]) / (o[0] - s[0]);
    return (e.setRGB(Yt(s[1], o[1], a), Yt(s[2], o[2], a), Yt(s[3], o[3], a)), e);
   }
  let i = r[r.length - 1];
  return (e.setRGB(i[1], i[2], i[3]), e);
 }
 var In = 256,
  Wu = 24e3,
  gy = -40,
  xy = 800,
  N0 = class {
   constructor() {
    ((this.data = new Uint8Array(In * In)),
     (this.tex = new ki(this.data.slice(), In, In, Zr, Ui)),
     (this.tex.magFilter = ze),
     (this.tex.minFilter = ze),
     (this.tex.wrapS = this.tex.wrapT = Ni),
     (this.tex.needsUpdate = !0),
     (this.cx = 0),
     (this.cz = 0),
     (this.job = null),
     (this.cool = 0),
     (this.ready = !1),
     (nr.uHMap.value = this.tex),
     nr.uHInfo.value.set(Wu, gy, xy, 0));
    if(horizon?.length===In*In){
      this.tex.image.data.set(horizon)
      nr.uHCenter.value.set(0,0)
      nr.uHInfo.value.w=1
      this.ready=true
    }
   }
   start(t, e) {
    this.job = { cx: t, cz: e, row: 0, buf: new Uint8Array(In * In) };
   }
   step(t) {
    let e = this.job;
    if (!e) return;
    let i = Wu / In,
     n = e.cx - Wu / 2 + i / 2,
     s = e.cz - Wu / 2 + i / 2,
     o = Math.min(In, e.row + t);
    for (; e.row < o; e.row++) {
     let a = s + e.row * i;
     for (let l = 0; l < In; l++) {
      let c = oe(n + l * i, a);
      e.buf[e.row * In + l] = Dt(Math.round(((c - gy) / xy) * 255), 0, 255);
     }
    }
    e.row >= In &&
     (this.tex.image.data.set(e.buf),
     (this.tex.needsUpdate = !0),
     (this.cx = e.cx),
     (this.cz = e.cz),
     (this.job = null),
     (this.ready = !0),
     nr.uHCenter.value.set(this.cx, this.cz),
     (nr.uHInfo.value.w = 1));
   }
   update(t, e) {
    if (((this.cool -= e), !this.job)) {
     let i = Math.hypot(t.x - this.cx, t.z - this.cz) > 4500;
     (!this.ready || (i && this.cool <= 0)) &&
      (this.start(Math.round(t.x / 1e3) * 1e3, Math.round(t.z / 1e3) * 1e3), (this.cool = 5));
    }
    this.job && this.step(1);
   }
  };
 const interiorFog=new ii.Color(0x2b3c48)
 function vy(r, t, e, i) {
  ((t.background = eo.clone()), (t.fog = new Pr(eo.getHex(), 85e-6)));
  let n = new Ma();
  n.scale.setScalar(3e4);
  let s = n.material.uniforms;
  ((s.turbidity.value = 5.5),
   (s.rayleigh.value = 1.6),
   (s.mieCoefficient.value = 0.006),
   (s.mieDirectionalG.value = 0.82),
   s.sunPosition.value.copy(iE),
   (n.material.fog = !1));
  let o = { value: 1 };
  ((n.material.onBeforeCompile = (X) => {
   ((X.uniforms.uDim = o),
    (X.fragmentShader = X.fragmentShader
     .replace(
      "void main()",
      `uniform float uDim;
void main()`,
     )
     .replace(
      "#include <tonemapping_fragment>",
      `gl_FragColor.rgb *= uDim;
#include <tonemapping_fragment>`,
     )));
  }),
   t.add(n));
  let a = new jr(r),
   l = new En(),
   c = new Ma();
  (c.scale.setScalar(1e4),
   Object.keys(s).forEach((X) => {
    c.material.uniforms[X].value = s[X].value && s[X].value.clone ? s[X].value.clone() : s[X].value;
   }),
   l.add(c));
  let h = new ht(new Vn(9e3, 24).rotateX(-Math.PI / 2), new Zt({ color: new ut(0.32, 0.25, 0.18) }));
  ((h.position.y = -5), l.add(h));
  let d = a.fromScene(l, 0.02).texture;
  ((t.environment = d), (t.environmentIntensity = 0.55));
  let p = new En();
  p.add(new ht(new re(120, 40, 160, 1, 1, 1), new Zt({ color: 461068, side: pi })));
  let f = new Zt({ color: new ut(5.5, 5.2, 4.5) });
  for (let X = -3; X <= 3; X++)
   for (let j of [-26, 0, 26]) {
    let ft = new ht(new re(2.2, 0.4, 9), f);
    (ft.position.set(j, 18.5, X * 20), p.add(ft));
   }
  let u = new Zt({ color: new ut(3.2, 1.7, 0.6) });
  for (let X of [-60, 60]) {
   let j = new ht(new re(30, 6, 0.4), u);
   (j.position.set(0, 4, X), p.add(j));
  }
  let x = a.fromScene(p, 0.03).texture;
  a.dispose();
  let m = new Gr(16773336, 2.5);
  m.color.setRGB(1,.88,.7);m.castShadow=!!i.shadow
  {
   m.shadow.mapSize.set(i.shadowSize, i.shadowSize);
   let X = m.shadow.camera;
   ((X.left = -80),
    (X.right = 80),
    (X.top = 80),
    (X.bottom = -80),
    (X.near = 1),
    (X.far = 500),X.updateProjectionMatrix(),
    (m.shadow.bias = -1.1e-4),
    (m.shadow.normalBias = .085),
    (m.shadow.radius = 1.45));
  }
  (t.add(m), t.add(m.target));
  let g = new Fr(11060462, 9071176, 0.45);
  t.add(g);
  let y = new Vr(0xaccced,0);
  t.add(y);
  let v = 1700,
   M = new Float32Array(v * 3),
   S = new Float32Array(v),
   E = new Float32Array(v);
  for (let X = 0; X < v; X++) {
   let j, ft, Pt, N;
   do ((j = Math.random() * 2 - 1), (ft = Math.random()), (Pt = Math.random() * 2 - 1), (N = Math.hypot(j, ft, Pt)));
   while (N > 1 || N < 0.1);
   ((M[X * 3] = (j / N) * 12e3),
    (M[X * 3 + 1] = (ft / N) * 12e3),
    (M[X * 3 + 2] = (Pt / N) * 12e3),
    (S[X] = 0.35 + Math.pow(Math.random(), 3) * 1.4),
    (E[X] = 1.2 + Math.pow(Math.random(), 4) * 2.4));
  }
  let _ = new te();
  (_.setAttribute("position", new ce(M, 3)), _.setAttribute("b", new ce(S, 1)), _.setAttribute("sz", new ce(E, 1)));
  let b = new ei({
    uniforms: { uK: { value: 0 }, uPR: { value: 1 } },
    vertexShader:
     "attribute float b; attribute float sz; uniform float uK; uniform float uPR; varying float vA; void main(){ vec3 d = normalize(position); vA = b * uK * smoothstep(0.03, 0.22, d.y); gl_PointSize = sz * uPR; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader:
     "varying float vA; void main(){ vec2 c = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(c)); gl_FragColor = vec4(vec3(0.85, 0.9, 1.0) * vA * a, 1.0); }",
    transparent: !0,
    depthWrite: !1,
    blending: _i,
    fog: !1,
   }),
   P = new Ir(_, b);
  ((P.frustumCulled = !1), (P.renderOrder = 5), t.add(P));
  let C = document.createElement("canvas");
  C.width = C.height = 128;
  {
   let X = C.getContext("2d"),
    j = X.createRadialGradient(64, 64, 6, 64, 64, 62);
   (j.addColorStop(0, "#fffdf2"),
    j.addColorStop(0.9, "#e3dfd0"),
    j.addColorStop(1, "rgba(230,226,210,0)"),
    (X.fillStyle = j),
    X.beginPath(),
    X.arc(64, 64, 62, 0, 7),
    X.fill(),
    (X.fillStyle = "rgba(150,150,140,0.28)"));
   for (let [ft, Pt, N] of [
    [48, 50, 12],
    [76, 44, 9],
    [66, 78, 14],
    [40, 80, 7],
    [84, 70, 6],
   ])
    (X.beginPath(), X.arc(ft, Pt, N, 0, 7), X.fill());
  }
  let I = new vi(C);
  I.colorSpace = ke;
  let U = new ht(new Qt(1, 1), new Zt({ map: I, transparent: !0, depthWrite: !1, fog: !1, opacity: 0 }));
  (U.scale.setScalar(900), (U.renderOrder = 6), (U.frustumCulled = !1), t.add(U));
  let F = new N0(),
   D = new ut(),
   O = new ut(),
   G = new R(),
   V = new R(),
   st = new R(),
   skyTime=daylight(n,G),
   W = {
    sky: n,
    sun: m,
    hemi: g,
    interior: y,
    outdoorEnv: d,
    indoorEnv: x,
    inside: 0,
    tod: 14,
    night: 0,
    lampK: 0,
    sunDir: G,
    sunElev: 30,
    dayK: 1,
    shadeOn: !!i.shadow,
    setTime(X) {
     W.tod = ((X % 24) + 24) % 24;
     let j = ((W.tod - 6) / 12) * Math.PI,
      ft = (66 * Math.sin(j) * Math.PI) / 180,
      Pt = ((90 + (W.tod - 6) * 15) * Math.PI) / 180;
     G.set(Math.cos(ft) * Math.sin(Pt), Math.sin(ft), -Math.cos(ft) * Math.cos(Pt)).normalize();
     let N = (ft * 180) / Math.PI;
     W.sunElev = N;
     let $ = Ue(4, -12, N),
      k = Math.max(0, 1 - Math.abs(N - 1) / 9);
     ((W.night = $), (W.dayK = Yt(1, 0.16, $)), (W.lampK = Ue(0.2, 0.65, $)));
     let q = (Math.max(N, 0.4) * Math.PI) / 180;
     (s.sunPosition.value.set(Math.cos(q) * Math.sin(Pt), Math.sin(q), -Math.cos(q) * Math.cos(Pt)).normalize(),
      (o.value = Yt(0.025, 1, Ue(-17, -2, N))),
      (s.turbidity.value = Yt(5.5, 9, k)),
      (s.rayleigh.value = Yt(1.6, 2.6, k) * Yt(1, 0.5, $)),
      (s.mieCoefficient.value = Yt(0.006, 0.014, k)),
      D0(nE, N, eo),
      t.fog.color.copy(eo),
      t.background && t.background.isColor && t.background.copy(eo));
     let Q = 3.4 * Ue(-2, 7, N),
      dt = 0.5 * Ue(-7, -16, N);
     (V.set(-G.x, 0, -G.z).normalize().multiplyScalar(0.78),
      (V.y = 0.62),
      V.normalize(),
      Q >= dt ? (st.copy(G), D0(sE, N, m.color), (W.sunBase = Q)) : (st.copy(V), m.color.setRGB(0.42, 0.56, 1), (W.sunBase = dt)),
      D0(rE, N, g.color),
      g.groundColor.setRGB(Yt(0.54, 0.07, $), Yt(0.42, 0.07, $), Yt(0.28, 0.1, $)));
     let Ft = Ue(-5, 9, N);
     ((W.hemiBase = Yt(0.17, 0.68, Ft)),
      (W.envBase = Yt(0.06, 0.34, Ft)),
      (W.expo = Yt(0.85, 1.05, $)),
      (b.uniforms.uK.value = Ue(-6, -15, N)),
      (U.material.opacity = Ue(-6, -13, N)),
      (W.moonDir = V));
    },
    update(X, j, ft) {
     skyTime.value+=ft;
     ((W.inside = j),
      n.position.copy(e.position),
      P.position.copy(e.position),
      (b.uniforms.uPR.value = r.getPixelRatio()),
      U.position.copy(e.position).addScaledVector(V, 11500),
      U.quaternion.copy(e.quaternion));
     let Pt = Math.round(X.x / 2) * 2,
      N = Math.round(X.y / 2) * 2,
      $ = Math.round(X.z / 2) * 2;
     (m.target.position.set(Pt, N, $),
      m.position.set(Pt + st.x * 220, N + st.y * 220, $ + st.z * 220),
      (m.intensity = W.sunBase * (1 - j * 0.985)),
      (g.intensity = Yt(W.hemiBase, 0, j)),
      (y.intensity = j * .87),
      (t.environmentIntensity = Yt(W.envBase,.106,j)),
      (r.toneMappingExposure = Yt(W.expo,1.085,j)),
      nr.uSunDir.value.copy(st),
      W.shadeOn && j<.02 && F.update(e.position, ft),
      (nr.uHInfo.value.w = W.shadeOn && F.ready ? 1 : 0));
     const indoors=j>.99
     r.shadowMap.autoUpdate=!indoors
     n.visible=P.visible=U.visible=!indoors
     t.fog.color.copy(eo).lerp(interiorFog,j);t.fog.density=Yt(.000594,.0094,j)

    },
   };
  return (W.setTime(14), W);
 }
 function k0(r, t = !1) {
  let e = r[0].index !== null,
   i = new Set(Object.keys(r[0].attributes)),
   n = new Set(Object.keys(r[0].morphAttributes)),
   s = {},
   o = {},
   a = r[0].morphTargetsRelative,
   l = new te();
  l.morphTargetsRelative = a;
  let c = 0;
  for (let h = 0; h < r.length; ++h) {
   let d = r[h],
    p = 0,
    f = 0;
   if (e !== (d.index !== null))
    return (
     console.error(
      "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
       h +
       ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
     ),
     null
    );
   for (let u in d.attributes) {
    if (!i.has(u))
     return (
      console.error(
       "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
        h +
        '. All geometries must have compatible attributes; make sure "' +
        u +
        '" attribute exists among all geometries, or in none of them.',
      ),
      null
     );
    (s[u] === void 0 && (s[u] = []), s[u].push(d.attributes[u]), p++);
   }
   if (p !== i.size)
    return (
     console.error(
      "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
       h +
       ". Make sure all geometries have the same number of attributes.",
     ),
     null
    );
   if (a !== d.morphTargetsRelative)
    return (
     console.error(
      "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
       h +
       ". .morphTargetsRelative must be consistent throughout all geometries.",
     ),
     null
    );
   for (let u in d.morphAttributes) {
    if (!n.has(u))
     return (
      console.error(
       "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
        h +
        ".  .morphAttributes must be consistent throughout all geometries.",
      ),
      null
     );
    if (d.morphAttributes[u].length !== r[0].morphAttributes[u].length)
     return (
      console.error(
       "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
        h +
        '. All geometries must have the same number of morph targets for the "' +
        u +
        '" morph attribute.',
      ),
      null
     );
    (o[u] === void 0 && (o[u] = []), o[u].push(d.morphAttributes[u]), f++);
   }
   if (f !== n.size)
    return (
     console.error(
      "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
       h +
       ". Make sure all geometries have the same number of morph attributes.",
     ),
     null
    );
   if (t) {
    let u;
    if (e) u = d.index.count;
    else if (d.attributes.position !== void 0) u = d.attributes.position.count;
    else
     return (
      console.error(
       "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
        h +
        ". The geometry must have either an index or a position attribute",
      ),
      null
     );
    (l.addGroup(c, u, h), (c += u));
   }
  }
  if (e) {
   let h = 0,
    d = [];
   for (let p = 0; p < r.length; ++p) {
    let f = r[p].index;
    for (let u = 0; u < f.count; ++u) d.push(f.getX(u) + h);
    h += r[p].attributes.position.count;
   }
   l.setIndex(d);
  }
  for (let h in s) {
   let d = _y(s[h]);
   if (!d)
    return (console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " attribute."), null);
   l.setAttribute(h, d);
  }
  for (let h in o) {
   let d = o[h][0].length;
   if (d !== 0) {
    ((l.morphAttributes = l.morphAttributes || {}), (l.morphAttributes[h] = []));
    for (let p = 0; p < d; ++p) {
     let f = [];
     for (let x = 0; x < o[h].length; ++x) f.push(o[h][x][p]);
     let u = _y(f);
     if (!u)
      return (
       console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " morphAttribute."),
       null
      );
     l.morphAttributes[h].push(u);
    }
   }
  }
  return l;
 }
 function _y(r) {
  let t,
   e,
   i,
   n = -1,
   s = 0;
  for (let c = 0; c < r.length; ++c) {
   let h = r[c];
   if ((t === void 0 && (t = h.array.constructor), t !== h.array.constructor))
    return (
     console.error(
      "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
     ),
     null
    );
   if ((e === void 0 && (e = h.itemSize), e !== h.itemSize))
    return (
     console.error(
      "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
     ),
     null
    );
   if ((i === void 0 && (i = h.normalized), i !== h.normalized))
    return (
     console.error(
      "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
     ),
     null
    );
   if ((n === -1 && (n = h.gpuType), n !== h.gpuType))
    return (
     console.error(
      "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
     ),
     null
    );
   s += h.count * e;
  }
  let o = new t(s),
   a = new ce(o, e, i),
   l = 0;
  for (let c = 0; c < r.length; ++c) {
   let h = r[c];
   if (h.isInterleavedBufferAttribute) {
    let d = l / e;
    for (let p = 0, f = h.count; p < f; p++)
     for (let u = 0; u < e; u++) {
      let x = h.getComponent(p, u);
      a.setComponent(p + d, u, x);
     }
   } else o.set(h.array, l);
   l += h.count * e;
  }
  return (n !== void 0 && (a.gpuType = n), a);
 }
 var oE = Jr(11),
  z0 = 8;
 function My(r) {
  z0 = r;
 }
 function Oi(r, t = r) {
  let e = document.createElement("canvas");
  return ((e.width = r), (e.height = t), e);
 }
 function sr(r, { srgb: t = !0, repeat: e = !0 } = {}) {
  let i = new vi(r);
  return (e && (i.wrapS = i.wrapT = Gs), (i.colorSpace = t ? ke : Cn), (i.anisotropy = z0), (i.needsUpdate = !0), i);
 }
 function Ii(r, t, e, i, n) {
  let s = r / e,
   o = t / e,
   a = (p, f) => oE.fbm(p * i, f * i, n),
   l = a(s, o),
   c = a(s - 1, o),
   h = a(s, o - 1),
   d = a(s - 1, o - 1);
  return l * (1 - s) * (1 - o) + c * s * (1 - o) + h * (1 - s) * o + d * s * o;
 }
 function rr(r, t, e = 2, i = !1) {
  let n = Oi(r),
   s = n.getContext("2d"),
   o = s.createImageData(r, r),
   a = new Float32Array(r * r),
   l = [0, 0, 0, 0],
   c = o.data;
  for (let x = 0; x < r; x++)
   for (let m = 0; m < r; m++) {
    t(m, x, l);
    let g = (x * r + m) * 4;
    ((c[g] = Dt(l[0], 0, 1) * 255),
     (c[g + 1] = Dt(l[1], 0, 1) * 255),
     (c[g + 2] = Dt(l[2], 0, 1) * 255),
     (c[g + 3] = 255),
     (a[x * r + m] = l[3]));
   }
  s.putImageData(o, 0, 0);
  let h = Oi(r),
   d = h.getContext("2d"),
   p = d.createImageData(r, r),
   f = p.data,
   u = r;
  for (let x = 0; x < u; x++)
   for (let m = 0; m < u; m++) {
    let g = a[x * u + ((m - 1 + u) % u)],
     y = a[x * u + ((m + 1) % u)],
     v = a[((x - 1 + u) % u) * u + m],
     M = a[((x + 1) % u) * u + m],
     S = (g - y) * e,
     E = (v - M) * e,
     _ = 1,
     b = Math.hypot(S, E, _);
    ((S /= b), (E /= b), (_ /= b));
    let P = (x * u + m) * 4;
    ((f[P] = (S * 0.5 + 0.5) * 255), (f[P + 1] = (E * 0.5 + 0.5) * 255), (f[P + 2] = (_ * 0.5 + 0.5) * 255), (f[P + 3] = 255));
   }
  return (d.putImageData(p, 0, 0), { map: sr(n), normalMap: sr(h, { srgb: !1 }), canvas: n });
 }
 var by = Si(99);
 function qc(r = 512, t = [1, 0.99, 0.96], e = 0.6) {
  return rr(
   r,
   (i, n, s) => {
    let o = Ii(i, n, r, 4, 4),
     a = Ii(i, n, r, 26, 3),
     l = Ii(i + 99, n + 37, r, 44, 2),
     c = e + o * 0.13 + a * 0.05;
    l > 0.5 && (c *= 0.82);
    let h = Ii(i * 0.15, n, r, 7, 3);
    (h > 0.25 && (c *= 1 - (h - 0.25) * 0.5),
     (s[0] = c * t[0]),
     (s[1] = c * t[1]),
     (s[2] = c * t[2]),
     (s[3] = a * 0.6 + (l > 0.5 ? -0.5 : 0) + o * 0.2));
   },
   2.2,
  );
 }
 function $c(r = 512) {
  return rr(
   r,
   (t, e, i) => {
    let n = by(),
     s = Ii(t, e, r, 5, 3),
     o = 0.14 + s * 0.035 + n * 0.07;
    (n > 0.97 && (o += 0.12), (i[0] = o), (i[1] = o * 0.99), (i[2] = o * 0.97), (i[3] = n * 0.6 + s * 0.2));
   },
   1.6,
  );
 }
 function Sy(r = 512) {
  return rr(
   r,
   (t, e, i) => {
    let n = Ii(t, e, r, 5, 4),
     s = Ii(t, e, r, 30, 3),
     o = Math.sin(((t / r) * 14 + n * 3.2) * Math.PI * 2) * 0.5 + 0.5,
     a = by(),
     l = 0.86 + n * 0.08 + s * 0.05 + o * 0.04 + (a - 0.5) * 0.06;
    ((i[0] = l), (i[1] = l * 0.985), (i[2] = l * 0.96), (i[3] = o * 0.5 + s * 0.8 + a * 0.3));
   },
   2.4,
  );
 }
 function Ey(r = 512, t = [0.46, 0.48, 0.5]) {
  return rr(
   r,
   (e, i, n) => {
    let s = Ii(e * 0.04, i, r, 18, 2),
     o = Ii(e, i, r, 6, 3),
     a = 0.8 + s * 0.1 + o * 0.07,
     l = e % 128,
     c = i % 128,
     h = s * 0.3;
    (l < 2 || c < 2) && ((a *= 0.55), (h -= 0.6));
    let d = (l - 8) * (l - 8) + (c - 8) * (c - 8),
     p = (l - 120) * (l - 120) + (c - 8) * (c - 8);
    (d < 6 || p < 6) && ((a *= 1.15), (h += 0.8));
    let f = Ii(e * 0.5, i, r, 5, 3),
     u = t[0] * a,
     x = t[1] * a,
     m = t[2] * a;
    if (f > 0.28) {
     let g = (f - 0.28) * 1.6;
     ((u = u * (1 - g) + 0.32 * g), (x = x * (1 - g) + 0.17 * g), (m = m * (1 - g) + 0.09 * g));
    }
    ((n[0] = u), (n[1] = x), (n[2] = m), (n[3] = h));
   },
   2,
  );
 }
 function wy(r = 512) {
  return rr(
   r,
   (t, e, i) => {
    let n = Ii(t, e, r, 3, 3),
     s = Ii(t + 70, e + 20, r, 4, 3),
     o = Ii(t, e, r, 60, 2),
     a = 0.27,
     l = 0.31,
     c = 0.18;
    (n > 0.08 && ((a = 0.38), (l = 0.29), (c = 0.17)),
     s > 0.14 && ((a = 0.11), (l = 0.13), (c = 0.09)),
     n < -0.2 && s < 0 && ((a = 0.5), (l = 0.45), (c = 0.3)));
    let h = Ii(t * 0.3, e, r, 8, 3),
     d = 1 + o * 0.18 - Math.max(0, h - 0.15) * 0.5;
    ((i[0] = a * d), (i[1] = l * d), (i[2] = c * d), (i[3] = o * 0.4));
   },
   1.2,
  );
 }
 function Ty(r = 512, t = [0.62, 0.64, 0.62]) {
  return rr(
   r,
   (e, i, n) => {
    let s = Math.sin((e / r) * Math.PI * 2 * 32),
     o = Ii(e * 0.2, i, r, 9, 3),
     a = Ii(e * 0.3, i, r, 5, 3),
     l = 0.88 + s * 0.1 + o * 0.1,
     c = t[0] * l,
     h = t[1] * l,
     d = t[2] * l;
    if (a > 0.22) {
     let p = (a - 0.22) * 1.5;
     ((c = c * (1 - p) + 0.35 * p), (h = h * (1 - p) + 0.2 * p), (d = d * (1 - p) + 0.1 * p));
    }
    ((n[0] = c), (n[1] = h), (n[2] = d), (n[3] = s * 1.2 + o * 0.2));
   },
   2.5,
  );
 }
 function Ay(r = 256) {
  return rr(
   r,
   (t, e, i) => {
    let n = (t + e) % 64 < 32,
     s = Ii(t, e, r, 14, 3),
     o = 1 + s * 0.25;
    ((i[0] = (n ? 0.9 : 0.06) * o), (i[1] = (n ? 0.72 : 0.06) * o), (i[2] = (n ? 0.05 : 0.06) * o), (i[3] = s * 0.3));
   },
   1,
  );
 }
 function Ry(r = 256) {
  return rr(
   r,
   (t, e, i) => {
    let n = Ii(t, e, r, 22, 3),
     s = (t + e * 0.4) % 32 < 14 ? 0.1 : 0,
     o = 0.045 + n * 0.012 + s * 0.1;
    ((i[0] = o), (i[1] = o), (i[2] = o), (i[3] = s * 8 + n * 0.2));
   },
   1.5,
  );
 }
 function Cy() {
  let e = Oi(256, 512),
   i = e.getContext("2d"),
   n = layers.asphalt.map.image;
  for (let a = 0; a < 512; a += 256) i.drawImage(n, 0, a,256,256);
  ((i.fillStyle = "rgba(230,225,210,0.85)"), i.fillRect(12, 0, 5, 512), i.fillRect(239, 0, 5, 512));
  for (let a = 0; a < 512; a += 128) i.fillRect(256 / 2 - 3, a, 6, 64);
  i.globalCompositeOperation = "multiply";
  let s = i.createLinearGradient(0, 0, 256, 0);
  return (
   s.addColorStop(0, "rgba(255,255,255,1)"),
   s.addColorStop(0.28, "rgba(70,70,70,1)"),
   s.addColorStop(0.36, "rgba(255,255,255,1)"),
   s.addColorStop(0.64, "rgba(255,255,255,1)"),
   s.addColorStop(0.72, "rgba(70,70,70,1)"),
   s.addColorStop(1, "rgba(255,255,255,1)"),
   (i.globalAlpha = 0.25),
   (i.fillStyle = s),
   i.fillRect(0, 0, 256, 512),
   (i.globalAlpha = 1),
   (i.globalCompositeOperation = "source-over"),
   sr(e)
  );
 }
 function U0(r = 128, t = 3) {
  let e = Oi(r),
   i = e.getContext("2d"),
   n = i.createImageData(r, r),
   s = Jr(t);
  for (let a = 0; a < r; a++)
   for (let l = 0; l < r; l++) {
    let c = (l / r) * 2 - 1,
     h = (a / r) * 2 - 1,
     d = Math.hypot(c, h),
     p = s.fbm(c * 2.2 + 5, h * 2.2 + 5, 4),
     f = 1 - d * (1 - p * 0.45);
    ((f = Dt(f, 0, 1)), (f = f * f * (3 - 2 * f)));
    let u = (a * r + l) * 4;
    ((n.data[u] = n.data[u + 1] = n.data[u + 2] = 255), (n.data[u + 3] = f * 255));
   }
  i.putImageData(n, 0, 0);
  let o = new vi(e);
  return ((o.colorSpace = ke), o);
 }
 function Py(r = 64) {
  let t = Oi(r),
   e = t.getContext("2d"),
   i = e.createRadialGradient(r / 2, r / 2, 0, r / 2, r / 2, r / 2);
  (i.addColorStop(0, "rgba(255,255,255,1)"),
   i.addColorStop(0.25, "rgba(255,255,255,0.55)"),
   i.addColorStop(0.6, "rgba(255,255,255,0.12)"),
   i.addColorStop(1, "rgba(255,255,255,0)"),
   (e.fillStyle = i),
   e.fillRect(0, 0, r, r));
  let n = new vi(t);
  return ((n.colorSpace = ke), n);
 }
 function Iy(r = 256) {
  let t = Oi(r),
   e = t.getContext("2d"),
   i = e.createImageData(r, r),
   n = Jr(21);
  for (let o = 0; o < r; o++)
   for (let a = 0; a < r; a++) {
    let l = (a / r) * 2 - 1,
     c = (o / r) * 2 - 1,
     h = Math.hypot(l, c),
     d = n.fbm(l * 3 + 9, c * 3 + 9, 4),
     p = Dt(1 - (h + d * 0.3), 0, 1);
    p = Math.pow(p, 0.8);
    let f = Math.exp(-Math.pow((h - 0.45 + d * 0.15) * 5, 2)) * 0.35,
     u = 0.05 + f * 0.2 + (h < 0.35 ? 0 : 0.04),
     x = (o * r + a) * 4;
    ((i.data[x] = u * 255),
     (i.data[x + 1] = u * 255 * 0.95),
     (i.data[x + 2] = u * 255 * 0.9),
     (i.data[x + 3] = Dt(p * 1.5 + f, 0, 1) * 235));
   }
  e.putImageData(i, 0, 0);
  let s = new vi(t);
  return ((s.colorSpace = ke), s);
 }
 function Xu(
  r,
  {
   w: t = 512,
   h: e = 128,
   bg: i = null,
   border: n = null,
   fg: s = "#fff",
   rtl: o = !0,
   font: a = "Vazirmatn",
   weight: l = 700,
   padding: c = 10,
   align: h = "center",
  } = {},
 ) {
  let d = Oi(t, e),
   p = d.getContext("2d");
  (i && ((p.fillStyle = i), p.fillRect(0, 0, t, e)),
   n && ((p.strokeStyle = n), (p.lineWidth = 6), p.strokeRect(3, 3, t - 6, e - 6)),
   typeof r == "string" && (r = [{ text: r }]));
  let f = r.reduce((x, m) => x + (m.size || e * 0.5), 0),
   u = (e - f) / 2;
  ((p.direction = o ? "rtl" : "ltr"), (p.textBaseline = "middle"), (p.textAlign = h));
  for (let x of r) {
   let m = x.size || e * 0.5;
   ((p.font = `${x.weight || l} ${m}px ${x.font || a}, sans-serif`), (p.fillStyle = x.color || s));
   let g = h === "center" ? t / 2 : h === "right" ? t - c : c;
   (p.fillText(tx(x.text), g, u + m / 2), (u += m));
  }
  return sr(d, { repeat: !1 });
 }
 function Ly(r, t = 256, e = 512, i = "#e8b923") {
  let n = Oi(t, e),
   s = n.getContext("2d");
  ((s.strokeStyle = i), (s.lineWidth = 10), (s.globalAlpha = 0.9), s.strokeRect(8, 8, t - 16, e - 16), (s.fillStyle = i));
  let o = 36;
  ([
   [8, 8],
   [t - 8, 8],
   [8, e - 8],
   [t - 8, e - 8],
  ].forEach(([l, c]) => {
   s.fillRect(l < t / 2 ? l : l - o, (c < e / 2, c - 5), o, 10);
  }),
   (s.font = "800 150px Vazirmatn, sans-serif"),
   (s.textAlign = "center"),
   (s.textBaseline = "middle"),
   s.save(),
   s.translate(t / 2, e * 0.5),
   s.rotate(-Math.PI / 2),
   s.fillText(tx(String(r)), 0, 0),
   s.restore());
  let a = new vi(n);
  return ((a.colorSpace = ke), (a.anisotropy = z0), a);
 }
 function qu(r) {
  let i = Oi(512, 1024),
   n = i.getContext("2d"),
   s = layers.concrete.map.image;
  (n.drawImage(s, 0, 0,512,512), n.drawImage(s, 0, 512,512,512), (n.strokeStyle = "rgba(20,20,20,0.5)"), (n.lineWidth = 3));
  for (let o = 0; o <= 1024; o += 256) (n.beginPath(), n.moveTo(0, o), n.lineTo(512, o), n.stroke());
  return (
   n.beginPath(),
   n.moveTo(512 / 2, 0),
   n.lineTo(512 / 2, 1024),
   n.stroke(),
   (n.strokeStyle = "#e8b923"),
   (n.lineWidth = 12),
   n.strokeRect(24, 24, 464, 976),
   n.beginPath(),
   n.arc(512 / 2, 1024 / 2, 150, 0, Math.PI * 2),
   (n.lineWidth = 14),
   n.stroke(),
   n.beginPath(),
   n.moveTo(512 / 2 - 190, 1024 / 2),
   n.lineTo(512 / 2 + 190, 1024 / 2),
   n.moveTo(512 / 2, 1024 / 2 - 190),
   n.lineTo(512 / 2, 1024 / 2 + 190),
   (n.lineWidth = 8),
   n.stroke(),
   (n.fillStyle = "#e8b923"),
   (n.font = "800 190px Vazirmatn, sans-serif"),
   (n.textAlign = "center"),
   (n.textBaseline = "middle"),
   n.fillText(tx(String(r)), 512 / 2, 190),
   n.save(),
   n.translate(512 / 2, 834),
   n.rotate(Math.PI),
   n.fillText(tx(String(r)), 0, 0),
   n.restore(),
   (n.fillStyle = "rgba(0,0,0,0.18)"),
   n.fillRect(0, 0, 512, 10),
   n.fillRect(0, 1014, 512, 10),
   sr(i)
  );
 }
 function on(r, t = "", e = 1024, i = 256, n = "#16324f", s = "#f4f1e6") {
  let o = Oi(e, i),
   a = o.getContext("2d");
  function draw(){
  ((a.fillStyle = n), a.fillRect(0, 0, e, i), (a.fillStyle = "#e8b923"));
  for (let l = -i; l < e + i; l += 48)
   (a.beginPath(),
    a.moveTo(l, i),
    a.lineTo(l + 24, i),
    a.lineTo(l + 24 + 20, i - 20),
    a.lineTo(l + 20, i - 20),
    a.fill(),
    a.beginPath(),
    a.moveTo(l, 0),
    a.lineTo(l + 24, 0),
    a.lineTo(l + 24 - 20, 20),
    a.lineTo(l - 20, 20),
    a.fill());
   a.fillStyle=s;a.direction=english()?'ltr':'rtl'
   a.textAlign="center";a.textBaseline="middle"
   a.font="800 "+(t?Math.min(110,i*.47):Math.min(140,i*.65))+"px Vazirmatn, sans-serif"
   a.fillText(typeof r==='function'?r():tx(r),e/2,t?i*.415:i/2,e-42)
   if(t){
    a.font="500 "+Math.min(52,i*.222)+"px Vazirmatn, sans-serif"
    a.fillStyle="#c9d6e2";a.fillText(tx(t),e/2,i*.752,e-48)
   }
  }
  draw()
  const texture=sr(o,{repeat:false})
  onLocale(()=>{draw();texture.needsUpdate=true},typeof r==="function")
  return texture
 }
 var w = {},
  oi = {},
  Uy = null;
 function Ji(r) {
  return (
   (r.onBeforeCompile = (t) => {
    t.fragmentShader = t.fragmentShader.replace(
     "#include <lights_fragment_begin>",
     pe.lights_fragment_begin.replace(
      "getDirectionalLightInfo( directionalLight, directLight );",
      "getDirectionalLightInfo( directionalLight, directLight ); directLight.color = vec3(0.0);",
     ),
    );
   }),
   (r.customProgramCacheKey = () => "indoor"),
   (r.envMap = Uy),
   (r.envMapIntensity = 1),
   r
  );
 }
 function Oy(r) {
  Uy = r;
  let t={...layers.wall},e={...layers.hangar},i={...layers.concrete},n={...layers.steel},s=layers.camo,o=layers.corr,a={...layers.asphalt},l=layers.hazard,c=layers.rubber,h={...layers.sand};
  (Object.assign(oi, { concrete: t, floorT: e, concreteOut: i, metal: n, camo: s, corr: o, asphalt: a, hazard: l, rubber: c, sand: h }),
   (oi.road = Cy()));
  let d = (p) => new ee(p);
  ((w.wall = Ji(d({ map: t.map, normalMap: t.normalMap, roughness: 0.88, color: 12896460 }))),
   (w.floor = Ji(d({ map: e.map, normalMap: e.normalMap, roughness: 0.42, metalness: 0.05, color: 16777215 }))),
   (w.ceil = Ji(d({ map: t.map, normalMap: t.normalMap, roughness: 0.95, color: 11186360 }))),
   (w.steel = Ji(d({ map: n.map, normalMap: n.normalMap, roughness: 0.5, metalness: 0.75, color: 13620957 }))),
   (w.steelDark = Ji(d({ map: n.map, normalMap: n.normalMap, roughness: 0.55, metalness: 0.55, color: 9147293 }))),
   (w.hazard = Ji(d({ map: l.map, normalMap: l.normalMap, roughness: 0.7 }))),
   (w.pipeRed = Ji(d({ color: 11020318, roughness: 0.45, metalness: 0.5 }))),
   (w.pipeBlue = Ji(d({ color: 2776479, roughness: 0.45, metalness: 0.5 }))),
   (w.pipeYellow = Ji(d({ color: 13804580, roughness: 0.45, metalness: 0.5 }))),
   (w.pipeGray = Ji(d({ color: 9080982, roughness: 0.4, metalness: 0.7 }))),
   (w.crate = Ji(d({ map: n.map, normalMap: n.normalMap, roughness: 0.6, metalness: 0.4, color: 6187850 }))),
   (w.crateTan = Ji(d({ map: n.map, normalMap: n.normalMap, roughness: 0.65, metalness: 0.3, color: 9075285 }))),
   (w.black = Ji(d({ color: 1382169, roughness: 0.6, metalness: 0.4 }))),
   (w.lamp = new ee({ color: 2236962, emissive: new ut(1, 0.93, 0.8), emissiveIntensity: 3.2, roughness: 0.5 })),
   (w.lampWarm = new ee({ color: 2236962, emissive: new ut(1, 0.55, 0.2), emissiveIntensity: 3 })),
   (w.lampRed = new ee({ color: 2228224, emissive: new ut(1, 0.1, 0.05), emissiveIntensity: 3 })),
   (w.lampGreen = new ee({ color: 8704, emissive: new ut(0.1, 1, 0.25), emissiveIntensity: 2.5 })),
   (w.glass = new ee({ color: 4876928, roughness: 0.05, metalness: 0.9, transparent: !0, opacity: 0.32, envMap: r, depthWrite: !1 })),
   (w.carpet = Ji(d({ color: 2765632, roughness: 0.95 }))),
   (w.wood = Ji(d({ color: 5980978, roughness: 0.7 }))),
   (w.white = Ji(d({ color: 14277855, roughness: 0.6 }))),
   (w.concreteOut = d({ map: i.map, normalMap: i.normalMap, roughness: 0.9, color: 10262154 })),
   (w.metalOut = d({ map: n.map, normalMap: n.normalMap, roughness: 0.5, metalness: 0.7 })),
   (w.metalOutDark = d({ map: n.map, normalMap: n.normalMap, roughness: 0.55, metalness: 0.7, color: 5923178 })),
   (w.corrOut = d({ map: o.map, normalMap: o.normalMap, roughness: 0.6, metalness: 0.5 })),
   (w.corrOutTan = d({ map: o.map, normalMap: o.normalMap, roughness: 0.65, metalness: 0.4, color: 13613450 })),
   (w.camo = d({ map: s.map, normalMap: s.normalMap, roughness: 0.62, metalness: 0.15 })),
   (w.camoDark = d({ map: s.map, roughness: 0.7, metalness: 0.1, color: 6975580 })),
   (w.asphalt = d({ map: oi.road, roughness: 0.92, polygonOffset: !0, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })),
   (w.rubber = d({ map: c.map, normalMap: c.normalMap, roughness: 0.85, color: 16777215 })),
   (w.hazardOut = d({ map: l.map, roughness: 0.7 })),
   (w.glassOut = new ee({ color: 2042419, roughness: 0.06, metalness: 0.85 })),
   (w.black = w.black),
   (w.olive = d({ color: 4870710, roughness: 0.7, metalness: 0.2 })),
   (w.sandbag = d({ color: 10193506, roughness: 0.95 })),
   (w.rustRed = d({ color: 6961704, roughness: 0.8, metalness: 0.4 })),
   (w.paintWhite = d({ color: 14211282, roughness: 0.55, metalness: 0.2 })),
   (w.paintGray = d({ color: 8159880, roughness: 0.55, metalness: 0.3 })),
   (w.missileBody = d({ color: 14276300, roughness: 0.38, metalness: 0.35 })),
   (w.missileDark = d({ color: 2303787, roughness: 0.5, metalness: 0.5 })),
   (w.nozzle = d({ color: 3814192, roughness: 0.5, metalness: 0.8 })),
   (w.rock = d({ map: h.map, normalMap: h.normalMap, roughness: 0.95, color: 16777215 })));
 }
 function Ps(r, t, e, i = 4) {
  let n = new re(r, t, e),
   s = n.attributes.uv,
   o = [
    [e, t],
    [e, t],
    [r, e],
    [r, e],
    [r, t],
    [r, t],
   ];
  for (let a = 0; a < 6; a++)
   for (let l = 0; l < 4; l++) {
    let c = a * 4 + l;
    s.setXY(c, (s.getX(c) * o[a][0]) / i, (s.getY(c) * o[a][1]) / i);
   }
  return n;
 }
 function aE(r, t, e = 4) {
  let i = new Qt(r, t),
   n = i.attributes.uv;
  for (let s = 0; s < n.count; s++) n.setXY(s, (n.getX(s) * r) / e, (n.getY(s) * t) / e);
  return i;
 }
 var lE = new Vt(),
  Dy = new Fe(),
  Ny = new Ai(),
  ky = new R(),
  zy = new R(1, 1, 1),
  xi = class {
   constructor() {
    this.map = new Map();
   }
   add(t, e, i) {
    let n = this.map.get(e);
    n || ((n = { mat: e, list: [] }), this.map.set(e, n));
    let s = t.clone();
    (s.applyMatrix4(i), n.list.push(s));
   }
   mat4(t, e, i, n = 0, s = 0, o = 0, a = 1, l = 1, c = 1) {
    return (Ny.set(n, s, o, "YXZ"), Dy.setFromEuler(Ny), ky.set(t, e, i), zy.set(a, l, c), lE.compose(ky, Dy, zy));
   }
   box(t, e, i, n, s, o, a, l = 0, c = 4, h = 0, d = 0) {
    this.add(Ps(e, i, n, c), t, this.mat4(s, o, a, h, l, d));
   }
   plane(t, e, i, n, s, o, a = 0, l = 0, c = 0, h = 4) {
    this.add(aE(e, i, h), t, this.mat4(n, s, o, a, l, c));
   }
   cyl(t, e, i, n, s, o, a, l = 14, c = 0, h = 0, d = 0) {
    this.add(new Jt(e, i, n, l, 1), t, this.mat4(s, o, a, c, h, d));
   }
   sphere(t, e, i, n, s, o = 14, a = 10, l = 1, c = 1, h = 1) {
    this.add(new Be(e, o, a), t, this.mat4(i, n, s, 0, 0, 0, l, c, h));
   }
   build(t, { cast: e = !0, receive: i = !0 } = {}) {
    let n = [];
    for (let { mat: s, list: o } of this.map.values()) {
     if (!o.length) continue;
     let a = o.some((p) => p.index),
      l = o.every((p) => p.index),
      c = a && !l ? o.map((p) => (p.index ? p.toNonIndexed() : p)) : o,
      h = k0(c, !1);
     o.forEach((p) => p.dispose());
     let d = new ht(h, s);
     ((d.castShadow = e && !s.transparent), (d.receiveShadow = i), t.add(d), n.push(d));
    }
    return (this.map.clear(), n);
   }
  };
 function ls(r) {
  let t = new Map();
  for (let e of [...r.children]) {
   if (!e.isMesh || e.isInstancedMesh) continue;
   let i = e.material.uuid + (e.castShadow ? "c" : "n") + (e.receiveShadow ? "r" : "n");
   (t.has(i) || t.set(i, { mat: e.material, cast: e.castShadow, recv: e.receiveShadow, list: [] }), t.get(i).list.push(e));
  }
  for (let e of t.values()) {
   if (e.list.length < 2) continue;
   let i = e.list.map((c) => (c.updateMatrix(), c.geometry.clone().applyMatrix4(c.matrix))),
    n = i.some((c) => c.index),
    s = i.every((c) => c.index),
    o = n && !s ? i.map((c) => (c.index ? c.toNonIndexed() : c)) : i,
    a = k0(o, !1);
   if (!a) continue;
   let l = new ht(a, e.mat);
   ((l.castShadow = e.cast), (l.receiveShadow = e.recv), r.add(l));
   for (let c of e.list) (r.remove(c), c.geometry.dispose());
  }
 }
 var $u = class {
  constructor(t) {
   ((this.root = t),
    (t.innerHTML = `
<div id="loading"><h1>آسمانِ آتش</h1><div class="bar"><i></i></div><div class="sm" id="loadTxt">در حال ساخت جهان…</div></div>
<div id="menu" class="hidden"></div>
<div id="pause" class="hidden"><div style="font-size:34px;font-weight:800;color:var(--amber)">بازی متوقف شد</div><div>برای ادامه روی صفحه کلیک کن</div><div class="sm">(<span class="ltr">Esc</span> = توقف)</div></div>
<div id="hud" class="hidden">
  <div id="obj" class="panel"><div class="lbl" id="objLbl"></div><div class="txt" id="objTxt"></div><div class="steps" id="objSteps"></div></div>
  <div id="mission" class="panel"></div>
  <div id="toasts"></div>
  <div id="marks"></div>
  <div id="prompt" class="panel hidden"></div>
  <div id="radio" class="panel hidden"></div>
  <div id="speed" class="panel hidden"><div class="v" id="spdV">0</div><div class="u">کیلومتر بر ساعت</div></div>
  <div id="mapwrap" class="panel"><canvas id="map" width="480" height="336"></canvas><div class="n">N</div></div>
  <div id="clock"></div>
  <div id="hint"></div>
  <div id="danger" class="hidden"></div>
  <div id="threat" class="hidden"></div>
  <div id="countlbl" class="hidden"></div><div id="count" class="hidden"></div>
  <div id="flights" class="panel hidden"><h3>پروازهای فعال <span id="fwarp"></span></h3><div id="flRows"></div><div id="aiBox" class="hidden"></div><div id="flHint" class="hidden"></div><div class="sm"><span class="ltr">T</span> تسریع زمان \xB7 <span class="ltr">X</span> نمای پهپاد \xB7 <span class="ltr">M</span> نقشه</div></div>
  <div id="flight" class="panel hidden"><h3 id="fTitle">پرواز موشک</h3><div class="ph" id="fPhase"></div>
    <div class="r"><span>ارتفاع</span><b id="fAlt"></b></div><div class="r"><span>سرعت</span><b id="fSpd"></b></div>
    <div class="r"><span>فاصله تا هدف</span><b id="fDst"></b></div><div class="r"><span>زمان پرواز</span><b id="fT"></b></div><div class="r"><span>زمان تا برخورد</span><b id="fEta"></b></div>
    <div class="r" id="fThrRow"><span>تهدید</span><b id="fThr" style="direction:rtl"></b></div>
    <div class="sm" style="margin-top:6px">ماوس: چرخاندن دوربین \xB7 <span class="ltr">C</span>: تغییر نما \xB7 <span class="ltr">Space</span>: رد کردن</div></div>
</div>
<div id="bigmap" class="hidden"><canvas id="bmc"></canvas><div id="bmCur" class="panel"></div><div id="bmLeg" class="panel"><b>نقشهٔ عملیات</b><div><i style="background:#ffbf56;border-radius:50%"></i> ایستگاه گشت دره</div><div><i style="background:#78c4df"></i> مسیر زیرزمینی</div><div><i style="background:#ffd23c"></i> هدف ماموریت</div><div><i style="background:#ff6d5a"></i> پایگاه دشمن / هدف بزرگ</div><div><i style="background:#ff4a3a;border-radius:50%"></i> برد پدافند و رهگیر</div><div><i style="background:#4fe3ff"></i> موشک \xB7 <i style="background:#ffcf6e"></i> پهپاد</div><div><i style="background:#ffb870"></i> جادهٔ کوهستان و ایستگاه‌ها</div><div><i style="background:#4ff0c4"></i> لانچر \xB7 <i style="background:#7dffc8;border-radius:50%"></i> مختصات ثبت‌شده</div><div class="sm">چرخ ماوس یا <kbd>+</kbd> <kbd>−</kbd>: زوم \xB7 کشیدن یا کلیدهای جهت‌دار: جابه‌جایی \xB7 کلیک روی هدف: مشخصات و مختصات دقیق (E/N) \xB7 کلیک روی زمین: سنجاق \xB7 کلیک راست: حذف \xB7 دوبار کلیک یا <kbd>0</kbd>: نمای کل \xB7 <kbd>T</kbd> تسریع زمان \xB7 <kbd>M</kbd>/<kbd>Esc</kbd> بستن</div></div></div>
<div id="board" class="hidden"></div>
<div id="sbx" class="hidden"></div>
<div id="console" class="panel hidden"></div>
<div id="result" class="hidden"></div>`),
    (this.el = {}));
   for (let e of [
    "loading",
    "loadTxt",
    "menu",
    "pause",
    "hud",
    "obj",
    "objLbl",
    "objTxt",
    "objSteps",
    "mission",
    "toasts",
    "marks",
    "prompt",
    "radio",
    "speed",
    "spdV",
    "mapwrap",
    "map",
    "clock",
    "hint",
    "danger",
    "threat",
    "count",
    "countlbl",
    "flights",
    "fwarp",
    "flRows",
    "aiBox",
    "flHint",
    "flight",
    "fTitle",
    "fPhase",
    "fAlt",
    "fSpd",
    "fDst",
    "fT",
    "fEta",
    "fThr",
    "fThrRow",
    "board",
    "console",
    "result",
    "bigmap",
    "sbx",
   ])
    this.el[e] = t.querySelector("#" + e);
   ((this.mapCtx = this.el.map.getContext("2d")),
    (this.markPool = []),
    (this.radioT = 0),
    (this.flashEl = document.getElementById("flash")));
  }
  progress(t, e) {
   ((this.el.loading.querySelector(".bar i").style.width = Math.round(t * 100) + "%"), e && (this.el.loadTxt.textContent = e));
  }
  hideLoading() {
   this.el.loading.classList.add("hidden");
  }
  showLoading() {
   this.el.loading.classList.remove("hidden");
  }
  showPause(t) {
   this.el.pause.classList.toggle("hidden", !t);
  }
  showHud(t) {
   this.el.hud.classList.toggle("hidden", !t);
  }
  setObjective(t, e, i, n) {
   const key=[t,e,i,n].join('|')
   if(key===this.lastObjective)return
   this.lastObjective=key
   if (((this.el.objLbl.textContent = t), (this.el.objTxt.textContent = e), i)) {
    let s = this.el.objSteps;
    (s.children.length !== i && (s.innerHTML = "<i></i>".repeat(i)),
     [...s.children].forEach((o, a) => {
      o.className = a < n ? "done" : a === n ? "cur" : "";
     }),
     (s.style.display = ""));
   } else this.el.objSteps.style.display = "none";
  }
  setPrompt(t) {
   let e = this.el.prompt;
   if (!t) {
    this._prompt && (e.classList.add("hidden"), (this._prompt = null));
    return;
   }
   (this._prompt !== t && ((e.innerHTML = t), (this._prompt = t)), e.classList.remove("hidden"));
  }
  toast(t, e = "", i = 4200) {
   const last=this.el.toasts.lastElementChild
   if(last?.dataset?.message===t&&!last.style.opacity)return
   let n = document.createElement("div");
   for (n.dataset.message=t,n.className = "toast panel " + e, n.innerHTML = t, this.el.toasts.appendChild(n); this.el.toasts.children.length > 4;)
    this.el.toasts.firstChild.remove();
   setTimeout(() => {
    ((n.style.transition = "opacity .4s"), (n.style.opacity = "0"), setTimeout(() => n.remove(), 450));
   }, i);
  }
  radio(t, e, i = 5200) {
   let n = this.el.radio;
   ((n.innerHTML = `<b>${t}:</b> ${e}`),
    n.classList.remove("hidden"),
    clearTimeout(this._radioT),
    (this._radioT = setTimeout(() => n.classList.add("hidden"), i)));
  }
  setClock(t, e) {
   let i = Math.floor(t) % 24,
    n = Math.floor((t % 1) * 60),
    s = `${String(i).padStart(2, "0")}:${String(n).padStart(2, "0")}`,
    o = `${ct(s)}<i>${e}</i>`;
   this._clk !== o && ((this._clk = o), (this.el.clock.innerHTML = o));
  }
  setSpeed(t) {
   if (t == null) {
    this.el.speed.classList.add("hidden");
    return;
   }
   (this.el.speed.classList.remove("hidden"), (this.el.spdV.textContent = ct(Math.round(Math.abs(t)))));
  }
  setMission(t, e, i) {
   ((this.el.mission.innerHTML = t), this.el.mission.classList.toggle("mini", !!e), this.el.mission.classList.toggle("fl", !!i));
  }
  setHint(t) {
   this._hint !== t && ((this.el.hint.innerHTML = t), (this._hint = t));
  }
  setDanger(t) {
   let e = this.el.danger;
   if (!t) {
    e.classList.add("hidden");
    return;
   }
   ((e.textContent = t), e.classList.remove("hidden"));
  }
  countdown(t, e) {
   let i = this.el.count,
    n = this.el.countlbl.classList.contains("hidden");
   if (t == null) {
    (i.classList.add("hidden"), this.el.countlbl.classList.add("hidden"));
    return;
   }
   ((i.textContent = t > 0 ? ct(t) : "شلیک!"),
    i.classList.remove("hidden"),
    (this.el.countlbl.textContent = e || ""),
    this.el.countlbl.classList.remove("hidden"));
  }
  setFlight(t) {
   let e = this.el.flight;
   if (!t) {
    e.classList.add("hidden");
    return;
   }
   (e.classList.remove("hidden"),
    (this.el.fPhase.textContent = t.phase),
    (this.el.fAlt.textContent = ct(Math.round(t.alt)) + " m"),
    (this.el.fSpd.textContent = ct(Math.round(t.v)) + " m/s"),
    (this.el.fDst.textContent = ct((t.dist / 1e3).toFixed(2)) + " km"),
    (this.el.fT.textContent = ct(t.t.toFixed(1)) + " s"),
    (this.el.fEta.textContent = t.eta != null ? "~ " + ct(Math.round(t.eta)) + " s" : "—"),
    (this.el.fTitle.textContent = t.title || "پرواز موشک"));
   let i = t.threat || { text: "ایمن", kind: "ok" };
   ((this.el.fThr.textContent = i.text),
    (this.el.fThr.style.color = i.kind === "bad" ? "#ff5a4a" : i.kind === "warn" ? "#ffb02e" : "#5dff9a"));
  }
  setFlights(t, e, i, n) {
   let s = this.el.flights;
   if (!t.length && !n) {
    s.classList.add("hidden");
    return;
   }
   s.classList.remove("hidden");
   let o = t
    .map(
     (h) =>
      `<div class="fr ${h.kind || ""}"><span>${h.t}</span><b>${h.eta2 != null && Math.abs(h.eta2 - h.eta) > 3 ? `${ct(Math.round(h.eta))}–${ct(Math.round(h.eta2))}` : ct(Math.round(h.eta))} s</b></div>`,
    )
    .join("");
   this._fl !== o && ((this.el.flRows.innerHTML = o), (this._fl = o));
   let a = i ? "⏩ \xD7" + ct(i) : "";
   this._fw !== a && ((this.el.fwarp.textContent = a), (this._fw = a));
   let l = this.el.aiBox;
   if (!n) (l.classList.add("hidden"), (this._ai = null));
   else {
    let h =
     `<div class="ah"><span>\u{1F916} هوش مصنوعی شلیک</span><i>رهگیر باقی‌مانده در پدافند هدف: ${ct(n.ammo)} از ${ct(n.ammo0)}</i></div>` +
     n.lines
      .map(
       (d) =>
        `<div class="al ${d.safe ? "" : "bad"}"><span>${d.name}</span><b>${d.wait > 0 ? `شلیک ${ct(d.wait)}s` : "شلیک!"} → برخورد ${ct(d.hit)}s ${d.safe ? "✔" : "⚠"}</b></div>`,
      )
      .join("") +
     (n.hold ? `<div class="ahold">${n.hold}</div>` : "");
    (this._ai !== h && ((l.innerHTML = h), (this._ai = h)), l.classList.remove("hidden"));
   }
   let c = this.el.flHint;
   e ? ((c.className = "hint " + e.kind), c._t !== e.text && ((c.textContent = e.text), (c._t = e.text))) : c.classList.add("hidden");
  }
  setThreat(t, e = "warn") {
   let i = this.el.threat;
   if (!t) {
    i.classList.add("hidden");
    return;
   }
   ((i.textContent = t), (i.className = e));
  }
  flash(t) {
   this.flashEl && (this.flashEl.style.opacity = t);
  }
  setMarkers(t) {
   let e = this.el.marks;
   for (; this.markPool.length < t.length;) {
    let i = document.createElement("div");
    ((i.className = "mk"), (i.innerHTML = "<span></span><i></i><small></small>"), e.appendChild(i), this.markPool.push(i));
   }
   this.markPool.forEach((i, n) => {
    let s = t[n];
    if (!s) {
     i.style.display = "none";
     return;
    }
    ((i.style.display = ""),
     (i.style.left = s.x + "px"),
     (i.style.top = s.y + "px"),
     (i.style.color = s.color || "#ffb02e"),
     (i.children[0].textContent = s.label),
     (i.children[2].textContent = s.sub || ""));
   });
  }
  showBoard(t, e, i, n = 0, s = null) {
   let o = this.el.board;
   ((o.innerHTML = `<div class="box panel"><h2>تابلوی ماموریت‌ها</h2><div class="sm">یکی را انتخاب کن. هر ماموریت به تعداد موشک‌هایش لانچر دارد و هر لانچر کلاهک مخصوص هدفش را حمل می‌کند.</div>
      <div class="alertbar"><span>سطح هشدار پدافند دشمن</span><b>${"●".repeat(n)}${"○".repeat(4 - n)}</b><span class="sm">${n ? "رادار دشمن محل شلیک قبلی تو را ثبت کرده: رهگیر بیشتر، واکنش سریع‌تر. با شلیک از سکوی قله یا بدون ردیابی شدن، سطح پایین می‌آید." : "دشمن هنوز منشأ پرتاب تو را نمی‌شناسد."}</span>${s ? '<button class="btn" id="sbxBtn">\u{1F3AF} حالت تمرین \xB7 میدان تیر آزاد</button>' : ""}</div>
      <div class="grid">${t
       .map((l, c) => {
        let h = l.slots.filter((u) => u.type === "drone").length,
         d = l.slots.length - h,
         p = Math.min(2, 6 - l.slots.length),
         f =
          l.drone && p > 0
           ? `<div class="dchips" data-i="${c}"><span>پهپاد پشتیبان (اختیاری):</span><button data-n="0" class="on">بدون</button>${[
              1, 2,
             ]
              .filter((u) => u <= p)
              .map((u) => `<button data-n="${u}">${ct(u)} دسته (${ct(u * 5)} شاهد)</button>`)
              .join("")}</div>`
           : "";
        return `<div class="mcard" data-i="${c}"><span class="num">${ct(c+1)}</span>${l.best ? `<span class="best">${"★".repeat(l.best)}</span>` : ""}<h4>${l.title}</h4><p>${l.brief}</p>${l.threat ? `<div class="thr">⚠ ${l.threat}</div>` : ""}${f}
        <div class="tags"><span class="tag ${l.diffKind}">${l.diff}</span>${l.slots.length ? `<span class="tag">${d ? ct(d) + " موشک" : ""}${d && h ? " + " : ""}${h ? ct(h) + " دستهٔ پهپاد" : ""} \xB7 ${ct(l.slots.length)} لانچر</span>` : ""}<span class="tag">${l.place}</span></div></div>`;
       })
       .join("")}</div>
      <div style="margin-top:14px;text-align:left"><button class="btn" id="boardClose">بستن (Esc)</button></div></div>`),
    o.classList.remove("hidden"));
   let a = {};
   (o.querySelectorAll(".dchips").forEach((l) => {
    ((l.onclick = (c) => c.stopPropagation()),
     l.querySelectorAll("button").forEach((c) => {
      c.onclick = (h) => {
       (h.stopPropagation(),
        (a[l.dataset.i] = +c.dataset.n),
        l.querySelectorAll("button").forEach((d) => d.classList.toggle("on", d === c)));
      };
     }));
   }),
    o.querySelectorAll(".mcard").forEach((l) => {
     l.onclick = () => e(+l.dataset.i, a[l.dataset.i] || 0);
    }),
    (o.querySelector("#boardClose").onclick = i),
    s && (o.querySelector("#sbxBtn").onclick = s),
    (this.boardOpen = !0));
  }
  showSandbox(t, e, i, n) {
   let s = this.el.sbx,
    o = (h, d) =>
     (d ? `<option value="none" ${!h || h === "none" ? "selected" : ""}>— بدون —</option>` : "") +
     Object.keys(e)
      .map((p) => `<option value="${p}" ${p === h ? "selected" : ""}>${e[p].name}</option>`)
      .join("");
   ((s.innerHTML = `<div class="box panel"><h2>حالت تمرین \xB7 میدان تیر آزاد</h2>
      <div class="sm">بدون ماموریت و امتیاز: هر کلاهکی را روی هر لانچر بگذار، هر مختصاتی را (داخل برد) وارد کن و با کلید <kbd>P</kbd> روی کنترل‌گر نوع مسیر (عادی / پرتابی / تخت) را عوض کن. اهداف و پدافند با \xABبازچینی\xBB دوباره ساخته می‌شوند.</div>
      <div class="sbxgrid">${[0, 1, 2, 3, 4, 5].map((h) => `<label>لانچر ${h + 1}<select data-i="${h}">${o(t.types[h], h >= 4)}</select></label>`).join("")}</div>
      <div class="sbxrow"><label>ساعت روز: <b id="sbxTodV"></b><input type="range" id="sbxTod" min="0" max="24" step="0.25" value="${t.tod}"></label></div>
      <div class="sbxrow"><label><input type="checkbox" id="sbxFreeze" ${t.freeze ? "checked" : ""}> ثابت نگه‌داشتن ساعت</label>
        <label><input type="checkbox" id="sbxDef" ${t.defense ? "checked" : ""}> پدافند دشمن فعال</label>
        <label><input type="checkbox" id="sbxQuick" ${t.quick ? "checked" : ""}> لانچرها آماده روی سکوها (شروع سریع)</label></div>
      <div class="sbxrow"><label>سطح هشدار پدافند: <select id="sbxAlert">${[0, 1, 2, 3, 4].map((h) => `<option value="${h}" ${h === t.alert ? "selected" : ""}>${h}</option>`).join("")}</select></label></div>
      <div class="sm">کلیدها در تمرین: <kbd>B</kbd> این پنجره \xB7 <kbd>[</kbd> <kbd>]</kbd> ساعت \xB1۱ \xB7 <kbd>M</kbd> نقشه \xB7 <kbd>L</kbd> آسانسور</div>
      <div style="margin-top:14px;display:flex;gap:10px;justify-content:space-between"><button class="btn" id="sbxClose">بستن (Esc)</button><button class="btn big" id="sbxGo">اعمال و بازچینی</button></div></div>`),
    s.classList.remove("hidden"));
   let a = s.querySelector("#sbxTodV"),
    l = s.querySelector("#sbxTod"),
    c = () => {
     let h = +l.value,
      d = Math.floor(h) % 24,
      p = Math.round((h - Math.floor(h)) * 60);
     a.textContent = `${ct(String(d).padStart(2, "0"))}:${ct(String(p).padStart(2, "0"))}`;
    };
   ((l.oninput = c),
    c(),
    (s.querySelector("#sbxClose").onclick = n),
    (s.querySelector("#sbxGo").onclick = () =>
     i({
      types: [...s.querySelectorAll("select[data-i]")].map((h) => h.value),
      tod: +l.value,
      freeze: s.querySelector("#sbxFreeze").checked,
      defense: s.querySelector("#sbxDef").checked,
      quick: s.querySelector("#sbxQuick").checked,
      alert: +s.querySelector("#sbxAlert").value,
     })),
    (this.sbxOpen = !0));
  }
  hideSandbox() {
   (this.el.sbx.classList.add("hidden"), (this.sbxOpen = !1));
  }
  hideBoard() {
   (this.el.board.classList.add("hidden"), (this.boardOpen = !1));
  }
  showConsole(t, e, i, n = {}) {
   let s = this.el.console;
   ((s.innerHTML = `<h3><span>${t}</span><span class="sm">[E] خروج</span></h3>
      <div class="sec" id="cs1"><div class="st"><span>${n.drone ? "۱) قفسهٔ پرتاب پهپاد" : "۱) عمودسازی موشک"}</span><span class="ok" id="cs1ok"></span></div>
        <div class="gauges" style="${n.drone ? "display:none" : ""}"><canvas id="gElev" width="300" height="260"></canvas><canvas id="gTilt" width="300" height="260"></canvas></div>
        <div class="lockbar" style="${n.drone ? "display:none" : ""}"><i id="lockI"></i></div>
        ${n.drone ? '<div class="sm">قفسهٔ ریلی با زاویهٔ ثابت ۱۷\xB0 مستقر است؛ نیازی به عمودسازی نیست. پهپادها یکی‌یکی با فاصلهٔ ۲ ثانیه از ریل پرتاب می‌شوند، با کمک بطری JATO شتاب می‌گیرند و در ارتفاع کم به سمت مختصات پرواز می‌کنند.</div>' : ""}
        <div class="sm" style="${n.drone ? "display:none" : ""}">نگه‌داشتن <kbd>W</kbd> / <kbd>S</kbd> = بالا / پایین بردن موشک (با <kbd>Shift</kbd> دقیق‌تر). <kbd>A</kbd> / <kbd>D</kbd> = اصلاح انحراف. زاویه ۹۰\xB0\xB1۱ و انحراف \xB1۰٫۴ را ۱٫۵ ثانیه نگه دار.</div></div>
      <div class="sec off" id="cs2"><div class="st"><span>۲) مختصات هدف</span><span class="ok" id="cs2ok"></span></div>
        <div class="given">${n.free ? "حالت تمرین: <b>هر مختصاتی داخل برد</b>" : `مختصات ماموریت: <b>E ${e.E} \xB7 N ${e.N}</b>`}</div>
        <div class="fields"><div class="fld on" id="fE"><label>شرقی (E)</label><div class="val" id="vE">-----</div></div><div class="fld" id="fN"><label>شمالی (N)</label><div class="val" id="vN">-----</div></div></div>
        <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((o) => `<button data-k="${o}">${o}</button>`).join("")}<button data-k="back">⌫</button><button data-k="0">0</button><button data-k="enter" class="go">ثبت</button></div>
        <div class="sm" id="csProf"></div><div class="sm" id="csEta"></div>
        <div id="coordMsg" class="sm"></div></div>
      <div class="foot">ارقام را با صفحه‌کلید هم می‌توانی بزنی: <kbd>Tab</kbd> جابه‌جایی فیلد، <kbd>Enter</kbd> ثبت</div>`),
    s.classList.remove("hidden"),
    s.querySelectorAll(".keypad button").forEach((o) => {
     o.onclick = () => i.key(o.dataset.k);
    }),
    (s.querySelector("#fE").onclick = () => i.field(0)),
    (s.querySelector("#fN").onclick = () => i.field(1)),
    (this.cx = {
     elev: s.querySelector("#gElev").getContext("2d"),
     tilt: s.querySelector("#gTilt").getContext("2d"),
     lock: s.querySelector("#lockI"),
     s1: s.querySelector("#cs1"),
     s2: s.querySelector("#cs2"),
     s1ok: s.querySelector("#cs1ok"),
     s2ok: s.querySelector("#cs2ok"),
     prof: s.querySelector("#csProf"),
     eta: s.querySelector("#csEta"),
     fE: s.querySelector("#fE"),
     fN: s.querySelector("#fN"),
     vE: s.querySelector("#vE"),
     vN: s.querySelector("#vN"),
     msg: s.querySelector("#coordMsg"),
    }));
  }
  hideConsole() {
   (this.el.console.classList.add("hidden"), (this.cx = null));
  }
  consoleOpen() {
   return !this.el.console.classList.contains("hidden");
  }
  updateConsole(t) {
   let e = this.cx;
   if (!e) return;
   let i = e.elev;
   ((i.direction = "ltr"), (e.tilt.direction = "ltr"));
   let n = 50,
    s = 225,
    o = 190;
   (i.clearRect(0, 0, 300, 260),
    (i.strokeStyle = "rgba(255,255,255,.4)"),
    (i.lineWidth = 3),
    i.beginPath(),
    i.arc(n, s, o, -Math.PI / 2, 0),
    i.stroke());
   for (let h = 0; h <= 90; h += 10) {
    let d = (h * Math.PI) / 180,
     p = h % 30 === 0 ? 16 : 9;
    ((i.lineWidth = h === 90 ? 4 : 2),
     (i.strokeStyle = h === 90 ? "#5dff9a" : "rgba(255,255,255,.55)"),
     i.beginPath(),
     i.moveTo(n + Math.cos(d) * o, s - Math.sin(d) * o),
     i.lineTo(n + Math.cos(d) * (o - p), s - Math.sin(d) * (o - p)),
     i.stroke());
   }
   let a = (t.elev * Math.PI) / 180;
   ((i.strokeStyle = t.okElev ? "#5dff9a" : "#ffb02e"),
    (i.lineWidth = 5),
    (i.lineCap = "round"),
    i.beginPath(),
    i.moveTo(n, s),
    i.lineTo(n + Math.cos(a) * (o - 8), s - Math.sin(a) * (o - 8)),
    i.stroke(),
    (i.fillStyle = "#fff"),
    (i.font = "700 26px Vazirmatn"),
    (i.textAlign = "left"),
    i.fillText(tx(ct(t.elev.toFixed(1)) + "\xB0"), 120, 150),
    (i.font = "600 15px Vazirmatn"),
    (i.fillStyle = "#9fb2c4"),
    i.fillText(tx("زاویه"), 120, 172));
   let l = e.tilt;
   (l.clearRect(0, 0, 300, 260),
    (l.strokeStyle = "rgba(255,255,255,.4)"),
    (l.lineWidth = 3),
    l.beginPath(),
    l.arc(150, 130, 95, 0, Math.PI * 2),
    l.stroke(),
    (l.strokeStyle = "rgba(255,255,255,.2)"),
    (l.lineWidth = 1.5),
    l.beginPath(),
    l.moveTo(55, 130),
    l.lineTo(245, 130),
    l.moveTo(150, 35),
    l.lineTo(150, 225),
    l.stroke(),
    (l.strokeStyle = "#5dff9a"),
    (l.lineWidth = 2),
    l.beginPath(),
    l.arc(150, 130, 14, 0, Math.PI * 2),
    l.stroke());
   let c = 150 + Math.max(-1, Math.min(1, t.tilt / 4)) * 85;
   if (
    ((l.fillStyle = t.okTilt ? "#5dff9a" : "#ffb02e"),
    l.beginPath(),
    l.arc(c, 130, 11, 0, Math.PI * 2),
    l.fill(),
    (l.fillStyle = "#fff"),
    (l.font = "700 22px Vazirmatn"),
    (l.textAlign = "center"),
    l.fillText(tx(ct((t.tilt >= 0 ? "+" : "") + t.tilt.toFixed(1)) + "\xB0"), 150, 190),
    (l.font = "600 15px Vazirmatn"),
    (l.fillStyle = "#9fb2c4"),
    l.fillText(tx("انحراف"), 150, 212),
    (e.lock.style.width = Math.round(t.lock * 100) + "%"),
    t.profile)
   ) {
    let h = `پروفایل پرواز: <b style="color:var(--teal)">${t.profile}</b> — کلید <kbd>P</kbd> برای تغییر (عادی \xB7 پرتابی \xB7 تخت)`;
    e.prof._t !== h && ((e.prof.innerHTML = h), (e.prof._t = h));
   } else e.prof.innerHTML = "";
   if (t.eta != null) {
    let h = `زمان پرواز تا هدف (اگر الان شلیک شود): ~ <b>${ct(Math.round(t.eta))}</b> ثانیه`;
    e.eta._t !== h && ((e.eta.innerHTML = h), (e.eta._t = h));
   } else e.eta.innerHTML = "";
   ((e.s1ok.textContent = t.ready ? "✔ آماده" : ""),
    e.s2.classList.toggle("off", !t.ready),
    (e.s2ok.textContent = t.armed ? "✔ ثبت شد" : ""),
    e.fE.classList.toggle("on", t.field === 0),
    e.fN.classList.toggle("on", t.field === 1),
    (e.vE.textContent = (t.E + "-----").slice(0, 5)),
    (e.vN.textContent = (t.N + "-----").slice(0, 5)),
    t.msg !== void 0 && e.msg._m !== t.msg && ((e.msg.innerHTML = t.msg), (e.msg._m = t.msg)));
  }
  showResult(t, e, i, n) {
   let s = this.el.result,
    o = t.win ? `<div class="stars">${[1, 2, 3].map((a) => `<span class="${a <= t.stars ? "on" : ""}">★</span>`).join("")}</div>` : "";
   ((s.innerHTML = `<div class="box panel"><h2 class="${t.win ? "win" : "lose"}">${t.win ? "ماموریت موفق" : "ماموریت ناموفق"}</h2>${o}
      <div class="sm">${t.text}</div><div class="list">${t.rows.map((a) => `<div class="li"><span>${a[0]}</span><b>${a[1]}</b></div>`).join("")}</div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${n ? '<button class="btn big" id="rCheck">تلاش مجدد از سکوی شلیک</button>' : ""}<button class="btn ${n ? "" : "big"}" id="rRetry">شروع دوبارهٔ ماموریت</button><button class="btn" id="rBoard">تابلوی ماموریت‌ها</button></div></div>`),
    s.classList.remove("hidden"),
    (s.querySelector("#rRetry").onclick = e),
    (s.querySelector("#rBoard").onclick = i),
    n && (s.querySelector("#rCheck").onclick = n));
  }
  hideResult() {
   this.el.result.classList.add("hidden");
  }
 };
 function cE() {
  let r = document.createElement("canvas");
  r.width = r.height = 128;
  let t = r.getContext("2d"),
   e = t.createRadialGradient(64, 64, 2, 64, 64, 62);
  (e.addColorStop(0, "rgba(255,255,255,1)"),
   e.addColorStop(0.35, "rgba(255,255,255,0.55)"),
   e.addColorStop(1, "rgba(255,255,255,0)"),
   (t.fillStyle = e),
   t.fillRect(0, 0, 128, 128));
  let i = new vi(r);
  return ((i.colorSpace = ke), i);
 }
 var Yu = class {
  constructor(t) {
   ((this.game = t),
    (this.items = []),
    (this.marks = []),
    (this.k = -1),
    (this.group = new kt()),
    (this.fxGroup = new kt()),
    t.scene.add(this.group),
    t.scene.add(this.fxGroup),
    (this.built = !1));
  }
  add(t, e, i = {}) {
   this.items.push({
    x: t,
    z: e,
    y: i.y !== void 0 ? i.y : oe(t, e),
    h: i.h || 11,
    ax: i.ax === void 0 ? t : i.ax,
    az: i.az === void 0 ? e : i.az,
    r: i.r || 26,
    post: i.post !== !1,
    hy: i.hy,
   });
  }
  mark(t, e, i, n = 16777215) {
   this.marks.push({ x: t, y: e, z: i, col: n });
  }
  build() {
   if (this.built) return;
   this.built = !0;
   let t = this.items.length;
   if (t) {
    let e = new Jt(0.13, 0.2, 1, 6);
    e.translate(0, 0.5, 0);
    let i = new re(1.7, 0.32, 0.9),
     n = new dn(1, 1, 18, 1, !0);
    {
     let g = n.attributes.position,
      y = new Float32Array(g.count * 3);
     for (let v = 0; v < g.count; v++) {
      let M = g.getY(v) + 0.5,
       S = 0.12 + 0.88 * M * M;
      ((y[v * 3] = S), (y[v * 3 + 1] = S), (y[v * 3 + 2] = S));
     }
     n.setAttribute("color", new ce(y, 3));
    }
    let s = new Qt(1, 1).rotateX(-Math.PI / 2);
    ((this.postMat = new ee({ color: 2830131, roughness: 0.7, metalness: 0.5 })),
     (this.headMat = new Zt({ color: new ut(0.3, 0.3, 0.27) })),
     (this.coneMat = new Zt({ color: 16767392, vertexColors: !0, transparent: !0, opacity: 0, blending: _i, depthWrite: !1, side: qe })),
     (this.poolMat = new Zt({
      color: 16766880,
      map: cE(),
      transparent: !0,
      opacity: 0,
      blending: _i,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
     })));
    let o = new Ri(e, this.postMat, t),
     a = new Ri(i, this.headMat, t),
     l = new Ri(n, this.coneMat, t),
     c = new Ri(s, this.poolMat, t),
     h = new Vt(),
     d = new Fe(),
     p = new R(),
     f = new R(),
     u = new R(0, 1, 0),
     x = new R(),
     m = new Fe();
    this.items.forEach((g, y) => {
     let v = g.y + g.h;
     (p.set(1, g.h, 1), f.set(g.x, g.y, g.z), d.identity(), h.compose(f, d, p), o.setMatrixAt(y, h));
     let M = Math.atan2(g.ax - g.x, g.az - g.z);
     (m.setFromAxisAngle(u, M), p.set(1, 1, 1), f.set(g.x, v + 0.2, g.z), h.compose(f, m, p), a.setMatrixAt(y, h));
     let S = g.ax - g.x,
      E = g.az - g.z,
      _ = Math.hypot(S, E) || 1,
      b = Math.min(_, g.h * 0.9);
     ((S = (S / _) * b), (E = (E / _) * b));
     let P = g.x + S,
      C = g.z + E,
      I = oe(P, C) + 0.13;
     (p.set(g.r * 2, 1, g.r * 2), f.set(P, I, C), d.identity(), h.compose(f, d, p), c.setMatrixAt(y, h), x.set(g.x - P, v - I, g.z - C));
     let U = x.length();
     (x.normalize(),
      d.setFromUnitVectors(u, x),
      p.set(g.r * 0.5, U, g.r * 0.5),
      f.set((g.x + P) / 2, (v + I) / 2, (g.z + C) / 2),
      h.compose(f, d, p),
      l.setMatrixAt(y, h));
    });
    for (let g of [o, a, l, c]) ((g.frustumCulled = !1), (g.instanceMatrix.needsUpdate = !0));
    ((c.renderOrder = 2), (l.renderOrder = 3), this.group.add(o, a), this.fxGroup.add(l, c));
   }
   if (this.marks.length) {
    let e = this.marks.length;
    this.markMat = new Zt({ color: new ut(0.25, 0.25, 0.25) });
    let i = new Be(0.42, 6, 4),
     n = new Ri(i, this.markMat, e),
     s = new Vt(),
     o = new ut();
    (this.marks.forEach((a, l) => {
     (s.makeTranslation(a.x, a.y + 0.35, a.z), n.setMatrixAt(l, s), n.setColorAt(l, o.setHex(a.col)));
    }),
     (n.frustumCulled = !1),
     (n.instanceMatrix.needsUpdate = !0),
     n.instanceColor && (n.instanceColor.needsUpdate = !0),
     this.group.add(n));
   }
  }
  update(t) {
   if (
    (this.built || this.build(),
    !(Math.abs(t - this.k) < 0.004) &&
     ((this.k = t),
     (this.fxGroup.visible = t > 0.01),
     this.coneMat &&
      ((this.coneMat.opacity = 0.055 * t),
      (this.poolMat.opacity = 0.42 * t),
      this.headMat.color.setRGB(0.3 + 4.2 * t, 0.3 + 3.5 * t, 0.27 + 2.4 * t)),
     this.markMat))
   ) {
    let e = 0.25 + 3.2 * t;
    this.markMat.color.setRGB(e, e, e);
   }
  }
 };
 var hE = `
attribute vec3 iPos; attribute float iSize; attribute vec4 iCol; attribute float iRot;
varying vec2 vUv; varying vec4 vCol; varying float vDist;
void main(){
  vUv = uv; vCol = iCol;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  float c = cos(iRot), s = sin(iRot);
  vec2 p = position.xy * iSize;
  p = vec2(c*p.x - s*p.y, s*p.x + c*p.y);
  mv.xy += p;
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,
  dE = `
uniform sampler2D map; uniform vec3 fogColor; uniform float fogDensity; uniform vec3 uLight;
varying vec2 vUv; varying vec4 vCol; varying float vDist;
void main(){
  vec4 t = texture2D(map, vUv);
  float a = t.a * vCol.a;
  if (a < 0.004) discard;
  float f = 1.0 - exp(-pow(fogDensity * vDist, 2.0));
  vec3 col = vCol.rgb * uLight;
  #ifdef ADDITIVE
    a *= (1.0 - f);
  #else
    col = mix(col, fogColor, f);
  #endif
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  Yc = class {
   constructor(t, e, i, n, s) {
    ((this.max = i), (this.i = 0));
    let o = new Wr(),
     a = new Qt(1, 1);
    ((o.index = a.index), o.setAttribute("position", a.attributes.position), o.setAttribute("uv", a.attributes.uv));
    let l = (c) => new wn(new Float32Array(i * c), c).setUsage(Nc);
    ((this.aPos = l(3)),
     (this.aSize = l(1)),
     (this.aCol = l(4)),
     (this.aRot = l(1)),
     o.setAttribute("iPos", this.aPos),
     o.setAttribute("iSize", this.aSize),
     o.setAttribute("iCol", this.aCol),
     o.setAttribute("iRot", this.aRot),
     (o.instanceCount = i),
     (this.uLight = new R(1, 1, 1)),
     (this.mat = new ei({
      uniforms: { map: { value: e }, fogColor: { value: eo }, fogDensity: { value: 85e-6 }, uLight: { value: this.uLight } },
      vertexShader: hE,
      fragmentShader: dE,
      transparent: !0,
      depthWrite: !1,
      blending: n ? _i : As,
      defines: n ? { ADDITIVE: "" } : {},
     })),
     (this.mesh = new ht(o, this.mat)),
     (this.mesh.frustumCulled = !1),
     (this.mesh.renderOrder = s),
     t.add(this.mesh),
     (this.vel = new Float32Array(i * 3)),
     (this.age = new Float32Array(i).fill(1e9)),
     (this.life = new Float32Array(i).fill(1)),
     (this.p = new Float32Array(i * 14)),
     (this.live = 0));
   }
   spawn(t, e, i, n, s, o, a, l, c, h, d, p, f, u = 0.5, x = 0, m = 0) {
    let g = this.i;
    this.i = (this.i + 1) % this.max;
    let y = this.p,
     v = g * 14;
    ((this.aPos.array[g * 3] = t),
     (this.aPos.array[g * 3 + 1] = e),
     (this.aPos.array[g * 3 + 2] = i),
     (this.vel[g * 3] = n),
     (this.vel[g * 3 + 1] = s),
     (this.vel[g * 3 + 2] = o),
     (this.age[g] = 0),
     (this.life[g] = a),
     (y[v] = l),
     (y[v + 1] = c),
     (y[v + 2] = h),
     (y[v + 3] = d),
     (y[v + 4] = p[0]),
     (y[v + 5] = p[1]),
     (y[v + 6] = p[2]),
     (y[v + 7] = f[0]),
     (y[v + 8] = f[1]),
     (y[v + 9] = f[2]),
     (y[v + 10] = u),
     (y[v + 11] = x),
     (y[v + 12] = m),
     (this.aRot.array[g] = Math.random() * 6.28));
   }
   update(t) {
    let e = this.max,
     i = this.p,
     n = this.aPos.array,
     s = this.vel,
     o = this.aCol.array,
     a = this.aSize.array,
     l = this.aRot.array,
     c = 0;
    for (let h = 0; h < e; h++) {
     let d = this.age[h],
      p = this.life[h];
     if (d >= p) {
      a[h] !== 0 && ((a[h] = 0), (o[h * 4 + 3] = 0));
      continue;
     }
     c++;
     let f = h * 14,
      u = d + t;
     this.age[h] = u;
     let x = u / p,
      m = Math.exp(-i[f + 10] * t);
     ((s[h * 3] *= m),
      (s[h * 3 + 1] = s[h * 3 + 1] * m - i[f + 11] * t),
      (s[h * 3 + 2] *= m),
      (n[h * 3] += s[h * 3] * t),
      (n[h * 3 + 1] += s[h * 3 + 1] * t),
      (n[h * 3 + 2] += s[h * 3 + 2] * t),
      (a[h] = i[f] + (i[f + 1] - i[f]) * x));
     let g = x < 0.1 ? x / 0.1 : 1;
     ((o[h * 4 + 3] = (i[f + 2] + (i[f + 3] - i[f + 2]) * x) * g),
      (o[h * 4] = i[f + 4] + (i[f + 7] - i[f + 4]) * x),
      (o[h * 4 + 1] = i[f + 5] + (i[f + 8] - i[f + 5]) * x),
      (o[h * 4 + 2] = i[f + 6] + (i[f + 9] - i[f + 6]) * x),
      (l[h] += i[f + 12] * t));
    }
    ((this.live = c),
     (this.aPos.needsUpdate = !0),
     (this.aSize.needsUpdate = !0),
     (this.aCol.needsUpdate = !0),
     (this.aRot.needsUpdate = !0));
   }
  },
  uE = `
uniform float time; varying float vT; varying vec2 vUv;
void main(){
  vUv = uv; vT = uv.y;
  vec3 p = position;
  float r = uv.y;
  float w = 1.0 + sin(3.14159*r)*(.28+.12*sin(time*38.0 - r*21.0)+.048*sin(100.0*time - 49.0*r));
  p.xy *= w;
  p.x += sin(44.0*time-r*32.0)*r*r*.061;
  p.z *= 1.0+.024*sin(time*79.0)*r;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,
  fE = `
uniform float time; uniform vec3 colA; uniform vec3 colB; uniform float alpha; varying float vT; varying vec2 vUv;
void main(){
  float jets = sin(25.13*vUv.x+3.1*sin(vT*7.0-time*31.0))*sin(41.0*vT-time*80.);
  float a = (1.0-smoothstep(.017,1.,vT + .087*jets*vT)) * (.91+.09*sin(time*85.0 - vT*36.));
  vec3 c = mix(colA, colB, smoothstep(.08,.78,vT)) * (.84+.13*jets+.11*sin(27.*vT-time*15.));
  gl_FragColor = vec4(c, a * alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
 function Ea(r = 1) {
  let t = new kt(),
   e = (o, a, l, c, h) => {
    let d = new Jt(o * 0.07, o, a, 32, 22, !0);
    (d.rotateX(-Math.PI / 2), d.translate(0, 0, -a / 2));
    let p = new ei({
      uniforms: { time: { value: 0 }, colA: { value: new ut(...l) }, colB: { value: new ut(...c) }, alpha: { value: h } },
      vertexShader: uE,
      fragmentShader: fE,
      transparent: !0,
      depthWrite: !1,
      blending: _i,
      side: qe,
     }),
     f = new ht(d, p);
    return ((f.frustumCulled = !1), t.add(f), p);
   },
   i = e(0.444 * r, 11.6 * r, [3, 1.2, 0.25], [1.2, 0.25, 0.05], 0.85),
   n = e(0.317 * r, 7.3 * r, [4.5, 3.6, 2.2], [3, 1.4, 0.4], 1),
   s = [i, n];
  return (
   (t.userData.tick = (o, a = 1) => {
    for (let l of s) ((l.uniforms.time.value = o), (l.uniforms.alpha.value = a));
   }),
   (t.userData.setStrength = (o) => {
    (t.scale.set(1, 1, Math.max(0.001, o)), (t.visible = o > 0.01));
   }),
   t
  );
 }
 var Zu = class {
  constructor(t) {
   this.game = t;
   let e = t.scene,
    i = t.q.maxParticles;
   ((this.smoke = new Yc(e, U0(128, 3), Math.round(i * 0.6), !1, 10)),
    (this.fire = new Yc(e, U0(128, 9), Math.round(i * 0.28), !0, 11)),
    (this.spark = new Yc(e, Py(64), Math.round(i * 0.12) + 100, !0, 12)),
    (this.lights = [0, 1].map(() => {
     let n = new Es(16754784, 0, 600, 1.6);
     return (e.add(n), (n.userData.k = 0), n);
    })),
    (this.NDEB = 260),
    (this.debMesh = new Ri(new re(1, 1, 1), new ee({ color: 4933184, roughness: 0.9, metalness: 0.3 }), this.NDEB)),
    this.debMesh.instanceMatrix.setUsage(Nc),
    (this.debMesh.frustumCulled = !1),
    (this.debMesh.castShadow = !0),
    e.add(this.debMesh),
    (this.deb = []));
   for (let n = 0; n < this.NDEB; n++)
    this.deb.push({ on: !1, x: 0, y: -9999, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, wx: 0, wy: 0, wz: 0, s: 0, t: 0, rest: !1 });
   ((this.debI = 0),
    (this.decalTex = Iy(256)),
    (this.decals = []),
    (this.waves = []),
    (this.emitters = []),
    (this.rnd = Si(1234)),
    (this.tmpM = new Vt()),
    (this.tmpQ = new Fe()),
    (this.tmpE = new Ai()),
    (this.tmpP = new R()),
    (this.tmpS = new R()),
    (this.time = 0),
    (this.lightMul = 1));
  }
  r(t = 0, e = 1) {
   return t + this.rnd() * (e - t);
  }
  setLightLevel(t) {
   let e = (1 - t * 0.85) * (this.dayK === void 0 ? 1 : this.dayK);
   (this.smoke.uLight.set(e, e, e * 1.04), this.fire.uLight.set(1, 1, 1));
  }
  addDecal(t, e, i, { y: n = null, color: s = 1709586, opacity: o = 0.92, rot: a = null } = {}) {
   let l = (n ?? oe(t, e)) + 0.09 + this.decals.length * 4e-4,
    c;
   return (
    this.decals.length >= 60
     ? ((c = this.decals.shift()), this.decals.push(c))
     : ((c = new ht(
        new Qt(1, 1),
        new ee({
         map: this.decalTex,
         transparent: !0,
         depthWrite: !1,
         roughness: 1,
         polygonOffset: !0,
         polygonOffsetFactor: -4,
         polygonOffsetUnits: -4,
        }),
       )),
       (c.rotation.x = -Math.PI / 2),
       (c.receiveShadow = !0),
       (c.renderOrder = 3),
       this.game.scene.add(c),
       this.decals.push(c)),
    c.material.color.setHex(s),
    (c.material.opacity = o),
    c.position.set(t, l, e),
    (c.rotation.z = a ?? this.r(0, 6.28)),
    c.scale.set(i * 2, i * 2, 1),
    c
   );
  }
  clearDecals() {
   for (let t of this.decals) this.game.scene.remove(t);
   this.decals.length = 0;
  }
  debris(t, e, i, n, s, o, a = 0.7, l = !1) {
   for (let c = 0; c < n; c++) {
    let h = this.deb[this.debI];
    this.debI = (this.debI + 1) % this.NDEB;
    let d = this.r(0, 6.28),
     p = this.r(0.1, 1.2) * a + 0.2,
     f = s * this.r(0.35, 1);
    ((h.on = !0),
     (h.rest = !1),
     (h.t = 0),
     (h.x = t + this.r(-1, 1)),
     (h.y = e + 0.5),
     (h.z = i + this.r(-1, 1)),
     (h.vx = Math.cos(d) * f * Math.cos(p)),
     (h.vz = Math.sin(d) * f * Math.cos(p)),
     (h.vy = f * Math.sin(p) * 1.2),
     (h.rx = this.r(0, 6)),
     (h.ry = this.r(0, 6)),
     (h.rz = this.r(0, 6)),
     (h.wx = this.r(-8, 8)),
     (h.wy = this.r(-8, 8)),
     (h.wz = this.r(-8, 8)),
     (h.s = o * this.r(0.3, 1.2)),
     (h.trail = l && c % 3 === 0));
   }
  }
  updateDebris(t) {
   let e = this.tmpM,
    i = this.tmpQ,
    n = this.tmpE,
    s = this.tmpP,
    o = this.tmpS;
   for (let a = 0; a < this.NDEB; a++) {
    let l = this.deb[a];
    if (!l.on) {
     (o.set(0, 0, 0), s.set(0, -9999, 0), e.compose(s, i.identity(), o), this.debMesh.setMatrixAt(a, e));
     continue;
    }
    if (((l.t += t), !l.rest)) {
     ((l.vy -= 18 * t),
      (l.x += l.vx * t),
      (l.y += l.vy * t),
      (l.z += l.vz * t),
      (l.rx += l.wx * t),
      (l.ry += l.wy * t),
      (l.rz += l.wz * t),
      l.trail &&
       l.t < 3.2 &&
       this.r() < 7 * t &&
       (this.smoke.spawn(
        l.x,
        l.y,
        l.z,
        this.r(-1, 1),
        this.r(0, 2),
        this.r(-1, 1),
        this.r(2.5, 4.5),
        1.6,
        7,
        0.55,
        0,
        [0.14, 0.13, 0.12],
        [0.4, 0.38, 0.36],
        0.5,
        -0.3,
        this.r(-0.3, 0.3),
       ),
       this.r() < 0.35 && this.fire.spawn(l.x, l.y, l.z, 0, 0, 0, 0.3, 1.8, 3.4, 0.8, 0, [3.4, 1.5, 0.35], [0.8, 0.18, 0.04], 1, 0, 0)));
     let h = ji(l.x, l.z) + l.s * 0.4;
     l.y < h &&
      ((l.y = h), l.vy < -3 ? ((l.vy *= -0.3), (l.vx *= 0.6), (l.vz *= 0.6), (l.wx *= 0.5), (l.wy *= 0.5), (l.wz *= 0.5)) : (l.rest = !0));
    }
    let c = l.t > 25 ? Math.max(0, 1 - (l.t - 25) / 3) : 1;
    (l.t > 28 && (l.on = !1),
     n.set(l.rx, l.ry, l.rz),
     i.setFromEuler(n),
     o.set(l.s, l.s * 0.7, l.s * 0.9).multiplyScalar(c),
     s.set(l.x, l.y, l.z),
     e.compose(s, i, o),
     this.debMesh.setMatrixAt(a, e));
   }
   this.debMesh.instanceMatrix.needsUpdate = !0;
  }
  clearDebris() {
   for (let t of this.deb) t.on = !1;
  }
  flash(t, e, i, n, s, o = 16754784) {
   let a = this.lights[t];
   (a.position.set(e, i, n), a.color.setHex(o), (a.userData.k = s), (a.intensity = s));
  }
  shellMat(t, e) {
   return new ei({
    uniforms: { col: { value: new ut(...t) }, op: { value: e } },
    vertexShader:
     "varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",
    fragmentShader:
     "uniform vec3 col; uniform float op; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 3.0); gl_FragColor = vec4(col * f * op, f * op); }",
    transparent: !0,
    depthWrite: !1,
    blending: _i,
    side: qe,
   });
  }
  shockwave(t, e, i, n, s = 1.2) {
   let o = new ht(
    new Zs(0.93, 1, 64),
    new Zt({ color: 16769720, transparent: !0, opacity: 0.7, blending: _i, depthWrite: !1, side: qe, toneMapped: !1 }),
   );
   ((o.rotation.x = -Math.PI / 2), o.position.set(t, e + 0.4, i), (o.renderOrder = 13));
   let a = new ht(new Be(1, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2), this.shellMat([2.2, 1.5, 0.9], 1));
   (a.position.set(t, e, i),
    (a.renderOrder = 13),
    (o.frustumCulled = !1),
    (a.frustumCulled = !1),
    this.game.scene.add(o, a),
    this.waves.push({ ring: o, dome: a, t: 0, dur: s, maxR: n, shell: !0 }));
  }
  explode(t, e, i, n = {}) {
   this.game.ax && !n.ax && this.game.ax.fx && this.game.ax.fx.explosion(t, e, i, n);
   let s = n.radius || 50,
    o = Dt(s / 50, 0.3, 2.2),
    a = n.fire || [1, 0.62, 0.22],
    l = this.game,
    c = l.q.maxParticles / 3500;
   (this.flash(1, t, e + 8, i, 12e3 * o * o, 16756848), this.shockwave(t, e, i, s * 2.8, 1.4));
   for (let u = 0; u < 7; u++)
    this.fire.spawn(
     t + this.r(-3, 3),
     e + this.r(2, 6),
     i + this.r(-3, 3),
     this.r(-5, 5),
     this.r(3, 12),
     this.r(-5, 5),
     this.r(0.3, 0.6),
     30 * o,
     70 * o,
     1,
     0,
     [9, 7.5, 5],
     [3, 1.2, 0.35],
     2,
     0,
     0,
    );
   let h = Math.min(170, Math.round(75 * o * c));
   for (let u = 0; u < h; u++) {
    let x = this.r(0, 6.28),
     m = this.r(-0.1, 1.55),
     g = this.r(8, 42) * o;
    this.fire.spawn(
     t,
     e + 1.5,
     i,
     Math.cos(x) * Math.cos(m) * g,
     Math.sin(m) * g * 1.15,
     Math.sin(x) * Math.cos(m) * g,
     this.r(0.8, 2),
     12 * o,
     42 * o * this.r(0.8, 1.35),
     1,
     0,
     [a[0] * 4.8, a[1] * 3.6, a[2] * 2.6],
     [a[0] * 0.8, a[1] * 0.16, 0.025],
     1.7,
     -2.2,
     this.r(-1, 1),
    );
   }
   let d = Math.round(90 * o);
   for (let u = 0; u < d; u++) {
    let x = this.r(0, 6.28),
     m = this.r(0.1, 1.45),
     g = this.r(25, 110) * o;
    this.spark.spawn(
     t,
     e + 2,
     i,
     Math.cos(x) * Math.cos(m) * g,
     Math.sin(m) * g,
     Math.sin(x) * Math.cos(m) * g,
     this.r(0.9, 2.4),
     1.5,
     0.2,
     1,
     0,
     [4.5, 2.4, 0.9],
     [2, 0.5, 0.1],
     0.4,
     22,
     0,
    );
   }
   let p = Math.round(52 * o * Math.min(1, c + 0.4));
   for (let u = 0; u < p; u++) {
    let x = (u / p) * 6.28 + this.r(-0.1, 0.1),
     m = this.r(45, 95) * o;
    this.smoke.spawn(
     t,
     e + 1.2,
     i,
     Math.cos(x) * m,
     this.r(1, 6),
     Math.sin(x) * m,
     this.r(4, 8),
     6 * o,
     30 * o,
     0.8,
     0,
     [0.6, 0.48, 0.34],
     [0.36, 0.3, 0.23],
     1.6,
     -0.3,
     this.r(-0.5, 0.5),
    );
   }
   for (let u = 0; u < p * 0.6; u++) {
    let x = this.r(0, 6.28),
     m = this.r(12, 34) * o;
    this.smoke.spawn(
     t,
     e + 1,
     i,
     Math.cos(x) * m,
     this.r(8, 22) * o,
     Math.sin(x) * m,
     this.r(5, 9),
     8 * o,
     36 * o,
     0.7,
     0,
     [0.55, 0.44, 0.32],
     [0.3, 0.26, 0.21],
     1.1,
     1.2,
     this.r(-0.4, 0.4),
    );
   }
   let f = Math.round(55 * o * Math.min(1, c + 0.3));
   for (let u = 0; u < f; u++) {
    let x = this.r(0, 6.28),
     m = this.r(0, 8) * o;
    this.smoke.spawn(
     t + Math.cos(x) * m,
     e + this.r(2, 10),
     i + Math.sin(x) * m,
     Math.cos(x) * this.r(0, 5),
     this.r(14, 36) * o,
     Math.sin(x) * this.r(0, 5),
     this.r(8, 18),
     10 * o,
     48 * o * this.r(0.8, 1.4),
     0.9,
     0,
     [0.1, 0.09, 0.085],
     [0.34, 0.32, 0.3],
     0.55,
     -0.9,
     this.r(-0.3, 0.3),
    );
   }
   (this.emitters.push({ kind: "column", x: t, y: e, z: i, s: o, t: 0, dur: 10 * Math.min(o, 1.5), acc: 0 }),
    o >= 0.55 && this.emitters.push({ kind: "cap", x: t, y: e, z: i, s: o, t: 0, dur: 2.2, acc: 0 }),
    this.debris(t, e, i, Math.round(42 * o), 75 * o, 1.7 * o, 0.7, !0),
    n.noDecal || this.addDecal(t, i, s * 0.75, { y: n.groundY, color: 1446414 }),
    l.onExplosion && l.onExplosion(t, e, i, o));
  }
  miniBlast(t, e, i, n = 0.4) {
   let s = (o, a) => this.r(o, a);
   for (let o = 0; o < 4; o++)
    this.fire.spawn(
     t + s(-1, 1),
     e + s(0.5, 2),
     i + s(-1, 1),
     s(-6, 6) * n * 2,
     s(3, 14),
     s(-6, 6) * n * 2,
     s(0.4, 0.9),
     4,
     15 * n * 2,
     1,
     0,
     [8, 5.5, 2.5],
     [2.4, 0.8, 0.2],
     1.8,
     -1,
     s(-1, 1),
    );
   for (let o = 0; o < 7; o++)
    this.spark.spawn(
     t,
     e + 1,
     i,
     s(-20, 20),
     s(10, 40),
     s(-20, 20),
     s(0.5, 1.1),
     1.2,
     0.2,
     1,
     0,
     [4, 2.2, 0.8],
     [1.5, 0.4, 0.1],
     0.5,
     18,
     0,
    );
   for (let o = 0; o < 8; o++) {
    let a = s(0, 6.28),
     l = s(8, 22);
    this.smoke.spawn(
     t,
     e + 0.8,
     i,
     Math.cos(a) * l,
     s(1, 4),
     Math.sin(a) * l,
     s(2.5, 4.5),
     3,
     12,
     0.7,
     0,
     [0.55, 0.45, 0.33],
     [0.34, 0.29, 0.23],
     1.6,
     -0.2,
     s(-0.4, 0.4),
    );
   }
   for (let o = 0; o < 4; o++)
    this.smoke.spawn(
     t + s(-2, 2),
     e + 1,
     i + s(-2, 2),
     s(-2, 2),
     s(8, 18),
     s(-2, 2),
     s(4, 7),
     4,
     16,
     0.8,
     0,
     [0.12, 0.11, 0.1],
     [0.34, 0.32, 0.3],
     0.6,
     -0.4,
     0.2,
    );
   (this.flash(1, t, e + 4, i, 2600, 16754784), this.game.onExplosion && this.game.onExplosion(t, e, i, n * 0.9));
  }
  burrowEntry(t, e, i) {
   let n = (s, o) => this.r(s, o);
   for (let s = 0; s < 26; s++) {
    let o = n(0, 6.28),
     a = n(6, 26);
    this.smoke.spawn(
     t,
     e + 0.5,
     i,
     Math.cos(o) * a,
     n(3, 18),
     Math.sin(o) * a,
     n(3, 6),
     4,
     22,
     0.85,
     0,
     [0.62, 0.5, 0.36],
     [0.4, 0.34, 0.27],
     1.2,
     -0.3,
     n(-0.5, 0.5),
    );
   }
   for (let s = 0; s < 22; s++)
    this.spark.spawn(t, e + 1, i, n(-18, 18), n(10, 40), n(-18, 18), n(0.5, 1.2), 1.3, 0.2, 1, 0, [4, 2.4, 1], [1.4, 0.4, 0.1], 0.5, 22, 0);
   (this.debris(t, e, i, 18, 40, 1, 0.9),
    this.flash(1, t, e + 3, i, 4200, 16758904),
    this.shockwave(t, e, i, 40, 0.8),
    this.game.onExplosion && this.game.onExplosion(t, e, i, 0.5));
  }
  camouflet(t, e, i, n = 1) {
   let s = (c, h) => this.r(c, h),
    o = this.game,
    a = o.q.maxParticles / 3500;
   (this.flash(1, t, e + 6, i, 9e3 * n, 16751184), this.shockwave(t, e, i, 260 * n, 1.8));
   let l = Math.round(70 * n * Math.min(1.2, a + 0.3));
   for (let c = 0; c < l; c++) {
    let h = s(0, 6.28),
     d = s(0.2, 1.4),
     p = s(14, 55) * n;
    this.smoke.spawn(
     t + s(-6, 6),
     e + 1,
     i + s(-6, 6),
     Math.cos(h) * Math.cos(d) * p * 0.7,
     Math.sin(d) * p * 1.1,
     Math.sin(h) * Math.cos(d) * p * 0.7,
     s(5, 11),
     9 * n,
     46 * n,
     0.9,
     0,
     [0.62, 0.48, 0.34],
     [0.34, 0.29, 0.23],
     0.8,
     -0.8,
     s(-0.4, 0.4),
    );
   }
   for (let c = 0; c < 30; c++) {
    let h = s(0, 6.28),
     d = s(30, 80) * n;
    this.smoke.spawn(
     t,
     e + 1,
     i,
     Math.cos(h) * d,
     s(1, 7),
     Math.sin(h) * d,
     s(4, 8),
     6 * n,
     34 * n,
     0.8,
     0,
     [0.58, 0.46, 0.33],
     [0.36, 0.3, 0.24],
     1.5,
     -0.3,
     s(-0.5, 0.5),
    );
   }
   for (let c = 0; c < Math.round(28 * n); c++) {
    let h = s(0, 6.28),
     d = s(0, 14) * n;
    this.fire.spawn(
     t + Math.cos(h) * d,
     e + 1,
     i + Math.sin(h) * d,
     s(-6, 6),
     s(20, 60) * n,
     s(-6, 6),
     s(0.6, 1.5),
     8 * n,
     26 * n,
     1,
     0,
     [7, 4, 1.6],
     [1.4, 0.3, 0.06],
     1.2,
     -1,
     s(-1, 1),
    );
   }
   for (let c = 0; c < Math.round(70 * n); c++) {
    let h = s(0, 6.28),
     d = s(0.7, 1.5),
     p = s(30, 120) * n;
    this.spark.spawn(
     t,
     e + 2,
     i,
     Math.cos(h) * Math.cos(d) * p,
     Math.sin(d) * p,
     Math.sin(h) * Math.cos(d) * p,
     s(1.2, 2.8),
     1.6,
     0.2,
     1,
     0,
     [4.5, 2.4, 0.9],
     [2, 0.5, 0.1],
     0.4,
     22,
     0,
    );
   }
   (this.debris(t, e, i, Math.round(60 * n), 95 * n, 2.2 * n, 1.1, !0),
    this.emitters.push({ kind: "column", x: t, y: e, z: i, s: n * 0.9, t: 0, dur: 12, acc: 0 }),
    n >= 0.55 && this.emitters.push({ kind: "cap", x: t, y: e, z: i, s: n * 0.8, t: 0, dur: 2.2, acc: 0 }),
    o.onExplosion && o.onExplosion(t, e, i, 1.8 * n));
  }
  burn(t, e, i, n = 1, s = 90, o = !1) {
   if (o) return this.persistFire(t, e, i, n);
   this.emitters.push({ kind: "burn", x: t, y: e, z: i, s: n, t: 0, dur: s, acc: 0 });
  }
  persistFire(t, e, i, n = 1) {
   let s = this.game.q.maxParticles <= 1800 ? 6 : this.game.q.maxParticles <= 3500 ? 10 : 16,
    o = this.emitters.filter((a) => a.kind === "tower");
   if (o.length >= s) {
    let a = o[0];
    this.emitters.splice(this.emitters.indexOf(a), 1);
   }
   this.emitters.push({ kind: "tower", x: t, y: e, z: i, s: n, t: 0, dur: 1e9, acc: 0, born: this.time });
  }
  clearEmitters() {
   this.emitters.length = 0;
  }
  secondary(t, e, i, n = 0.5) {
   this.explode(t, e, i, { radius: 50 * n, fire: [1, 0.5, 0.18] });
  }
  airBurst(t, e, i, n = 1) {
   let s = this.game;
   this.flash(1, t, e, i, 7e3 * n * n, 16767392);
   let o = new ht(
    new Be(1, 20, 14),
    new Zt({ color: 16769200, transparent: !0, opacity: 0.55, blending: _i, depthWrite: !1, toneMapped: !1 }),
   );
   (o.position.set(t, e, i), (o.renderOrder = 13), (o.frustumCulled = !1));
   let a = new ht(
    new Zs(0.9, 1, 40),
    new Zt({ color: 16773328, transparent: !0, opacity: 0.8, blending: _i, depthWrite: !1, side: qe, toneMapped: !1 }),
   );
   (a.position.set(t, e, i),
    a.rotation.set(this.r(0, 3), this.r(0, 3), 0),
    (a.renderOrder = 13),
    (a.frustumCulled = !1),
    s.scene.add(o, a),
    this.waves.push({ ring: o, dome: a, t: 0, dur: 0.9, maxR: 150 * n, air: !0 }));
   let l = Math.min(70, Math.round((46 * n * s.q.maxParticles) / 3500) + 10);
   for (let c = 0; c < l; c++) {
    let h = this.r(0, 6.28),
     d = this.r(-1.5, 1.5),
     p = this.r(10, 55) * n,
     f = Math.cos(d);
    this.fire.spawn(
     t,
     e,
     i,
     Math.cos(h) * f * p,
     Math.sin(d) * p,
     Math.sin(h) * f * p,
     this.r(0.5, 1.2),
     6 * n,
     24 * n * this.r(0.8, 1.3),
     1,
     0,
     [4.2, 3, 1.8],
     [0.9, 0.2, 0.03],
     2.2,
     2,
     this.r(-1, 1),
    );
   }
   for (let c = 0; c < 4; c++)
    this.fire.spawn(
     t,
     e,
     i,
     this.r(-3, 3),
     this.r(-3, 3),
     this.r(-3, 3),
     this.r(0.2, 0.4),
     30 * n,
     52 * n,
     1,
     0,
     [8, 7, 5],
     [3, 1.2, 0.4],
     2,
     0,
     0,
    );
   for (let c = 0; c < Math.round(70 * n); c++) {
    let h = this.r(0, 6.28),
     d = this.r(-1.5, 1.5),
     p = this.r(40, 150) * n,
     f = Math.cos(d);
    this.spark.spawn(
     t,
     e,
     i,
     Math.cos(h) * f * p,
     Math.sin(d) * p,
     Math.sin(h) * f * p,
     this.r(0.8, 1.9),
     1.4,
     0.2,
     1,
     0,
     [4, 2.4, 1],
     [1.5, 0.4, 0.08],
     0.5,
     22,
     0,
    );
   }
   for (let c = 0; c < Math.round(26 * n); c++) {
    let h = this.r(0, 6.28),
     d = this.r(-1.5, 1.5),
     p = this.r(3, 22) * n,
     f = Math.cos(d);
    this.smoke.spawn(
     t,
     e,
     i,
     Math.cos(h) * f * p,
     Math.sin(d) * p,
     Math.sin(h) * f * p,
     this.r(5, 11),
     8 * n,
     34 * n,
     0.7,
     0,
     [0.16, 0.15, 0.14],
     [0.45, 0.43, 0.41],
     0.6,
     0.6,
     this.r(-0.3, 0.3),
    );
   }
   (this.debris(t, e, i, Math.round(16 * n), 38 * n, 0.9 * n, 1), s.onExplosion && s.onExplosion(t, e, i, n * 0.7));
  }
  launchBlast(t,e,i){
   this.addDecal(t,i,5.5,{y:e,color:1709587,opacity:.59})
   this.emitters.push({kind:"launch",x:t,y:e,z:i,s:1,t:0,dur:4.1,acc:0})
  }
  update(t, e, i) {
   ((this.time += t), this.setLightLevel(i || 0));
   for (let n of this.lights) n.userData.k > 1 ? ((n.userData.k *= Math.exp(-t * 3.2)), (n.intensity = n.userData.k)) : (n.intensity = 0);
   for (let n = this.waves.length - 1; n >= 0; n--) {
    let s = this.waves[n];
    s.t += t;
    let o = s.t / s.dur;
    if (o >= 1) {
     (this.game.scene.remove(s.ring, s.dome),
      s.ring.geometry.dispose(),
      s.dome.geometry.dispose(),
      s.ring.material.dispose(),
      s.dome.material.dispose(),
      this.waves.splice(n, 1));
     continue;
    }
    let a = 1 - Math.pow(1 - o, 2.4),
     l = Math.max(0.01, s.maxR * a);
    (s.ring.scale.set(l, l, l),
     s.air ? s.dome.scale.set(l * 1.1, l * 1.1, l * 1.1) : s.dome.scale.set(l * 0.6, l * 0.5, l * 0.6),
     (s.ring.material.opacity = 0.7 * (1 - o) * (1 - o)),
     s.shell ? (s.dome.material.uniforms.op.value = 1.4 * Math.pow(1 - o, 2.2)) : (s.dome.material.opacity = 0.45 * Math.pow(1 - o, 3)));
   }
   for (let n = this.emitters.length - 1; n >= 0; n--) {
    let s = this.emitters[n];
    if (((s.t += t), (s.acc += t), s.t > s.dur)) {
     this.emitters.splice(n, 1);
     continue;
    }
    let o = 1 - s.t / s.dur;
    if (s.kind === "column")
     for (; s.acc > 0.06;) {
      s.acc -= 0.06;
      let a = this.r(0, 6.28),
       l = this.r(0, 7) * s.s;
      (this.smoke.spawn(
       s.x + Math.cos(a) * l,
       s.y + this.r(0, 8),
       s.z + Math.sin(a) * l,
       this.r(-3, 3),
       this.r(12, 26) * s.s * (0.5 + o),
       this.r(-3, 3),
       this.r(7, 14),
       9 * s.s,
       40 * s.s,
       0.85 * (0.4 + o),
       0,
       [0.09, 0.085, 0.08],
       [0.32, 0.31, 0.3],
       0.5,
       -1,
       this.r(-0.3, 0.3),
      ),
       this.r() < 0.5 &&
        this.fire.spawn(
         s.x + Math.cos(a) * l * 0.5,
         s.y + this.r(0, 5),
         s.z + Math.sin(a) * l * 0.5,
         this.r(-2, 2),
         this.r(6, 14),
         this.r(-2, 2),
         this.r(0.6, 1.2),
         7 * s.s,
         14 * s.s,
         0.8 * o,
         0,
         [3.5, 1.6, 0.4],
         [1, 0.2, 0.04],
         1,
         -1,
         0,
        ));
     }
    else if (s.kind === "cap") {
     if (s.t > 0.25)
      for (; s.acc > 0.03;) {
       s.acc -= 0.03;
       let a = s.t,
        l = this.r(0, 6.28),
        c = (5 + 9 * a) * s.s,
        h = s.y + (12 + 36 * a) * s.s,
        d = this.r(11, 20) * s.s;
       (this.smoke.spawn(
        s.x + Math.cos(l) * c,
        h + this.r(-3, 3) * s.s,
        s.z + Math.sin(l) * c,
        Math.cos(l) * d,
        this.r(12, 24) * s.s * (1 - a / 2.4),
        Math.sin(l) * d,
        this.r(5, 9),
        12 * s.s,
        36 * s.s * this.r(0.8, 1.3),
        0.85,
        0,
        [0.62, 0.38, 0.2],
        [0.2, 0.19, 0.18],
        0.95,
        7 * s.s,
        this.r(-0.4, 0.4),
       ),
        this.r() < 0.4 &&
         this.fire.spawn(
          s.x + Math.cos(l) * c * 0.6,
          h,
          s.z + Math.sin(l) * c * 0.6,
          Math.cos(l) * d * 0.5,
          this.r(5, 12),
          Math.sin(l) * d * 0.5,
          this.r(0.5, 1.1),
          10 * s.s,
          24 * s.s,
          0.8,
          0,
          [3, 1.4, 0.4],
          [0.8, 0.16, 0.03],
          1.2,
          0,
          0,
         ));
      }
    } else if (s.kind === "burn")
     for (; s.acc > 0.16;) {
      s.acc -= 0.16;
      let a = this.r(0, 6.28),
       l = this.r(0, 4) * s.s;
      (this.smoke.spawn(
       s.x + Math.cos(a) * l,
       s.y + 1,
       s.z + Math.sin(a) * l,
       this.r(-1.5, 2.5),
       this.r(5, 11),
       this.r(-1.5, 2.5),
       this.r(7, 13),
       4 * s.s,
       20 * s.s,
       0.55 * (0.3 + o),
       0,
       [0.07, 0.065, 0.06],
       [0.24, 0.23, 0.22],
       0.4,
       -0.5,
       this.r(-0.2, 0.2),
      ),
       this.r() < 0.55 &&
        this.fire.spawn(
         s.x + Math.cos(a) * l * 0.6,
         s.y + this.r(0.3, 2),
         s.z + Math.sin(a) * l * 0.6,
         this.r(-0.5, 0.5),
         this.r(2, 5),
         this.r(-0.5, 0.5),
         this.r(0.5, 1.1),
         2.8 * s.s,
         6 * s.s,
         0.75 * (0.4 + o),
         0,
         [3.2, 1.3, 0.3],
         [0.9, 0.18, 0.03],
         1.2,
         -1.5,
         0,
        ));
     }
    else if (s.kind === "tower") {
     let a = this.time - s.born,
      l = Math.max(0.35, 1 - a / 420),
      c = 0.26 / (0.6 + (0.4 * this.game.q.maxParticles) / 3500);
     for (; s.acc > c;) {
      s.acc -= c;
      let h = this.r(0, 6.28),
       d = this.r(0, 4) * s.s;
      (this.smoke.spawn(
       s.x + Math.cos(h) * d,
       s.y + 1.5,
       s.z + Math.sin(h) * d,
       3.2 + this.r(-1, 1.5),
       this.r(9, 17) * (0.7 + 0.3 * l),
       1.2 + this.r(-1, 1),
       this.r(12, 20),
       5 * s.s,
       46 * s.s * (0.7 + 0.3 * l),
       0.62 * l,
       0,
       [0.055, 0.05, 0.047],
       [0.2, 0.19, 0.185],
       0.35,
       -0.2,
       this.r(-0.15, 0.15),
      ),
       this.r() < 0.6 &&
        this.fire.spawn(
         s.x + Math.cos(h) * d * 0.6,
         s.y + this.r(0.3, 2.2),
         s.z + Math.sin(h) * d * 0.6,
         this.r(-0.5, 0.5),
         this.r(2, 5),
         this.r(-0.5, 0.5),
         this.r(0.5, 1.1),
         2.8 * s.s,
         6.5 * s.s,
         0.75 * (0.5 + 0.5 * l),
         0,
         [3.2, 1.3, 0.3],
         [0.9, 0.18, 0.03],
         1.2,
         -1.5,
         0,
        ));
     }
    } else if (s.kind === "launch") exhaust(this,s)
   }
   (this.updateDebris(t), this.smoke.update(t), this.fire.update(t), this.spark.update(t));
  }
  reset() {
   (this.clearDecals(), this.clearDebris(), this.clearEmitters());
   for (let t of this.waves) this.game.scene.remove(t.ring, t.dome);
   this.waves.length = 0;
   for (let t of [this.smoke, this.fire, this.spark]) t.age.fill(1e9);
   for (let t of this.lights) ((t.intensity = 0), (t.userData.k = 0));
  }
 };
 var Ku = R,
  Ve = {
   detect: 4300,
   react: 2.2,
   minR: 1e3,
   maxR: 5800,
   vInt: 830,
   kill: 46,
   pk: 0.9,
   cool: 3,
   perTarget: 3,
   ammoPerRack: 2,
   channels: 3,
  },
  pE = [
   {
    id: "sam",
    name: "پدافند \xABسپر\xBB",
    radar: "sam_fcr",
    launchers: ["sam_l1", "sam_l2", "sam_l3", "sam_l4"],
   },
   {
    id: "fort",
    name: "پدافند منطقهٔ \xABقلعه\xBB",
    radar: "fort_radar",
    launchers: ["fort_sam"],
   },
   {
    id: "silo",
    name: "پدافند پایگاه \xABآذرخش\xBB",
    radar: "silo_radar",
    launchers: ["silo_sam_a", "silo_sam_b"],
   },
  ],
  wa = null;
 function mE() {
  let r = new kt();
  if (!wa) {
   let i = (o, a) => new Jt(o, o, a, 12).rotateX(Math.PI / 2),
    n = new dn(0.17, 0.9, 12).rotateX(Math.PI / 2),
    s = new re(0.02, 0.5, 0.55);
   wa = { body: i(0.17, 3.6), nose: n, fin: s, band: i(0.18, 0.2) };
  }
  let t = (i, n, s, o, a, l = 0) => {
   let c = new ht(i, n);
   return (c.position.set(s, o, a), (c.rotation.z = l), (c.castShadow = !1), r.add(c), c);
  };
  (t(wa.body, w.missileBody, 0, 0, 1.8), t(wa.nose, w.missileBody, 0, 0, 4.05), t(wa.band, w.missileDark, 0, 0, 3.3));
  for (let i = 0; i < 4; i++) {
   let n = t(wa.fin, w.missileDark, 0, 0, 0.35);
   ((n.rotation.z = (i * Math.PI) / 2), n.translateY(0.3));
  }
  let e = Ea(0.42);
  return (e.position.set(0, 0, 0), r.add(e), (r.userData.plume = e), r);
 }
 var O0 = class {
   constructor(t, e, i, n, s, o) {
    ((this.def = t),
     (this.site = e),
     (this.flight = n),
     (this.obj = mE()),
     (this.pos = s.clone()),
     (this.dir = new Ku(Math.sin(o) * 0.35, 0.94, Math.cos(o) * 0.35).normalize()),
     (this.t = 0),
     (this.dead = !1),
     (this.spent = !1),
     (this.lostT = 0),
     (this.trail = 0),
     (this.rack = i),
     (this.prev = this.pos.clone()),
     t.game.scene.add(this.obj),
     this.obj.position.copy(this.pos),
     this.orient(),
     this.obj.userData.plume.userData.setStrength(0.2));
   }
   orient() {
    this.obj.quaternion.setFromUnitVectors(new Ku(0, 0, 1), this.dir);
   }
   remove() {
    (this.def.game.scene.remove(this.obj), (this.dead = !0));
   }
  },
  ju = class {
   constructor(t, e) {
    ((this.game = t), (this.ints = []), (this.sites = []), (this.rnd = Si(4242)), (this.alert = 0), (this.perTarget = Ve.perTarget));
    for (let i of pE) {
     let n = e.byId.get(i.radar),
      s = i.launchers.map((a) => e.byId.get(a)).filter(Boolean);
     if (!n || !s.length) continue;
     let o = { ...i, radar: n, ls: s, tracks: new Map(), blindSaid: !1, active: 0, channels: Ve.channels, react: Ve.react, bonus: 0 };
     for (let a of s) a.sam = { ammo: a.racks.length * Ve.ammoPerRack, cd: 0, next: 0 };
     this.sites.push(o);
    }
   }
   reset() {
    for (let t of this.ints) t.remove();
    this.ints.length = 0;
    for (let t of this.sites) {
     (t.tracks.clear(), (t.blindSaid = !1), (t.active = 0));
     for (let e of t.ls) {
      ((e.sam.ammo = this.baseAmmo(e)), (e.sam.cd = 0), (e.sam.next = 0));
      for (let i of e.racks) ((i.raised = 0), (i.recoil = 0), (i.pitch.rotation.x = -0.05), (i.yaw.rotation.y = 0));
     }
     t.radar.antenna && (t.radar.antenna.userData.aim = null);
    }
   }
   baseAmmo(t) {
    return t.racks.length * Ve.ammoPerRack + ((this.alert || 0) >= 3 ? 1 : 0);
   }
   setAlert(t) {
    ((t = Math.max(0, Math.min(4, t | 0))), (this.alert = t), (this.perTarget = Ve.perTarget));
    for (let e of this.sites) {
     ((e.channels = Ve.channels + (t >= 4 ? 1 : 0)), (e.react = Math.max(1.4, Ve.react - 0.2 * t)), (e.detectK = 1 + 0.04 * t));
     for (let i of e.ls) i.sam.ammo = this.baseAmmo(i);
    }
   }
   siteAlive(t) {
    return !t.radar.destroyed;
   }
   siteOf(t) {
    return this.sites.find((e) => e.radar.id === t || e.ls.some((i) => i.id === t));
   }
   covering(t, e) {
    return this.disabled
     ? []
     : this.sites.filter(
        (i) =>
         this.siteAlive(i) && i.ls.some((n) => !n.destroyed && n.sam.ammo > 0) && Math.hypot(t - i.radar.x, e - i.radar.z) < Ve.maxR + 500,
       );
   }
   update(t, e) {
    let i = this.game,
     n = i.fx;
    for (let a of e) a.threat = null;
    for (let a of this.sites) {
     if (this.disabled) {
      (a.tracks.clear(), (a.active = 0), a.radar.antenna && (a.radar.antenna.userData.aim = null));
      continue;
     }
     if (!this.siteAlive(a)) {
      (!a.blindSaid && a.radar.destroyed && a.tracks.size + this.ints.filter((h) => h.site === a && !h.dead).length > 0
       ? ((a.blindSaid = !0), i.onDefenseBlind && i.onDefenseBlind(a, !0))
       : !a.blindSaid && a.radar.destroyed && ((a.blindSaid = !0), i.onDefenseBlind && i.onDefenseBlind(a, !1)),
       a.tracks.clear(),
       a.radar.antenna && (a.radar.antenna.userData.aim = null),
       (a.active = 0));
      continue;
     }
     let c = null;
     for (let h of e) {
      if (h.done || h.phase === "ignite" || h.phase === "cluster") {
       a.tracks.delete(h);
       continue;
      }
      let d = a.radar,
       p = d.x,
       f = d.y + 8,
       u = d.z,
       x = Math.hypot(h.pos.x - p, h.pos.y - f, h.pos.z - u),
       m = Ve.detect * (h.wh.stealth || 1) * (a.detectK || 1),
       g = a.tracks.get(h);
      if ((!g && x < m && h.alt > 20 && ((g = { t: 0, n: 0, said: !1 }), a.tracks.set(h, g), i.onTrack && i.onTrack(a, h)), !!g)) {
       ((g.t += t), (c = h), a.radar.antenna && (a.radar.antenna.userData.aim = { x: h.pos.x, z: h.pos.z }));
       for (let y of a.ls) for (let v of y.racks) v.aimAz = Math.atan2(h.pos.x - y.x, h.pos.z - y.z);
       (g.t >= a.react && this.engage(a, h, g, t),
        (h.threat = { site: a, interceptors: this.ints.filter((y) => !y.dead && y.flight === h).length, tracked: !0 }));
      }
     }
     (!c && a.radar.antenna && (a.radar.antenna.userData.aim = null), (a.active = c ? 1 : 0));
     for (let h of a.ls) h.sam.cd = Math.max(0, h.sam.cd - t);
    }
    for (let a of this.sites) {
     let l = a.active && this.siteAlive(a);
     for (let c of a.ls)
      if (!c.destroyed)
       for (let h of c.racks) {
        l && (h.raised = Math.min(1, h.raised + 0.7 * t));
        let d = h.raised * h.raised * (3 - 2 * h.raised);
        if (
         ((h.recoil = Math.max(0, h.recoil - t * 2.2)), (h.pitch.rotation.x = -(0.05 + d * 1.12) + h.recoil * 0.05), h.aimAz !== void 0)
        ) {
         let p = c.group,
          u = h.aimAz - p.rotation.y - h.yaw.rotation.y;
         ((u = Math.atan2(Math.sin(u), Math.cos(u))), (h.yaw.rotation.y += Dt(u, -1.4 * t, 1.4 * t)));
        }
       }
    }
    let s = Math.max(1, Math.ceil(t / 0.02)),
     o = t / s;
    for (let a = 0; a < s; a++) for (let l of this.ints) l.dead || this.stepInt(l, o);
    for (let a = this.ints.length - 1; a >= 0; a--) this.ints[a].dead && this.ints.splice(a, 1);
   }
   guidedBy(t) {
    return this.ints.filter((e) => !e.dead && e.site === t && !e.spent).length;
   }
   engage(t, e, i, n) {
    let s = this.game,
     o = this.ints.filter((c) => !c.dead && c.flight === e).length,
     a = e.kind === "drone" ? 1 : this.perTarget;
    if (o >= a || this.guidedBy(t) >= t.channels) return;
    let l = 0;
    for (let c of t.ls) {
     if (c.destroyed || c.sam.ammo <= 0 || c.sam.cd > 0) continue;
     let h = c.racks[c.sam.next % c.racks.length];
     h.tip.getWorldPosition(this._tp || (this._tp = new Ku()));
     let d = this._tp,
      p = Math.hypot(e.pos.x - d.x, e.pos.y - d.y, e.pos.z - d.z);
     if (p < Ve.minR || p > Ve.maxR || h.raised < 0.85) continue;
     let f = Math.atan2(e.pos.x - d.x, e.pos.z - d.z),
      u = f - c.group.rotation.y - h.yaw.rotation.y;
     if (((u = Math.atan2(Math.sin(u), Math.cos(u))), Math.abs(u) > 0.5)) continue;
     (c.sam.ammo--, (c.sam.cd = Ve.cool), c.sam.next++, i.n++, (h.recoil = 1));
     let x = new O0(this, t, h, e, d, f);
     this.ints.push(x);
     let m = s.fx;
     for (let g = 0; g < 16; g++)
      m.smoke.spawn(
       d.x + (Math.random() - 0.5) * 2,
       d.y,
       d.z + (Math.random() - 0.5) * 2,
       (Math.random() - 0.5) * 16,
       Math.random() * 5,
       (Math.random() - 0.5) * 16,
       3 + Math.random() * 3,
       3,
       14,
       0.8,
       0,
       [0.9, 0.88, 0.82],
       [0.6, 0.58, 0.55],
       0.9,
       -0.2,
       0.3,
      );
     for (let g = 0; g < 6; g++)
      m.fire.spawn(
       d.x,
       d.y,
       d.z,
       (Math.random() - 0.5) * 9,
       Math.random() * 4,
       (Math.random() - 0.5) * 9,
       0.4,
       3,
       9,
       0.9,
       0,
       [4, 2.4, 0.9],
       [1, 0.25, 0.05],
       1.4,
       0,
       0,
      );
     if ((s.onInterceptorLaunch && s.onInterceptorLaunch(t, e, d), o + ++l >= a || this.guidedBy(t) >= t.channels)) break;
    }
   }
   stepInt(t, e) {
    let i = this.game,
     n = i.fx,
     s = t.flight;
    ((t.t += e), t.prev.copy(t.pos));
    let o = Math.min(Ve.vInt, 70 + 700 * t.t),
     a = !s.done && s.phase !== "cluster";
    if (this.siteAlive(t.site) && a && !t.spent) {
     let c = t.pos.distanceTo(s.pos),
      h = Dt(c / Math.max(300, o + s.v * 0.4), 0, 7),
      p = new Ku()
       .copy(s.pos)
       .addScaledVector(s.dir, s.v * h)
       .sub(t.pos)
       .normalize(),
      f = (t.t < 0.55 ? 0.9 : 2.6) * e,
      u = t.dir.angleTo(p);
     (u > 1e-4 && t.dir.lerp(p, Math.min(1, f / u)).normalize(), (t.lostT = 0));
    } else {
     if (
      ((t.lostT += e),
      (t.dir.y -= 0.12 * e),
      t.dir.normalize(),
      !t.reported && !t.spent && !this.siteAlive(t.site) && ((t.reported = !0), i.onInterceptorLost && i.onInterceptorLost(t.site)),
      t.lostT > 1.4 && !t.spent)
     ) {
      this.destroyInt(t, 0.4);
      return;
     }
     if (t.spent && t.lostT > 1.6) {
      this.destroyInt(t, 0.35);
      return;
     }
    }
    for (
     t.pos.addScaledVector(t.dir, o * e),
      t.obj.position.copy(t.pos),
      t.orient(),
      t.obj.userData.plume.userData.setStrength(Dt(t.t / 0.3, 0.2, 1)),
      t.obj.userData.plume.userData.tick(t.t),
      t.trail += o * e;
     t.trail > 7;
    )
     ((t.trail -= 7),
      n.smoke.spawn(
       t.pos.x - t.dir.x * t.trail,
       t.pos.y - t.dir.y * t.trail,
       t.pos.z - t.dir.z * t.trail,
       (Math.random() - 0.5) * 2,
       (Math.random() - 0.5) * 2,
       (Math.random() - 0.5) * 2,
       5 + Math.random() * 3,
       1.4,
       6.5,
       0.55,
       0,
       [0.95, 0.94, 0.9],
       [0.7, 0.69, 0.67],
       0.4,
       -0.05,
       0.2,
      ));
    if (t.pos.y < oe(t.pos.x, t.pos.z) + 1) {
     this.destroyInt(t, 0.3);
     return;
    }
    if (t.t > 16) {
     this.destroyInt(t, 0.3);
     return;
    }
    if (a && !t.spent) {
     let c = s.prev,
      h = s.pos,
      d = t.prev.x - c.x,
      p = t.prev.y - c.y,
      f = t.prev.z - c.z,
      u = t.pos.x - h.x,
      x = t.pos.y - h.y,
      m = t.pos.z - h.z,
      g = u - d,
      y = x - p,
      v = m - f,
      M = g * g + y * y + v * v,
      S = M > 1e-6 ? Dt(-(d * g + p * y + f * v) / M, 0, 1) : 0,
      E = d + g * S,
      _ = p + y * S,
      b = f + v * S;
     if (Math.hypot(E, _, b) < Ve.kill)
      if (this.rnd() < Ve.pk) {
       let P = t.pos.x - E * 0.5,
        C = t.pos.y - _ * 0.5,
        I = t.pos.z - b * 0.5;
       (this.destroyInt(t, 0, !0), s.intercepted(P, C, I), i.onIntercepted && i.onIntercepted(s, t.site));
      } else ((t.spent = !0), (t.lostT = 0), i.onInterceptorMissed && i.onInterceptorMissed(t.site));
    }
   }
   destroyInt(t, e = 0.35, i = !1) {
    if (t.dead) return;
    let n = t.pos;
    (t.remove(), !i && e > 0 && this.game.fx.airBurst(n.x, n.y, n.z, e));
   }
   dispose() {
    for (let t of this.ints) t.remove();
    this.ints.length = 0;
   }
  };
 var $e = { x0: -12500, x1: 25500, z0: -33500, z1: 2500 },
  Ta = 100,
  Fy = "Vazirmatn, Tahoma, sans-serif",
  Ju = class {
   constructor(t, e) {
    ((this.game = t),
     (this.root = e),
     (this.cv = e.querySelector("canvas")),
     (this.ctx = this.cv.getContext("2d")),
     (this.cur = e.querySelector("#bmCur")),
     (this.open_ = !1),
     (this.tex = null),
     (this.pin = null),
     (this.t = 0),
     (this.view = { cx: ($e.x0 + $e.x1) / 2, cz: ($e.z0 + $e.z1) / 2, s: 0.02 }),
     (this.mouse = { x: 0, y: 0, in: !1 }),
     (this.drag = null));
    let i = this.cv;
    (i.addEventListener(
     "wheel",
     (n) => {
      (n.preventDefault(), this.zoomAt(n.offsetX, n.offsetY, n.deltaY < 0 ? 1.18 : 1 / 1.18));
     },
     { passive: !1 },
    ),
     i.addEventListener("mousedown", (n) => {
      n.button === 0
       ? (this.drag = { x: n.clientX, y: n.clientY, cx: this.view.cx, cz: this.view.cz, moved: 0 })
       : n.button === 2 && (this.pin = null);
     }),
     window.addEventListener("mouseup", (n) => {
      if (this.drag && n.button === 0) {
       if (this.drag.moved < 5 && this.open_) {
        let s = i.getBoundingClientRect(),
         o = n.clientX - s.left,
         a = n.clientY - s.top,
         l = this.nearestTarget(o, a, 15);
        l ? this.select(l, !1) : ((this.pin = this.toWorld(o, a)), this.select(null));
       }
       this.drag = null;
      }
     }),
     window.addEventListener(
      "keydown",
      (n) => {
       if (!this.open_) return;
       let s = n.key,
        o = (0.18 / this.view.s) * Math.min(this.W, this.H),
        a = !0;
       (s === "+" || s === "=" || s === "Add"
        ? this.zoomBy(1.35)
        : s === "-" || s === "_" || s === "Subtract"
          ? this.zoomBy(1 / 1.35)
          : s === "0"
            ? this.fit()
            : s === "ArrowLeft"
              ? (this.view.cx -= o)
              : s === "ArrowRight"
                ? (this.view.cx += o)
                : s === "ArrowUp"
                  ? (this.view.cz -= o)
                  : s === "ArrowDown"
                    ? (this.view.cz += o)
                    : (a = !1),
        a && (n.preventDefault(), n.stopPropagation()));
      },
      !0,
     ),
     this.buildUI(),
     i.addEventListener("mousemove", (n) => {
      if (((this.mouse.x = n.offsetX), (this.mouse.y = n.offsetY), (this.mouse.in = !0), this.drag)) {
       let s = n.clientX - this.drag.x,
        o = n.clientY - this.drag.y;
       ((this.drag.moved = Math.max(this.drag.moved, Math.hypot(s, o))),
        (this.view.cx = this.drag.cx - s / this.view.s),
        (this.view.cz = this.drag.cz - o / this.view.s));
      }
     }),
     i.addEventListener("mouseleave", () => {
      this.mouse.in = !1;
     }),
     i.addEventListener("contextmenu", (n) => n.preventDefault()),
     i.addEventListener("dblclick", () => this.fit()));
   }
   get isOpen() {
    return this.open_;
   }
   fit() {
    let t = this.W || innerWidth,
     e = this.H || innerHeight;
    ((this.view.s = Math.min(t / ($e.x1 - $e.x0), e / ($e.z1 - $e.z0)) * 0.97),
     (this.minS = this.view.s * 0.9),
     (this.view.cx = ($e.x0 + $e.x1) / 2),
     (this.view.cz = ($e.z0 + $e.z1) / 2));
   }
   zoomBy(t) {
    this.zoomAt(this.W / 2, this.H / 2, t);
   }
   focusRect(t, e, i, n) {
    let s = Math.max(60, i - t),
     o = Math.max(60, n - e);
    ((this.view.s = Math.max(this.minS || 0.01, Math.min(4, Math.min(this.W / (s * 1.18), this.H / (o * 1.18))))),
     (this.view.cx = (t + i) / 2),
     (this.view.cz = (e + n) / 2));
   }
   toWorld(t, e) {
    return { x: (t - this.W / 2) / this.view.s + this.view.cx, z: (e - this.H / 2) / this.view.s + this.view.cz };
   }
   toScreen(t, e) {
    return [(t - this.view.cx) * this.view.s + this.W / 2, (e - this.view.cz) * this.view.s + this.H / 2];
   }
   zoomAt(t, e, i) {
    let n = this.toWorld(t, e);
    ((this.view.s = Math.max(this.minS || 0.01, Math.min(4, this.view.s * i))),
     (this.view.cx = n.x - (t - this.W / 2) / this.view.s),
     (this.view.cz = n.z - (e - this.H / 2) / this.view.s));
   }
   buildUI() {
    let t = this.root,
     e = (n, s, o) => {
      let a = document.createElement("div");
      return (o && (a.id = o), (a.className = s), (a.innerHTML = n), t.appendChild(a), a);
     },
     i = (n) => {
      let s = /«(.*?)»/.exec(n);
      return s ? s[1] : n;
     };
    ((this.elTools = e(
     `<button class="zb" data-z="in" title="زوم + (+)">＋</button><button class="zb" data-z="out" title="زوم − (−)">－</button><button data-z="fit">کل نقشه</button><button data-b="base">پایگاه</button><button data-b="road">مسیر دره</button>${Object.keys(
      gi,
     )
      .map((n) => `<button data-c="${n}">${i(gi[n].name)}</button>`)
      .join("")}`,
     "panel",
     "bmTools",
    )),
     (this.elList = e(
      '<h4>اهداف و مختصات دقیق<label><input type="checkbox" id="bmObj"> فقط اهداف ماموریت</label></h4><div class="rows"></div>',
      "panel",
      "bmList",
     )),
     (this.elSel = e("", "panel hidden", "bmSel")),
     (this.elRows = this.elList.querySelector(".rows")),
     (this.elObj = this.elList.querySelector("#bmObj")),
     this.elTools.addEventListener("click", (n) => {
      let s = n.target.closest("button");
      if (s) {
       if (s.dataset.z === "in") this.zoomBy(1.4);
       else if (s.dataset.z === "out") this.zoomBy(1 / 1.4);
       else if (s.dataset.z === "fit") this.fit();
       else if (s.dataset.b) this.localMap(s.dataset.b==="road");
       else if (s.dataset.c) {
        let o = gi[s.dataset.c];
        this.focusRect(o.x - o.hx, o.z - o.hz, o.x + o.hx, o.z + o.hz);
       }
      }
     }),
     this.elObj.addEventListener("change", () => {
      this.listSig = "";
     }),
     this.elRows.addEventListener("click", (n) => {
      let s = n.target.closest(".row");
      if (!s) return;
      let o = this.game.targets.byId.get(s.dataset.id);
      o && this.select(o, !0);
     }),
     this.elSel.addEventListener("click", (n) => {
      let s = n.target.closest("button");
      if (!s) return;
      let o = this.sel;
      if (s.dataset.x) {
       this.select(null);
       return;
      }
      if (!o) return;
      let a = Math.round(mi + o.x),
       l = Math.round(mi - o.z);
      if (s.dataset.cp) {
       try {
        navigator.clipboard.writeText(`E ${a} N ${l}`);
       } catch {}
       this.game.ui.toast(
        `مختصات \xAB${o.name}\xBB کپی شد: E ${ct(a)} \xB7 N ${ct(l)}`,
        "good",
        2200,
       );
      } else s.dataset.sl !== void 0 && this.game.sendCoords(this.game.slots[+s.dataset.sl], a, l);
     }));
   }
   tcoord(t) {
    return { E: Math.round(mi + t.x), N: Math.round(mi - t.z) };
   }
   nearestTarget(t, e, i) {
    let n = null,
     s = i;
    for (let o of this.game.targets.list) {
     let [a, l] = this.toScreen(o.x, o.z),
      c = Math.hypot(a - t, l - e);
     c < s && ((s = c), (n = o));
    }
    return n;
   }
   select(t, e) {
    ((this.sel = t || null),
     t && ((this.pin = null), e && ((this.view.s = Math.max(this.view.s, 0.7)), (this.view.cx = t.x), (this.view.cz = t.z))),
     this.renderSel(),
     (this.listSig = ""));
   }
   renderSel() {
    let t = this.sel,
     e = this.elSel;
    if (!t) {
     e.classList.add("hidden");
     return;
    }
    let i = this.game,
     { E: n, N: s } = this.tcoord(t),
     o = i.driving ? i.driving.pos : i.player.pos,
     a = Math.hypot(t.x - o.x, t.z - o.z),
     l = {
      he: "ترکشی",
      arm: "ضدرادار",
      pen: "نفوذی",
      tb: "ترموباریک",
      bb: "سنگرشکن",
      cl: "بارانی",
      drone: "پهپاد",
     },
     c = i.sandbox
      ? i.slots
         .map((h, d) =>
          h.fired
           ? ""
           : `<button data-sl="${d}" class="${h.ready ? "" : "off"}" title="${h.ready ? "" : "ابتدا لانچر را مستقر و عمودی کن"}">← لانچر ${ct(d + 1)} (${l[h.def.type] || h.def.type})</button>`,
         )
         .join("")
      : "";
    ((e.innerHTML = `<button class="x" data-x="1">✕</button><div class="nm">${t.name}${t.destroyed ? " — منهدم شد" : ""}</div><div class="st">فاصله تا تو ${ct((a / 1e3).toFixed(2))} کیلومتر \xB7 <span dir="ltr">${t.id}</span></div><div class="co">E ${n} \xB7 N ${s}</div><div class="btns"><button data-cp="1">\u{1F4CB} کپی مختصات</button>${c}</div>`),
     e.classList.remove("hidden"));
   }
   refreshList() {
    let t = this.game,
     e = new Set(t.mission ? t.mission.objectives : []),
     i = this.elObj.checked && e.size > 0,
     n = [...t.targets.list.map((c) => (c.destroyed ? 1 : 0)), i ? 1 : 0, t.mission ? t.mission.id : 0, this.sel ? this.sel.id : ""].join(
      "",
     );
    if (n === this.listSig) return;
    ((this.listSig = n), (this.elObj.parentElement.style.display = e.size ? "" : "none"));
    let s = new Map(),
     o = Object.keys(gi);
    for (let c of t.targets.list) {
     if (i && !e.has(c.id)) continue;
     let h = o.find((p) => {
       let f = gi[p];
       return Math.abs(c.x - f.x) <= f.hx + 60 && Math.abs(c.z - f.z) <= f.hz + 60;
      }),
      d = h ? gi[h].name : "سایر";
     (s.has(d) || s.set(d, []), s.get(d).push(c));
    }
    let a = "";
    for (let [c, h] of s) {
     (h.sort((d, p) => (e.has(p.id) ? 1 : 0) - (e.has(d.id) ? 1 : 0) || (d.size < p.size ? 1 : -1)), (a += `<div class="grp">${c}</div>`));
     for (let d of h) {
      let { E: p, N: f } = this.tcoord(d);
      a += `<div class="row${e.has(d.id) ? " obj" : ""}${d.destroyed ? " dead" : ""}${this.sel === d ? " sel" : ""}" data-id="${d.id}"><span class="n">${e.has(d.id) ? "★ " : ""}${d.name}</span><span class="c">E ${p} \xB7 N ${f}</span></div>`;
     }
    }
    let l = this.elRows.scrollTop;
    ((this.elRows.innerHTML = a), (this.elRows.scrollTop = l));
   }
   resize() {
    let t = Math.min(window.devicePixelRatio || 1, 1.5);
    ((this.W = innerWidth),
     (this.H = innerHeight),
     (this.cv.width = Math.round(this.W * t)),
     (this.cv.height = Math.round(this.H * t)),
     (this.cv.style.width = this.W + "px"),
     (this.cv.style.height = this.H + "px"),
     (this.dpr = t));
   }
   localMap(road=false){
     this.select(null)
     if(road)this.focusRect(-150,-46,719,644)
     else this.focusRect(-220,-484,703,639)
   }
   open() {
    (this.resize(),

     (!this.minS || this.firstOpen === void 0) && (this.fit(), this.game.entry!=="field"&&this.localMap(!!(this.game.patrol||this.game.entry==="jeep")), (this.firstOpen = !1)),
     this.root.classList.remove("hidden"),
     (this.open_ = !0),
     (this.listSig = ""),
     (this.sel = null),
     this.renderSel());
   }
   close() {
    (this.root.classList.add("hidden"), (this.open_ = !1), (this.drag = null));
   }
   trail(t) {
    t.mapTrail || (t.mapTrail = []);
    let e = t.mapTrail,
     i = t.pos;
    if (!i) return;
    let n = e[e.length - 1];
    (!n || Math.hypot(i.x - n.x, i.z - n.z) > 60) && e.push({ x: i.x, z: i.z });
   }
   grid(t) {
    let e = this.view.s,
     i = this.W,
     n = this.H,
     s = [10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4],
     o = s[s.length - 1];
    for (let c of s)
     if (c * e >= 70) {
      o = c;
      break;
     }
    let a = this.toWorld(0, 0),
     l = this.toWorld(i, n);
    ((t.lineWidth = 1), (t.font = `600 11px ${Fy}`), (t.fillStyle = "rgba(240,235,215,0.8)"));
    for (let c = Math.ceil((a.x + mi) / o) * o; c <= l.x + mi; c += o) {
     let [h] = this.toScreen(c - mi, 0);
     ((t.strokeStyle = c % (o * 5) === 0 ? "rgba(255,255,255,0.185)" : "rgba(255,255,255,0.085)"),
      t.beginPath(),
      t.moveTo(h + 0.5, 0),
      t.lineTo(h + 0.5, n),
      t.stroke(),
      (t.textAlign = "left"),
      t.fillText(tx("E " + c), h + 4, 14));
    }
    for (let c = Math.ceil((mi - l.z) / o) * o; c <= mi - a.z; c += o) {
     let [, h] = this.toScreen(0, mi - c);
     ((t.strokeStyle = c % (o * 5) === 0 ? "rgba(255,255,255,0.185)" : "rgba(255,255,255,0.085)"),
      t.beginPath(),
      t.moveTo(0, h + 0.5),
      t.lineTo(i, h + 0.5),
      t.stroke(),
      (t.textAlign = "left"),
      t.fillText("N " + c, 4, h - 4));
    }
    this.gridStep = o;
   }
   ring(t, e, i, n, s, o, a) {
    let [l, c] = this.toScreen(e, i);
    (t.beginPath(),
     t.arc(l, c, n * this.view.s, 0, Math.PI * 2),
     o && ((t.fillStyle = o), t.fill()),
     t.setLineDash(a || []),
     (t.strokeStyle = s),
     (t.lineWidth = 1.4),
     t.stroke(),
     t.setLineDash([]));
   }
   label(t, e, i, n, s = "#fff", o = 12, a = "center", l = !0) {
    if(e!==baseName())e=tx(e)
    if (((t.font = `700 ${o}px ${Fy}`), (t.textAlign = a), l)) {
     let c = t.measureText(e).width,
      h = a === "center" ? i - c / 2 : a === "left" ? i : i - c;
     ((t.fillStyle = "rgba(8,25,31,0.81)"), t.fillRect(h - 3, n - o, c + 6, o + 5));
    }
    ((t.fillStyle = s), t.fillText(e, i, n));
   }
   glyph(t, e, i, n, s, o, a = "#000") {
    (t.save(),
     t.translate(e, i),
     t.rotate(n),
     t.beginPath(),
     t.moveTo(0, -s),
     t.lineTo(s * 0.62, s * 0.8),
     t.lineTo(0, s * 0.35),
     t.lineTo(-s * 0.62, s * 0.8),
     t.closePath(),
     (t.fillStyle = o),
     t.fill(),
     (t.lineWidth = 1.2),
     (t.strokeStyle = a),
     t.stroke(),
     t.restore());
   }
   draw(t) {
    if (!this.open_) return;
    this.t += t;
    if((this.lastMap||-1)+.031>this.t)return
    this.lastMap=this.t
    let e = this.game,
     i = this.ctx,
     n = this.W,
     s = this.H,
     o = this.view.s;
    ((n !== innerWidth || s !== innerHeight) && this.resize(),
     i.setTransform(this.dpr, 0, 0, this.dpr, 0, 0),
     (i.fillStyle = "#0b1613"),
     i.fillRect(0, 0, n, s));
    let [a, l] = this.toScreen($e.x0, $e.z0);
    ((i.imageSmoothingEnabled = !0),
     (i.imageSmoothingQuality = "high"),
     terrainMap(this,i),
     this.grid(i),o>.35&&baseMap(this,i),
     this.ring(i, 0, 480, ba, "rgba(255,176,46,0.55)", null, [10, 8]),
     this.ring(i, 0, 480, Ou, "rgba(255,176,46,0.55)", "rgba(255,176,46,0.018)", [6, 6]));
    {
     let [u, x] = this.toScreen(0, 480 - ba);
     this.label(i, `حداکثر برد ${ct(Math.round(ba / 1e3))} km`, u, x + 16, "#ffd68a", 11);
    }
    for (let u of Object.keys(gi)) {
     let x = gi[u],
      [m, g] = this.toScreen(x.x - x.hx, x.z - x.hz);
     ((i.strokeStyle = "rgba(255,90,70,0.9)"),
      (i.lineWidth = 1.6),
      i.setLineDash([5, 4]),
      i.strokeRect(m, g, x.hx * 2 * o, x.hz * 2 * o),
      i.setLineDash([]));
     let [y, v] = this.toScreen(x.x, x.z - x.hz);
     this.label(i, x.name, y, v - 10, "#ffb3a8", 13);
    }
    let c = e.defense;
    for (let u of c.sites) {
     let x = u.radar,
      m = c.siteAlive(u),
      g = u.ls.reduce((S, E) => S + (E.destroyed ? 0 : E.sam.ammo), 0),
      y = u.ls.filter((S) => !S.destroyed).length;
     m
      ? (this.ring(i, x.x, x.z, Ve.maxR, "rgba(255,70,50,0.85)", "rgba(255,60,40,0.10)", [8, 5]),
        this.ring(i, x.x, x.z, Ve.detect * (u.detectK || 1), "rgba(255,200,80,0.7)", null, [3, 4]))
      : this.ring(i, x.x, x.z, Ve.maxR, "rgba(180,180,180,0.5)", null, [2, 6]);
     let [v, M] = this.toScreen(x.x, x.z);
     this.label(
      i,
      m
       ? `${u.name} \xB7 رهگیر ${ct(g)} \xB7 لانچر ${ct(y)}`
       : `${u.name} — کور`,
      v,
      M + Ve.maxR * o + 14,
      m ? "#ff9d8c" : "#c6c6c6",
      11.5,
     );
    }
    let h = 0.5 + 0.5 * Math.sin(this.t * 4),
     d = new Set(e.mission ? e.mission.objectives : []);
    for (let u of e.targets.list) {
     let [x, m] = this.toScreen(u.x, u.z);
     if (x < -20 || x > n + 20 || m < -20 || m > s + 20) continue;
     let g = d.has(u.id);
     if (u.destroyed) {
      ((i.strokeStyle = "rgba(30,30,30,0.9)"),
       (i.lineWidth = 2),
       i.beginPath(),
       i.moveTo(x - 4, m - 4),
       i.lineTo(x + 4, m + 4),
       i.moveTo(x + 4, m - 4),
       i.lineTo(x - 4, m + 4),
       i.stroke());
      continue;
     }
     if (
      (g
       ? (i.beginPath(),
         i.arc(x, m, 6 + h * 5, 0, Math.PI * 2),
         (i.strokeStyle = `rgba(255,214,60,${0.9 - h * 0.5})`),
         (i.lineWidth = 2),
         i.stroke(),
         i.beginPath(),
         i.arc(x, m, 4.5, 0, Math.PI * 2),
         (i.fillStyle = "#ffd23c"),
         i.fill(),
         (i.strokeStyle = "#2a1d00"),
         (i.lineWidth = 1.2),
         i.stroke(),
         this.label(i, u.name, x + 9, m + 4, "#ffe28a", 11.5, "left"))
       : ((i.fillStyle = u.size >= 8 ? "#ff6d5a" : "#f2f2ee"),
         i.fillRect(x - 2.2, m - 2.2, 4.4, 4.4),
         (i.strokeStyle = "#000"),
         (i.lineWidth = 0.8),
         i.strokeRect(x - 2.2, m - 2.2, 4.4, 4.4),
         o * u.size >= 6 && this.label(i, u.name, x + 7, m + 3, "#eee", 10.5, "left")),
      !u.destroyed && ((g && o >= 0.4) || o * u.size >= 14 || o >= 1.6))
     ) {
      let y = this.tcoord(u);
      this.label(i, `E ${y.E} \xB7 N ${y.N}`, x + 9, m + 19, "#9be4ff", 10.5, "left");
     }
    }
    if (
     ((this.hover = this.mouse.in && !this.drag ? this.nearestTarget(this.mouse.x, this.mouse.y, 15) : null),
     (this.cv.style.cursor = this.hover ? "pointer" : "crosshair"),
     this.hover && this.hover !== this.sel)
    ) {
     let [u, x] = this.toScreen(this.hover.x, this.hover.z),
      m = this.tcoord(this.hover);
     (i.beginPath(),
      i.arc(u, x, 10, 0, Math.PI * 2),
      (i.strokeStyle = "#fff"),
      (i.lineWidth = 2),
      i.stroke(),
      this.label(i, `${this.hover.name} — E ${m.E} \xB7 N ${m.N}`, u + 14, x - 12, "#fff", 12, "left"));
    }
    if (this.sel) {
     let u = this.sel,
      [x, m] = this.toScreen(u.x, u.z),
      g = 13 + h * 4;
     ((i.strokeStyle = "#7dffc8"),
      (i.lineWidth = 2),
      i.beginPath(),
      i.arc(x, m, g, 0, Math.PI * 2),
      i.stroke(),
      i.beginPath(),
      i.moveTo(x - g - 14, m),
      i.lineTo(x - g + 4, m),
      i.moveTo(x + g - 4, m),
      i.lineTo(x + g + 14, m),
      i.moveTo(x, m - g - 14),
      i.lineTo(x, m - g + 4),
      i.moveTo(x, m + g - 4),
      i.lineTo(x, m + g + 14),
      i.stroke());
    }
    ((this.t * 2) | 0) !== this._lt && ((this._lt = (this.t * 2) | 0), this.refreshList(), this.sel && this.renderSel());
    if(o<=.35){
     let [u, x] = this.toScreen(0, 250);
     ((i.fillStyle = "rgba(80,220,180,0.9)"),
      i.fillRect(u - 4, x - 4, 8, 8),
      (i.strokeStyle = "#012"),
      i.strokeRect(u - 4, x - 4, 8, 8),
      this.label(
       i,
       baseName(),
       u,
       x + 20,
       "#8cf3da",
       12.5,
      ));
     if(o>.09){let [m, g] = this.toScreen(as.x, as.z);
     (i.beginPath(),
      i.moveTo(m, g - 7),
      i.lineTo(m + 6, g + 5),
      i.lineTo(m - 6, g + 5),
      i.closePath(),
      (i.fillStyle = "#5bd2ff"),
      i.fill(),
      (i.strokeStyle = "#012"),
      i.stroke(),
      this.label(i, "سکوی قله", m - 10, g + 3, "#9be4ff", 11, "right"));}
    }
    for (let u of e.slots) {
     let x = u.v,
      [m, g] = this.toScreen(x.pos.x, x.pos.z);
     if (u.aim && !u.fired) {
      let [y, v] = this.toScreen(u.aim.x, u.aim.z);
      (i.setLineDash([6, 5]),
       (i.strokeStyle = "rgba(120,255,200,0.8)"),
       (i.lineWidth = 1.4),
       i.beginPath(),
       i.moveTo(m, g),
       i.lineTo(y, v),
       i.stroke(),
       i.setLineDash([]),
       (i.strokeStyle = "#7dffc8"),
       (i.lineWidth = 2),
       i.beginPath(),
       i.arc(y, v, 8, 0, Math.PI * 2),
       i.moveTo(y - 13, v),
       i.lineTo(y + 13, v),
       i.moveTo(y, v - 13),
       i.lineTo(y, v + 13),
       i.stroke(),
       this.label(i, `هدف لانچر ${ct(u.i + 1)}`, y + 12, v - 9, "#a8ffd9", 11.5, "left"));
     }
     ((i.fillStyle = u.fired ? "#8a8f95" : "#4ff0c4"),
      i.fillRect(m - 3.5, g - 3.5, 7, 7),
      (i.strokeStyle = "#012"),
      i.strokeRect(m - 3.5, g - 3.5, 7, 7),
      o > 0.01 && this.label(i, `L${ct(u.i + 1)}`, m + 8, g - 4, "#d9fff2", 11, "left"));
    }
    for (let u of e.flights) {
     this.trail(u);
     let x = u.mapTrail || [],
      m = u.kind === "drone",
      g = m ? "#ffcf6e" : "#4fe3ff";
     if (x.length > 1) {
      (i.beginPath(),
       x.forEach((P, C) => {
        let [I, U] = this.toScreen(P.x, P.z);
        C ? i.lineTo(I, U) : i.moveTo(I, U);
       }));
      let [_, b] = this.toScreen(u.pos.x, u.pos.z);
      (i.lineTo(_, b), (i.strokeStyle = u.done ? "rgba(200,200,200,0.45)" : g), (i.lineWidth = m ? 1.6 : 2.4), i.stroke());
     }
     if (u.done) continue;
     let [y, v] = this.toScreen(u.pos.x, u.pos.z);
     if (u.target) {
      let [_, b] = this.toScreen(u.target.x, u.target.z);
      (i.setLineDash([3, 6]),
       (i.strokeStyle = "rgba(255,255,255,0.55)"),
       (i.lineWidth = 1),
       i.beginPath(),
       i.moveTo(y, v),
       i.lineTo(_, b),
       i.stroke(),
       i.setLineDash([]));
     }
     let M = x.length > 1 ? x[Math.max(0, x.length - 2)] : null,
      S = 0;
     (M && u.target && (S = Math.atan2(u.target.x - u.pos.x, -(u.target.z - u.pos.z))), this.glyph(i, y, v, S, m ? 6 : 9, g));
     let E = u.target ? Math.hypot(u.target.x - u.pos.x, u.target.z - u.pos.z) : 0;
     this.label(
      i,
      `${m ? "پهپاد" : "موشک"} ${e.flightNo ? e.flightNo(u) : ""} \xB7 ${ct((E / 1e3).toFixed(1))} km`,
      y + 12,
      v + 4,
      g,
      11,
      "left",
     );
    }
    e.ax && e.ax.drawMap && e.ax.drawMap(i, this);
    for (let u of c.ints) {
     if (u.dead) continue;
     let [x, m] = this.toScreen(u.pos.x, u.pos.z);
     ((i.fillStyle = "#ff4a3a"), i.beginPath(), i.arc(x, m, 3, 0, Math.PI * 2), i.fill());
    }
    {
     let u = e.driving,
      x = u ? u.pos.x : e.player.pos.x,
      m = u ? u.pos.z : e.player.pos.z,
      g = u ? u.heading : e.player.heading,
      [y, v] = this.toScreen(x, m);
     (this.glyph(i, y, v, g !== void 0 ? Math.atan2(Math.sin(g), -Math.cos(g)) : 0, 8, "#ffffff", "#0a0"),
      this.label(i, "تو", y + 10, v + 4, "#fff", 11.5, "left"));
    }
    let p = e.driving ? e.driving.pos : e.player.pos,
     f = (u) => {
      let x = Math.round(mi + u.x),
       m = Math.round(mi - u.z),
       g = Math.hypot(u.x - p.x, u.z - p.z);
      return { E: x, N: m, d: g };
     };
    if (this.pin) {
     let [u, x] = this.toScreen(this.pin.x, this.pin.z),
      m = f(this.pin);
     ((i.strokeStyle = "#fff"),
      (i.lineWidth = 2),
      i.beginPath(),
      i.moveTo(u, x),
      i.lineTo(u, x - 18),
      i.stroke(),
      i.beginPath(),
      i.arc(u, x - 22, 5, 0, Math.PI * 2),
      (i.fillStyle = "#ff5af0"),
      i.fill(),
      i.stroke(),
      this.label(i, `E ${m.E} \xB7 N ${m.N} \xB7 ${ct((m.d / 1e3).toFixed(1))} km`, u + 10, x - 20, "#ffd0fb", 12, "left"));
    }
    {
     let u = this.gridStep || 1e3,
      x = u * o,
      m = n - 350 - x,
      g = s - 26;
     ((i.strokeStyle = "#fff"),
      (i.lineWidth = 2),
      i.beginPath(),
      i.moveTo(m, g - 5),
      i.lineTo(m, g),
      i.lineTo(m + x, g),
      i.lineTo(m + x, g - 5),
      i.stroke(),
      this.label(i, u >= 1e3 ? `${ct(u / 1e3)} km` : `${ct(u)} m`, m + x / 2, g - 8, "#fff", 11.5));
    }
    if (
     (this.mouse.in &&
      o >= 0.2 &&
      ((i.strokeStyle = "rgba(255,255,255,0.35)"),
      (i.lineWidth = 1),
      i.beginPath(),
      i.moveTo(this.mouse.x + 0.5, 0),
      i.lineTo(this.mouse.x + 0.5, s),
      i.moveTo(0, this.mouse.y + 0.5),
      i.lineTo(n, this.mouse.y + 0.5),
      i.stroke()),
     this.mouse.in)
    ) {
     let u = this.toWorld(this.mouse.x, this.mouse.y),
      x = f(u);
     this.cur.innerHTML = `<span class="ltr">E ${x.E} \xB7 N ${x.N}</span><span>فاصله تا تو: ${ct((x.d / 1e3).toFixed(1))} km</span>`;
    } else
     this.cur.innerHTML =
      "<span>مکان‌نما را روی نقشه ببر تا مختصات را ببینی</span>";
   }
  };
 var Ra = [
   { id: 0, x: -21, z: -262 },
   { id: 1, x: 21, z: -262 },
   { id: 2, x: -21, z: -312 },
   { id: 3, x: 21, z: -312 },
   { id: 4, x: -21, z: -337 },
   { id: 5, x: 21, z: -337 },
  ],
  Ln = { x: 0, z: -410 },
  vt = -28,
  F0 = Math.atan(0.14);
 function By(r) {
  let t = new kt();
  r.group.add(t);
  let e = new xi(),
   i = Si(5),
   n = (k, q, Q, dt = 6, Ft = 0.5, Ut = 0) => {
    (e.box(w.lamp, Ft, 0.14, dt, k, q, Q, Ut), e.box(w.steelDark, Ft + 0.3, 0.12, dt + 0.3, k, q + 0.12, Q, Ut), r.addLamp(k, q - 0.4, Q));
   },
   s = (_e.z0 + _e.z1) / 2,
   o = _e.z1 - _e.z0;
  (e.plane(w.floor, 60, o, 0, vt, s, -Math.PI / 2, 0, 0, 6),
   e.box(w.wall, 2, 16, o + 4, -31, vt + 8, s),
   e.box(w.wall, 2, 16, o + 4, 31, vt + 8, s));
  {
   let k = ot.z - ot.hz,
    q = ot.z + ot.hz,
    Q = s - (o + 4) / 2,
    dt = s + (o + 4) / 2,
    Ft = ot.x + ot.hx;
   (e.box(w.ceil, 64, 2, k - Q, 0, vt + 17, (Q + k) / 2),
    e.box(w.ceil, 64, 2, dt - q, 0, vt + 17, (q + dt) / 2),
    e.box(w.ceil, 32 - Ft, 2, q - k, (Ft + 32) / 2, vt + 17, (k + q) / 2));
  }
  let a = _e.z1 + 1;
  (e.box(w.wall, 30 - 5.6 + 2, 16, 2, -(5.6 + (30 - 5.6 + 2) / 2) + 1, vt + 8, a),
   e.box(w.wall, 30 - 5.6 + 2, 16, 2, 5.6 + (30 - 5.6 + 2) / 2 - 1, vt + 8, a),
   e.box(w.wall, 5.6 * 2, 16 - 7.6, 2, 0, vt + 7.6 + (16 - 7.6) / 2, a));
  let l = _e.z0 - 1;
  (e.box(w.wall, 23, 16, 2, -18.5, vt + 8, l),
   e.box(w.wall, 23, 16, 2, 18.5, vt + 8, l),
   e.box(w.wall, 14, 16 - 8.5, 2, 0, vt + 8.5 + (16 - 8.5) / 2, l));
  let c = (k, q = 1.5) => Math.abs(k - ot.z) < ot.hz + q;
  for (let k = -340; k <= -226; k += 19)
   for (let q of [-1, 1])
    (q < 0 && c(k)) ||
     (e.box(w.steelDark, 0.8, 16, 1.2, q * 29.6, vt + 8, k), e.box(w.hazard, 0.9, 1.4, 1.3, q * 29.55, vt + 0.7, k, 0, 1));
  for (let k of [-1, 1]) {
   let q =
    k < 0
     ? [
        [_e.z0, ot.z - ot.hz - 1.5],
        [ot.z + ot.hz + 1.5, _e.z1],
       ]
     : [[_e.z0, _e.z1]];
   for (let [Q, dt] of q) {
    let Ft = dt - Q,
     Ut = (Q + dt) / 2;
    (e.box(w.hazard, 0.1, 0.9, Ft, k * 29.95, vt + 0.45, Ut, 0, 1),
     e.cyl(w.pipeRed, 0.3, 0.3, Ft, k * 29.2, vt + 10.5, Ut, 12, Math.PI / 2),
     e.cyl(w.pipeBlue, 0.22, 0.22, Ft, k * 29.3, vt + 9.6, Ut, 12, Math.PI / 2),
     e.cyl(w.pipeYellow, 0.18, 0.18, Ft, k * 29.4, vt + 8.9, Ut, 10, Math.PI / 2),
     e.box(w.steelDark, 0.9, 0.5, Ft, k * 29.4, vt + 12.3, Ut));
   }
   for (let Q = -345; Q < -216; Q += 6) (k < 0 && c(Q, 1.8)) || e.box(w.steelDark, 0.2, 2.6, 0.2, k * 29.7, vt + 10, Q);
  }
  (e.box(w.steelDark, 3.2, 0.3, 112, 28.4, vt + 7, s + 8), e.box(w.steelDark, 0.12, 1.1, 112, 26.9, vt + 7.7, s + 8));
  for (let k = -340; k <= -230; k += 5) e.box(w.steelDark, 0.1, 1.1, 0.1, 26.9, vt + 7.65, k);
  for (let k = -338; k <= -232; k += 10)
   (e.box(w.black, 0.2, 3.2, 7, 29.8, vt + 9.1, k), e.box(w.glass, 0.08, 2.8, 6.6, 29.65, vt + 9.1, k));
  for (let k = -340; k <= -222; k += 23) {
   (e.box(w.steelDark, 60, 0.9, 0.7, 0, vt + 15, k), e.box(w.steelDark, 60, 0.25, 1.4, 0, vt + 14.5, k));
   for (let q = -28; q < 28; q += 4) e.box(w.steelDark, 0.15, 1.5, 0.15, q, vt + 14.1, k, 0, 4, 0, 0.6);
  }
  for (let [k, q] of [
   [_e.z0, ot.z - ot.hz - 1],
   [ot.z + ot.hz + 1, _e.z1],
  ])
   e.box(w.steelDark, 0.8, 1, q - k, -14, vt + 14.5, (k + q) / 2);
  e.box(w.steelDark, 0.8, 1, o, 14, vt + 14.5, s);
  let h = -300;
  (e.box(w.pipeYellow, 58, 1.3, 1.6, 0, vt + 13.2, h),
   e.box(w.steelDark, 3.2, 1, 2.6, 5, vt + 12.2, h),
   e.cyl(w.pipeGray, 0.06, 0.06, 6, 5, vt + 9.2, h, 6),
   e.box(w.pipeYellow, 0.8, 0.9, 0.6, 5, vt + 6, h));
  for (let k of [-21, -7, 7, 21]) for (let q = -226; q >= -342; q -= 23) n(k, vt + 13.6, q, 7, 0.55);
  for (let k of [-1, 1]) e.box(w.pipeYellow, 0.25, 0.02, o - 8, k * 11, vt + 0.02, s);
  for (let k = -340; k <= -220; k += 8) e.box(w.white, 0.3, 0.02, 3, 0, vt + 0.02, k);
  e.box(w.hazard, 1, 0.03, 7, -3.2, vt + 0.025, -219, 0, 1);
  for (let k of Ra) {
   let q = Ly(k.id + 1, 256, 512),
    Q = new ht(
     new Qt(9, 18),
     new Zt({
      map: q,
      transparent: !0,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      toneMapped: !1,
     }),
    );
   ((Q.rotation.x = -Math.PI / 2), Q.position.set(k.x, vt + 0.04, k.z), t.add(Q));
   let dt = new ht(
     new Qt(8, 2),
     new Zt({
      map: on(`جایگاه لانچر ${k.id + 1}`, "LAUNCHER BAY " + (k.id + 1), 1024, 256),
      toneMapped: !1,
     }),
    ),
    Ft = k.x < 0 ? -1 : 1;
   (dt.position.set(Ft * 29, vt + 6.2, k.z), (dt.rotation.y = (-Ft * Math.PI) / 2), t.add(dt));
  }
  let d = (k, q, Q, dt, Ft, Ut, se = 14, ue = 3.5) => {
   let rt = new ht(new Qt(se, ue), new Zt({ map: on(k, q, 1024, Math.round((1024 * ue) / se)), toneMapped: !1 }));
   (rt.position.set(Q, dt, Ft), (rt.rotation.y = Ut), t.add(rt));
  };
  (d(
   "سالن لانچرهای متحرک",
   "MOBILE LAUNCHER HALL",
   0,
   vt + 12,
   _e.z0 + 0.1,
   0,
   18,
   4.4,
  ),
   d(
    "خروجی به سطح زمین ◄ تونل",
    "SURFACE EXIT",
    0,
    vt + 12.4,
    _e.z1 - 0.1,
    Math.PI,
    14,
    3.4,
   ));
  let p = (k, q, Q) => {
   for (let dt = 0; dt < Q; dt++) {
    let Ft = 1.4 + i() * 0.8,
     Ut = 1.4 + i() * 0.8,
     se = 1.2 + i() * 0.6;
    e.box(
     dt % 2 ? w.crateTan : w.crate,
     Ft,
     se,
     Ut,
     k + (i() - 0.5) * 1.5,
     vt + se / 2 + (dt > 2 ? 1.5 : 0),
     q + (i() - 0.5) * 2.5,
     i() * 0.5,
     2,
    );
   }
  };
  (p(-26.5, -298, 5), p(26.5, -287, 4), p(-26.5, -337, 6), p(26.5, -337, 5), p(-26.5, -230, 4), p(26.5, -233, 4));
  for (let k = 0; k < 12; k++) {
   let q = (k < 6 ? -1 : 1) * (27.2 - (k % 3) * 0.9),
    Q = -288 - (k % 6) * 1.1 - (k > 5 ? 40 : 0);
   e.cyl(k % 3 ? w.pipeBlue : w.pipeRed, 0.45, 0.45, 1.1, q, vt + 0.55, Q - 12, 12);
  }
  for (let k of [-1, 1]) {
   let q = k * 7.5,
    Q = -336;
   e.box(w.steelDark, 1.4, 0.3, 11.6, q, vt + 0.7, Q);
   for (let dt of [-4, 4])
    (e.box(w.steelDark, 0.4, 0.6, 0.4, q - 0.5, vt + 0.3, Q + dt), e.box(w.steelDark, 0.4, 0.6, 0.4, q + 0.5, vt + 0.3, Q + dt));
   (r.solid(q - 0.9, q + 0.9, Q - 5.8, Q + 5.8, "cart"), r.decoMissiles.push({ x: q, y: vt + 1.55, z: Q - 5.2, ry: 0 }));
  }
  for (let k = -340; k <= -226; k += 19)
   for (let q of [-1, 1]) (q < 0 && c(k)) || r.solid(q * 30 - 1.2, q * 30 + 1.2, k - 0.8, k + 0.8, "col");
  let f = -214,
   u = -200,
   x = (f + u) / 2,
   m = u - f,
   g = (k, q, Q, dt, Ft, Ut = 0) => {
    (k.box(w.floor, 5.6 * 2 + 3, 1, q, Q, dt - 0.5, Ft, 0, 6),
     k.box(w.wall, 1.5, 7.6 + 1, q, Q - 5.6 - 0.75, dt + (7.6 + 1) / 2 - 1, Ft, 0, 4),
     k.box(w.wall, 1.5, 7.6 + 1, q, Q + 5.6 + 0.75, dt + (7.6 + 1) / 2 - 1, Ft, 0, 4),
     k.box(w.ceil, 5.6 * 2 + 3, 1, q, Q, dt + 7.6 + 0.5, Ft, 0, 4));
   };
  (g(e, m, 0, vt, x),
   r.addLamp(0, vt + 7.6 - 0.6, x),
   n(0, vt + 7.6 - 0.2, x, 3, 0.5),
   r.solid(-5.6 - 1.5, -5.6, f, u, "tw"),
   r.solid(5.6, 5.6 + 1.5, f, u, "tw"));
  let y = new kt();
  (y.position.set(0, vt, -200), (y.rotation.x = -F0), t.add(y));
  let v = new xi(),
   M = -78,
   S = (M + 2 - -200) / Math.cos(F0);
  g(v, S, 0, 0, S / 2);
  for (let k = 6; k < S; k += 8) {
   for (let q of [-1, 1]) v.box(w.steelDark, 0.5, 7.6, 0.45, q * (5.6 - 0.2), 7.6 / 2, k);
   v.box(w.steelDark, 5.6 * 2, 0.5, 0.45, 0, 7.6 - 0.25, k);
  }
  for (let k of [-1, 1])
   (v.box(w.hazard, 0.1, 0.5, S, k * (5.6 - 0.05), 0.25, S / 2, 0, 1),
    v.cyl(w.pipeRed, 0.2, 0.2, S, k * (5.6 - 0.6), 5.8, S / 2, 10, Math.PI / 2),
    v.cyl(w.pipeBlue, 0.16, 0.16, S, k * (5.6 - 0.5), 5.2, S / 2, 10, Math.PI / 2),
    v.box(w.steelDark, 0.7, 0.35, S, k * (5.6 - 0.4), 4.3, S / 2));
  for (let k of [-1, 1]) v.box(w.pipeYellow, 0.2, 0.02, S, k * (5.6 - 1), 0.02, S / 2);
  for (let k = 3; k < S; k += 7) v.box(w.white, 0.25, 0.02, 3.2, 0, 0.02, k);
  let E = [];
  for (let k = 8; k < S - 4; k += 12) {
   (v.box(w.lamp, 0.5, 0.14, 3.2, 0, 7.6 - 0.18, k), v.box(w.steelDark, 0.8, 0.12, 3.5, 0, 7.6 - 0.06, k));
   for (let q of [-1, 1]) v.box(w.lampWarm, 0.12, 0.35, 0.5, q * (5.6 - 0.1), 3.2, k + 6);
   E.push(k);
  }
  for (let k = 30; k < S - 20; k += 40) {
   let q = new ht(
    new Qt(3, 0.75),
    new Zt({
     map: on("سطح زمین ◄", "SURFACE " + Math.round(S - k) + " m", 512, 128),
     toneMapped: !1,
    }),
   );
   (q.position.set(-(5.6 - 0.12), 3.6, k), (q.rotation.y = Math.PI / 2), y.add(q));
  }
  tunnel(v,S,w);
  (v.build(y, { cast: !0, receive: !0 }), y.updateMatrixWorld(!0));
  for (let k of E) {
   let q = new R(0, 7.6 - 0.7, k).applyMatrix4(y.matrixWorld);
   r.addLamp(q.x, q.y, q.z);
  }
  (r.solid(-5.6 - 1.5, -5.6, -200, M, "tw"), r.solid(5.6, 5.6 + 1.5, -200, M, "tw"));
  let _ = -102,
   b = (_ - -200) / Math.cos(F0);
  r.addDoor({
   parent: y,
   mat: w.steelDark,
   lx: 0,
   ly: 0,
   lz: b,
   width: 5.6 * 2,
   height: 7.6,
   thick: 1,
   wx: 0,
   wy: os(_),
   wz: _,
   trigger: 34,
   solidZ: [_ - 0.7, _ + 0.7],
   hw: 5.6,
   label: "درب ضدانفجار",
   lamp: !0,
  });
  let P = Pi.z0,
   C = Pi.z1,
   I = (P + C) / 2,
   U = C - P,
   F = Pi.h;
  (e.plane(w.floor, 60, U, 0, vt, I, -Math.PI / 2, 0, 0, 5),
   e.box(w.wall, 2, F, U + 4, -31, vt + F / 2, I),
   e.box(w.wall, 2, F, U + 4, 31, vt + F / 2, I),
   e.box(w.wall, 64, F, 2, 0, vt + F / 2, P - 1),
   e.box(w.ceil, 64, 2, U + 4, 0, vt + F + 1, I));
  for (let k of [-1, 1]) for (let q = -445; q < -355; q += 12) e.box(w.steelDark, 0.5, F, 0.9, k * 29.7, vt + F / 2, q);
  for (let k of [-1, 1]) e.box(w.hazard, 0.1, 0.7, U, k * 29.94, vt + 0.35, I, 0, 1);
  for (let k of [-20, -7, 7, 20])
   for (let q = -368; q >= -440; q -= 24) (e.box(w.lamp, 5, 0.12, 2.2, k, vt + F - 0.1, q), r.addLamp(k, vt + F - 0.8, q));
  let D = r.makeScreens(),
   O = new ht(new Qt(40, 6.8), D.bigMat);
  (O.position.set(0, vt + 5.4, P + 0.12),
   t.add(O),
   e.box(w.steelDark, 41.4, 0.5, 0.5, 0, vt + 9, P + 0.3),
   e.box(w.steelDark, 41.4, 0.5, 0.5, 0, vt + 1.85, P + 0.3));
  for (let k of [-1, 1]) e.box(w.steelDark, 0.5, 7.4, 0.5, k * 20.5, vt + 5.4, P + 0.3);
  for (let k of [-1, 1])
   for (let q = 0; q < 4; q++) {
    let Q = -436 + q * 7,
     dt = k * 23;
    (e.box(w.wood, 3.6, 0.9, 1.4, dt, vt + 0.45, Q, k * -0.1), e.box(w.black, 3.6, 0.1, 1.5, dt, vt + 0.93, Q));
    let Ft = new ht(new Qt(1.5, 0.9), D.deskMats[(q + (k > 0 ? 2 : 0)) % D.deskMats.length]);
    (Ft.position.set(dt - k * 0.2, vt + 1.5, Q - 0.5),
     t.add(Ft),
     e.box(w.black, 1.6, 1, 0.08, dt - k * 0.2, vt + 1.5, Q - 0.55),
     e.cyl(w.black, 0.28, 0.28, 0.55, dt, vt + 0.28, Q + 1.3, 10),
     r.solid(dt - 1.9, dt + 1.9, Q - 0.8, Q + 0.8, "desk"));
   }
  (e.box(w.steelDark, 0.2, 4, 18, -14, vt + 2, -392), e.box(w.glass, 0.06, 3.4, 17.4, -14, vt + 2.1, -392));
  let G = 0,
   V = -424;
  (e.cyl(w.steelDark, 5.4, 6.2, 1, G, vt + 0.5, V, 28),
   e.cyl(w.black, 5, 5, 0.18, G, vt + 1.08, V, 28),
   e.cyl(w.lamp, 5.15, 5.15, 0.05, G, vt + 0.98, V, 28),
   r.solid(G - 5.8, G + 5.8, V - 5.8, V + 5.8, "holo"));
  let st = r.makeHologram();
  (st.position.set(G, vt + 1.25, V), t.add(st));
  let W = Ln.x,
   X = Ln.z;
  furnish(r,e,t,w,D);
  (r.solid(W-1.8,W+1.8,X-.9,X+.9,'desk'),
   d(
    "مرکز فرماندهی موشکی",
    "MISSILE COMMAND CENTER",
    -22,
    vt + 6,
    C - 0.1,
    Math.PI,
    12,
    3,
   ),
   d("ایمنی نخست", "SAFETY FIRST", 22, vt + 6, C - 0.1, Math.PI, 12, 3),
   r.addDoor({
    parent: t,
    mat: w.steelDark,
    lx: 0,
    ly: vt,
    lz: _e.z0 - 1,
    width: 14,
    height: 8.5,
    thick: 1,
    wx: 0,
    wy: vt,
    wz: _e.z0 - 1,
    trigger: 22,
    solidZ: [_e.z0 - 1.6, _e.z0 - 0.4],
    hw: 7,
    label: "بخش لانچرها",
    lamp: !0,
   }));
  let $ = (k, q, Q, dt) => r.solid(k, q, Q, dt, "wall");
  return (
   $(-33, -30, Pi.z0 - 3, ot.z - ot.hz),
   $(-33, -30, ot.z + ot.hz, _e.z1 + 2),
   $(30, 33, Pi.z0 - 3, _e.z1 + 2),
   $(-33, 33, Pi.z0 - 3, Pi.z0),
   $(-33, -5.6 - 1.5, _e.z1, _e.z1 + 2),
   $(5.6 + 1.5, 33, _e.z1, _e.z1 + 2),
   $(-30, -7, _e.z0 - 2, _e.z0),
   $(7, 30, _e.z0 - 2, _e.z0),
   r.arch=architecture(e.build(t, { cast: !0, receive: !0 })),
   { ramp:y, group:t }
  );
 }
 function Hy(r) {
  let t = new kt();
  r.group.add(t);
  let e = new xi(),
   i = Si(23),
   n = r.game.q,
   s = -86,
   o = 3;
  for (let N of [-1, 1]) {
   (e.box(w.concreteOut, 4.5, 14, o - s, N * (6 + 2.25), -6.4, (s + o) / 2, 0, 4),
    e.box(w.concreteOut, 1.1, 0.5, o - s, N * 6.35, 1.05, (s + o) / 2, 0, 2));
   for (let $ = -72; $ <= 0; $ += 12)
    (e.cyl(w.metalOutDark, 0.07, 0.07, 3.2, N * 9.3, 1.6, $, 6),
     e.box(w.lamp, 0.35, 0.12, 0.7, N * 8.9, 3.15, $),
     e.box(w.metalOutDark, 0.1, 0.1, 1.2, N * 9.1, 3.2, $, 0));
   (r.solid(N * 6 - (N > 0 ? 0 : 4.5), N * 6 + (N > 0 ? 4.5 : 0), -84, 3, "trench"),
    e.box(w.hazardOut, 0.12, 0.7, o - s, N * 5.94, -0.2, (s + o) / 2, 0, 1));
  }
  let a = -82,
   l = 8,
   c = os(-78),
   h = c + 7.6,
   d = c - 2,
   p = 1.6;
  for (let N of [-1, 1])
   (e.box(w.concreteOut, 14.4, p - d, l, N * (5.6 + 14.4 / 2), (p + d) / 2, a, 0, 4),
    e.box(w.hazardOut, 0.5, h - c + 0.3, 0.3, N * (5.6 + 0.25), (c + h) / 2 + 0.1, -78 + 0.1, 0, 1));
  (e.box(w.concreteOut, 5.6 * 2, p - h, l, 0, (p + h) / 2, a, 0, 4),
   e.box(w.hazardOut, 5.6 * 2, 0.5, 0.3, 0, h - 0.25, -78 + 0.1, 0, 1),
   r.solid(-5.6 - 14.4, -5.6, -86, -78, "facade"),
   r.solid(5.6, 5.6 + 14.4, -86, -78, "facade"));
  for (let N = 0; N < 9; N++) {
   let $ = N % 2 ? 1 : -1;
   e.box(w.sandbag, 1.6, 0.8, 0.8, $ * (13 + (N >> 1) * 1.6), 0.4 + oe($ * 13, -64) * 0, -64 + (N >> 1) * 0.5, 0.15 * $);
  }
  let f = new ht(
   new Qt(10, 2.2),
   new Zt({
    map: on(
     baseName,
     "RESTRICTED AREA — AUTHORIZED ONLY",
     1024,
     226,
     "#10294a",
    ),
    toneMapped: !1,
   }),
  );
  (f.position.set(0, (p + h) / 2 + 0.2, -78 + 0.16), t.add(f), e.box(w.concreteOut, 26, 1.2, 10, 0, 1, -82, 0, 4));
  let u = (N) => {
    let $ = w.asphalt.clone();
    return (($.map = oi.road.clone()), $.map.repeat.set(1, N / 24), ($.map.needsUpdate = !0), $);
   },
   x = Qr - 30,
   m = new ht(new Qt(12, x), u(x));
  ((m.rotation.x = -Math.PI / 2), m.position.set(0, 0.05, 0 + x / 2), (m.receiveShadow = !0), t.add(m));
  let g = Math.atan(0.14),
   y = 78 / Math.cos(g),
   v = new ht(new Qt(12, y), u(y));
  ((v.rotation.x = -Math.PI / 2 - g), v.position.set(0, os(-78 / 2) + 0.05, -78 / 2), (v.receiveShadow = !0), t.add(v));
  // Raised kerbs, wheel guides, lamp brackets, expansion joints and drain across the portal.
  const lip=new ee({color:0xb78347,metalness:.19,roughness:.7})
  for(const side of [-1,1]){
   const bx=side*5.43
   e.box(w.metalOutDark,.52,.14,y-.8,bx,os(-39)+.09,-39,0,3,-g)
   e.box(lip,.113,.08,y-.8,side*5.21,os(-39)+.15,-39,0,1,-g)
   for(let z=-74;z<-.9;z+=5.8){
     let dy=os(z)
     e.box(w.concreteOut,.32,1.13-dy,.32,side*5.88,(dy+1.04)/2,z,0,2)
     if(z<-5){
      e.box(w.metalOutDark,.19,.48,1.13,side*5.75,dy+1.19,z,0,2,-g)
      e.box(w.lampWarm,.185,.105,.96,side*5.68,dy+1.19,z,0,2,-g)
     }
     e.box(w.lamp,.135,.045,.34,side*5.2,dy+.205,z,0,2,-g)
   }
   for(let z=-76;z<-5;z+=3.9){
     e.box(w.metalOutDark,.045,.72,.048,side*5.98,os(z)+.7,z)
   }
   e.box(w.metalOutDark,.46,8.21,.44,side*5.68,c+4.11,-77.84)
   e.box(w.lampWarm,.08,6.4,.13,side*5.46,c+3.68,-77.57)
  }
  e.box(w.metalOutDark,10.42,.085,.71,0,os(-75.4)+.035,-75.4,0,1,-g)
  for(let x=-5.1;x<5.2;x+=.19)e.box(w.metalOut,.055,.033,.64,x,os(-75.4)+.087,-75.4,0,2,-g)
  let M = Qr,
   S = 70,
   E = 236,
   _ = new ht(
    new Qt(E, S),
    new ee({
     map: oi.concreteOut.map,
     normalMap: oi.concreteOut.normalMap,
     roughness: 0.92,
     color: 13616040,
     polygonOffset: !0,
     polygonOffsetFactor: -1,
     polygonOffsetUnits: -1,
    }),
   );
  ((_.material.map = oi.concreteOut.map.clone()),
   _.material.map.repeat.set(E / 12, S / 12),
   (_.material.map.needsUpdate = !0),
   (_.material.normalMap = oi.concreteOut.normalMap.clone()),
   _.material.normalMap.repeat.set(E / 12, S / 12),
   (_.material.normalMap.needsUpdate = !0),
   (_.rotation.x = -Math.PI / 2),
   _.position.set(0, 0.03, M),
   (_.receiveShadow = !0),
   t.add(_));
  let b = new ht(new Qt(12, 30), u(30));
  ((b.rotation.x = -Math.PI / 2), b.position.set(0, 0.052, Qr - 50), t.add(b));
  for (let N of _n) {
   let $ = qu(N.id + 1),
    k = new ht(new Qt(N.w, N.l), new ee({ map: $, roughness: 0.9, polygonOffset: !0, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
   ((k.rotation.x = -Math.PI / 2),
    k.position.set(N.x, 0.07, N.z),
    (k.receiveShadow = !0),
    t.add(k),
    e.box(w.hazardOut, N.w, 0.1, 0.6, N.x, 0.08, N.z - N.l / 2 - 0.4, 0, 1),
    e.box(w.hazardOut, N.w, 0.1, 0.6, N.x, 0.08, N.z + N.l / 2 + 0.4, 0, 1));
  }
  for (let N = -E / 2; N <= E / 2; N += 3)
   (e.box(w.concreteOut, 2.6, 0.9, 0.6, N, 0.5, M + S / 2 + 1, 0, 2),
    Math.abs(N) > 10 && e.box(w.concreteOut, 2.6, 0.9, 0.6, N, 0.5, M - S / 2 - 1, 0, 2));
  for (let N of [-108, -72, -36, 0, 36, 72, 108])
   (e.cyl(w.metalOutDark, 0.18, 0.28, 12, N, 6, M + 40, 8),
    e.box(w.lamp, 1.8, 0.3, 0.8, N, 12.2, M + 39.5),
    e.box(w.metalOutDark, 2, 0.25, 1, N, 12.45, M + 40),
    r.game.lamps.add(N, M + 40, { y: oe(N, M + 40), h: 12, ax: N, az: M - 5, r: 34 }));
  for (let N of [-1, 1]) for (let $ = -72; $ <= 0; $ += 36) r.game.lamps.add(N * 8.9, $, { y: 0, h: 3.2, ax: 0, az: $, r: 9, post: !1 });
  let P = (N, $, k, q, Q, dt = w.corrOutTan, Ft = 0) => {
   (e.box(dt, k, Q, q, N, Q / 2, $, Ft, 4), e.box(w.metalOutDark, k + 0.4, 0.25, q + 0.4, N, Q + 0.12, $, Ft));
   let Ut = Math.cos(Ft),
    se = Math.sin(Ft),
    ue = k / 2 + 0.3,
    rt = q / 2 + 0.3,
    yt = Math.abs(Ut) * ue + Math.abs(se) * rt,
    xt = Math.abs(se) * ue + Math.abs(Ut) * rt;
   r.solid(N - yt, N + yt, $ - xt, $ + xt, "shed");
  };
  (P(-38, 34, 16, 9, 4.6),
   P(-38, 58, 14, 8, 4, w.camoDark),
   P(40, 40, 12, 8, 4.2),
   e.box(w.concreteOut, 3, 8, 3, 30, 4, 12, 0, 3),
   e.box(w.glassOut, 4.6, 2.2, 4.6, 30, 9.2, 12),
   e.box(w.metalOutDark, 5.4, 0.4, 5.4, 30, 10.5, 12),
   e.box(w.metalOutDark, 5.4, 0.3, 5.4, 30, 8, 12),
   r.solid(28.3, 31.7, 10.3, 13.7, "tower"),
   e.cyl(w.paintWhite, 3.2, 3.2, 6, -52, 3, 12, 20),
   e.cyl(w.paintWhite, 3.2, 3.2, 6, -52, 3, 20, 20),
   r.solid(-55.5, -48.5, 8.5, 23.5, "tank"),
   e.cyl(w.metalOutDark, 0.25, 0.4, 28, 58, 14, 30, 6),
   e.box(w.lampRed, 0.35, 0.35, 0.35, 58, 28.3, 30),
   r.solid(57, 59, 29, 31, "mast"));
  for (let N = 0; N < 3; N++) {
   let $ = 22 + N * 7,
    k = 72;
   (e.box(w.camo, 2.6, 2.6, 6.5, $, 1.9, k, 0.1, 3),
    e.box(w.camoDark, 2.6, 2.2, 2.2, $, 1.5, k + 4.2, 0.1, 3),
    e.box(w.glassOut, 2.3, 0.9, 0.1, $ + 0.04, 2.1, k + 5.35, 0.1));
   for (let q of [-2, 0.5, 3.8]) for (let Q of [-1.3, 1.3]) e.cyl(w.rubber, 0.55, 0.55, 0.4, $ + Q, 0.55, k + q, 12, 0, 0, Math.PI / 2);
   r.solid($ - 1.5, $ + 1.5, k - 3.4, k + 5.4, "truck");
  }
  for (let [N, $] of [
   [-60, 90],
   [60, 100],
  ]) {
   e.box(w.camoDark, 24, 0.15, 14, N, 5.4, $, 0.05, 6);
   for (let k of [-11, 11]) for (let q of [-6, 6]) e.cyl(w.metalOutDark, 0.12, 0.12, 5.4, N + k, 2.7, $ + q, 6);
  }
  installRoad(r,t,e,w,oe,i);plants(t,oe,Si(489),w,r);
  e.build(t, { cast: !0, receive: !0 });
  
  let C = new Ys(1, 1);
  {
   let N = C.attributes.position;
   for (let $ = 0; $ < N.count; $++) {
    let k = N.getX($),
     q = N.getY($),
     Q = N.getZ($),
     dt = 0.78 + 0.45 * Math.abs(Math.sin(k * 4.1 + Q * 3.3) * Math.cos(q * 3.7 + k * 2.1));
    N.setXYZ($, k * dt, q * dt * 0.7, Q * dt);
   }
   C.computeVertexNormals();
  }
  let I = new Ri(C, new ee({ map: layers.rock.map, normalMap: layers.rock.normalMap, roughness: 0.95, color: 0xbd9873 }), n.rocks),
   U = new Ys(1, 1).scale(1, 0.55, 1),
   F = new Ri(U, new ee({ map:layers.rock.map, color: 0xe1b180, roughness: 1 }), Math.round(n.rocks * 1.2)),
   D = new Vt(),
   O = new Fe(),
   G = new R(),
   V = new R(),
   st = new Ai(),
   W = new ut(),
   X = (N, $) =>
    !(
     (Math.abs(N) < 14 && $ > -90 && $ < Qr + 60) ||
     (Math.abs(N) < 11 && $ < 0 && $ > -100) ||
     (Math.abs(N) < 90 && Math.abs($ - Qr) < 55) ||
     (Math.abs(N) < 80 && $ > 0 && $ < 110) ||
     (Math.abs(N-215)<37&&Math.abs($-382)<29) || fromRoad(N,$)<12
    ),
   j = 0,
   ft = 0,
   Pt = 0;
  for (; (j < I.count || ft < F.count) && Pt++ < 2e4;) {
   let N = (i() - 0.5) * 1800,
    $ = -120 + i() * 1100;
   if (!X(N, $)) continue;
   let k = oe(N, $);
   if ((st.set(i() * 0.5, i() * 6.28, i() * 0.5), O.setFromEuler(st), j < I.count && i() < 0.5)) {
    let q = 0.4 + Math.pow(i(), 3) * 3.2;
    (G.set(q * (0.8 + i() * 0.6), q * (0.6 + i() * 0.6), q * (0.8 + i() * 0.6)),
     V.set(N, k + q * 0.15, $),
     D.compose(V, O, G),
     I.setMatrixAt(j, D));
    let Q = 0.55 + i() * 0.45;
    (W.setRGB(Q * 1, Q * 0.88, Q * 0.76), I.setColorAt(j, W), j++);
   } else if (ft < F.count) {
    let q = 0.4 + i() * 0.9;
    (G.set(q, q, q),
     V.set(N, k + q * 0.2, $),
     D.compose(V, O, G),
     F.setMatrixAt(ft, D),
     W.setRGB(0.55 + i() * 0.4, 0.5 + i() * 0.35, 0.3 + i() * 0.2),
     F.setColorAt(ft, W),
     ft++);
   }
  }
  return ((I.count = j), (F.count = ft), (I.castShadow = !0), (I.receiveShadow = !0), (F.receiveShadow = !0), t.add(I, F), { root: t });
 }
 var Re = ot.topY,
  Ca = -28 + 0.05,
  Bi = ot.x - ot.hx,
  Li = ot.x + ot.hx,
  Ye = ot.z - ot.hz,
  tn = ot.z + ot.hz,
  ni = 3.6,
  Fi = ot.hx * 2,
  Dn = ot.hz * 2,
  ar = { lx: 6.3, lz: -6.2 },
  B0 = [
   { id: "hall", x: Li + 2, z: Ye + 1.2, y: -28, label: "سالن" },
   { id: "summit", x: Bi - ni - 2.4, z: Ye - 0.6, y: Re, label: "قله" },
  ],
  Qu = class {
   constructor(t) {
    ((this.world = t),
     (this.game = t.game),
     (this.group = new kt()),
     t.group.add(this.group),
     (this.dir = 0),
     (this.t = 0),
     (this.mid = 0),
     (ot.y = Ca),
     (ot.hatch = 0),
     (ot.moving = 0),
     this.buildShaft(),
     this.buildPlatform(),
     this.buildHatch(),
     this.buildSummit(),
     (this.fences = [t.solid(Bi, Li, Ye - 1, Ye, "liftN"), t.solid(Bi, Li, tn, tn + 1, "liftS"), t.solid(Li, Li + 1, Ye, tn, "liftE")]),
     (this.gateW = t.solid(Bi - ni, Bi, Ye, tn, "liftW")),
     this.apply());
   }
   buildShaft() {
    let t = this.world,
     e = this.group,
     i = new xi(),
     n = ot.x,
     s = ot.z,
     o = -12,
     a = Re - 0.3 - o,
     l = (Re - 0.3 + o) / 2;
    (i.box(w.wall, Fi + 2 * ni, a, ni, n, l, Ye - ni / 2),
     i.box(w.wall, Fi + 2 * ni, a, ni, n, l, tn + ni / 2),
     i.box(w.wall, ni, a, Dn, Bi - ni / 2, l, s),
     i.box(w.wall, ni, a, Dn, Li + ni / 2, l, s));
    let c = Re - 0.13;
    (i.box(w.concreteOut, Fi + 2 * ni, 0.3, ni, n, c, Ye - ni / 2, 0, 4),
     i.box(w.concreteOut, Fi + 2 * ni, 0.3, ni, n, c, tn + ni / 2, 0, 4),
     i.box(w.concreteOut, ni, 0.3, Dn, Bi - ni / 2, c, s, 0, 4),
     i.box(w.concreteOut, ni, 0.3, Dn, Li + ni / 2, c, s, 0, 4));
    for (let [p, f, u, x] of [
     [Fi, 0.5, n, Ye - 0.25],
     [Fi, 0.5, n, tn + 0.25],
     [0.5, Dn + 1, Li + 0.25, s],
    ])
     i.box(w.hazardOut, p, 0.04, f, u, Re + 0.04, x, 0, 1);
    for (let p of [-4.5, 4.5])
     for (let [f, u] of [
      [Ye + 0.3, 1],
      [tn - 0.3, -1],
     ])
      (i.box(w.steelDark, 0.7, a, 0.55, n + p, l, f), i.box(w.steel, 0.18, a, 0.2, n + p, l, f + u * 0.32));
    for (let p = -6; p < Re - 3; p += 12)
     (i.box(w.steelDark, Fi, 0.35, 0.35, n, p, Ye + 0.2),
      i.box(w.steelDark, Fi, 0.35, 0.35, n, p, tn - 0.2),
      i.box(w.steelDark, 0.35, 0.35, Dn, Bi + 0.2, p, s),
      i.box(w.steelDark, 0.35, 0.35, Dn, Li - 0.2, p, s));
    for (let p = 4; p < Re - 6; p += 16)
     (i.box(w.lamp, 5, 0.18, 0.3, n, p, Ye + 0.4),
      i.box(w.lamp, 5, 0.18, 0.3, n, p, tn - 0.4),
      i.box(w.steelDark, 5.4, 0.12, 0.45, n, p + 0.14, Ye + 0.4),
      i.box(w.steelDark, 5.4, 0.12, 0.45, n, p + 0.14, tn - 0.4),
      t.addLamp(n, p - 0.4, s));
    (i.cyl(w.pipeRed, 0.22, 0.22, a, Li - 0.7, l, s - 3, 10),
     i.cyl(w.pipeBlue, 0.18, 0.18, a, Li - 0.7, l, s + 0.4, 10),
     i.box(w.steelDark, 0.7, a, 0.35, Li - 0.4, l, s + 3.4),
     i.box(w.steelDark, 3.2, 2.4, 2, Bi + 3.2, -28 + 1.2, Ye - 4.2),
     i.box(w.pipeYellow, 3.3, 0.35, 2.1, Bi + 3.2, -28 + 2.5, Ye - 4.2),
     i.cyl(w.pipeRed, 0.25, 0.25, 4, Bi + 3.2, -27, Ye - 2.1, 10, Math.PI / 2),
     i.cyl(w.pipeBlue, 0.2, 0.2, 3, Bi + 2.6, -28 + 3.4, Ye - 4.2, 10, 0, 0, Math.PI / 2),
     t.solid(Bi + 1.5, Bi + 4.9, Ye - 5.3, Ye - 3.1, "pump"),
     i.build(e, { cast: !0, receive: !0 }));
    for (let p = 8; p < Re - 4; p += 22) {
     let f = Math.round(p - -28),
      u = on(`ارتفاع ${ct(f)} متر`, `LEVEL +${f} m`, 512, 128);
     for (let [x, m] of [
      [Ye + 0.12, 0],
      [tn - 0.12, Math.PI],
     ]) {
      let g = new ht(new Qt(3.6, 0.9), new Zt({ map: u, toneMapped: !1 }));
      (g.position.set(ot.x, p + 1.2, x), (g.rotation.y = m), e.add(g));
     }
    }
    this.addConsoleMesh(B0[0]);
    let h = new xi();
    for (let p of [-3.6, 3.6]) h.box(w.steelDark, 0.12, 2.6, 0.12, Li + 0.5, -13.3, ot.z + p);
    (h.box(w.black, 0.2, 2.1, 8.4, Li + 0.5, -14.9, ot.z), h.build(e, { cast: !1, receive: !1 }));
    let d = new ht(
     new Qt(8, 1.9),
     new Zt({
      map: on(
       "آسانسور هیدرولیک ◄ قلهٔ کوه",
       "HYDRAULIC LIFT \xB7 SUMMIT PAD",
       1024,
       243,
      ),
      toneMapped: !1,
     }),
    );
    (d.position.set(Li + 0.62, -14.9, ot.z), (d.rotation.y = Math.PI / 2), e.add(d));
   }
   addConsoleMesh(t) {
    let e = this.group,
     i = new xi();
    (i.box(w.steelDark, 0.9, 1.1, 0.7, t.x, t.y + 0.55, t.z),
     i.box(w.hazard, 0.96, 0.25, 0.76, t.x, t.y + 0.2, t.z, 0, 1),
     i.build(e, { cast: !0, receive: !0 }));
    let n = on("آسانسور", "LIFT CONTROL", 384, 192, "#10331f", "#d6ffe0"),
     s = new ht(new Qt(0.8, 0.4), new Zt({ map: n, toneMapped: !1 }));
    (s.position.set(t.x, t.y + 1.3, t.z + 0.1), (s.rotation.x = -0.5), e.add(s));
    let o = new ht(new re(0.86, 0.46, 0.06), w.black);
    (o.position.set(t.x, t.y + 1.28, t.z - 0), (o.rotation.x = -0.5), e.add(o));
   }
   buildPlatform() {
    let t = this.group;
    ((this.plat = new kt()), t.add(this.plat));
    let e = new xi(),
     i = ot.hx,
     n = ot.hz;
    (e.box(w.steelDark, Fi, 0.8, Dn, 0, -0.4, 0, 0, 3),
     e.box(w.floor, Fi - 1.4, 0.04, Dn - 1.4, 0, 0.02, 0, 0, 5),
     e.box(w.hazard, Fi, 0.05, 0.7, 0, 0.03, -n + 0.35, 0, 1),
     e.box(w.hazard, Fi, 0.05, 0.7, 0, 0.03, n - 0.35, 0, 1),
     e.box(w.hazard, 0.7, 0.05, Dn, -i + 0.35, 0.03, 0, 0, 1),
     e.box(w.hazard, 0.7, 0.05, Dn, i - 0.35, 0.03, 0, 0, 1));
    for (let c of [-2.5, 2.5]) e.box(w.pipeYellow, 14.4, 0.02, 0.22, 0, 0.055, c);
    for (let c of [-1, 1]) e.box(w.pipeYellow, 0.22, 0.02, 5.2, c * 7.2, 0.055, 0);
    this.beaconMats = [];
    for (let c of [-1, 1])
     for (let h of [-1, 1]) {
      let d = c * (i - 0.3),
       p = h * (n - 0.3);
      (e.box(w.steelDark, 0.5, 3.6, 0.5, d, 1.8, p),
       e.box(w.hazard, 0.54, 0.9, 0.54, d, 0.6, p, 0, 1),
       e.box(w.black, 0.55, 0.3, 0.55, d, 3.7, p));
      let f = w.lampWarm.clone();
      this.beaconMats.push(f);
      let u = new ht(new Be(0.26, 10, 8), f);
      (u.position.set(d, 3.98, p), this.plat.add(u));
     }
    for (let c of [-1, 1]) {
     let h = c * (n - 0.3);
     (e.box(w.pipeYellow, Fi - 1.2, 0.12, 0.12, 0, 1.1, h), e.box(w.pipeYellow, Fi - 1.2, 0.1, 0.1, 0, 0.55, h));
     for (let d = -i + 2.5; d < i - 1; d += 3.5) e.box(w.steelDark, 0.1, 1.1, 0.1, d, 0.55, h);
    }
    for (let c of [-5.2, 0, 5.2]) e.box(w.steelDark, Fi - 0.6, 0.5, 0.7, 0, -1.05, c);
    for (let c of [-7.6, 0, 7.6]) e.box(w.steelDark, 0.7, 0.5, Dn - 0.6, c, -1.55, 0);
    for (let c of [-4.5, 4.5]) for (let h of [-1, 1]) e.box(w.steel, 0.9, 0.7, 0.4, c, -0.2, h * (n - 0.1));
    (e.box(w.steelDark, 0.9, 1.1, 0.7, ar.lx, 0.55, ar.lz),
     e.box(w.hazard, 0.96, 0.25, 0.76, ar.lx, 0.2, ar.lz, 0, 1),
     e.build(this.plat, { cast: !0, receive: !0 }));
    let s = on("آسانسور", "LIFT CONTROL", 384, 192, "#10331f", "#d6ffe0"),
     o = new ht(new Qt(0.8, 0.4), new Zt({ map: s, toneMapped: !1 }));
    (o.position.set(ar.lx, 1.3, ar.lz + 0.1), (o.rotation.x = -0.5), this.plat.add(o), (this.rams = []));
    let a = new Jt(1, 1, 1, 14),
     l = [w.steelDark, w.pipeGray, w.steel];
    for (let c of [-1, 1])
     for (let h of [-1, 1]) {
      let d = { x: ot.x + c * 7.5, z: ot.z + h * 5.6, st: [], col: [] };
      for (let p = 0; p < 3; p++) {
       let f = new ht(a, l[p]);
       ((f.castShadow = !0), t.add(f), d.st.push(f));
      }
      for (let p = 0; p < 2; p++) {
       let f = new ht(a, w.pipeYellow);
       (t.add(f), d.col.push(f));
      }
      this.rams.push(d);
     }
   }
   buildHatch() {
    let t = this.group;
    this.leaves = [];
    for (let [e, i] of [
     [1, Ye],
     [-1, tn],
    ]) {
     let n = new kt();
     (n.position.set(ot.x, Re, i), t.add(n));
     let s = new ht(Ps(Fi, 0.5, ot.hz - 0.05, 3), w.metalOutDark);
     (s.position.set(0, -0.25, (e * (ot.hz - 0.05)) / 2), (s.castShadow = !0), (s.receiveShadow = !0), n.add(s));
     let o = new ht(Ps(Fi - 1.4, 0.05, ot.hz - 1.5, 2), w.hazardOut);
     (o.position.set(0, 0.01, (e * (ot.hz - 0.05)) / 2), n.add(o));
     let a = new ht(
      new Qt(6, 1.5),
      new Zt({
       map: on("دریچهٔ آسانسور", "LIFT HATCH", 512, 128),
       toneMapped: !1,
       transparent: !1,
      }),
     );
     ((a.rotation.x = -Math.PI / 2),
      (a.rotation.z = e > 0 ? 0 : Math.PI),
      a.position.set(0, 0.07, (e * (ot.hz - 0.05)) / 2),
      n.add(a),
      this.leaves.push({ piv: n, sgn: e }));
    }
   }
   buildSummit() {
    let t = this.world,
     e = this.group,
     i = new xi(),
     n = this.game,
     s = ot.z,
     o = 44,
     a = 36,
     l = -34 - o / 2,
     c = new ee({
      map: oi.concreteOut.map.clone(),
      normalMap: oi.concreteOut.normalMap.clone(),
      roughness: 0.92,
      color: 13616040,
      polygonOffset: !0,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
     });
    (c.map.repeat.set(o / 12, a / 12), (c.map.needsUpdate = !0), c.normalMap.repeat.set(o / 12, a / 12), (c.normalMap.needsUpdate = !0));
    let h = new ht(new Qt(o, a), c);
    ((h.rotation.x = -Math.PI / 2), h.position.set(l, Re + 0.03, s), (h.receiveShadow = !0), e.add(h));
    let d = as,
     p = new ht(
      new Qt(d.w, d.l),
      new ee({ map: qu(as.id + 1), roughness: 0.9, polygonOffset: !0, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
     );
    ((p.rotation.x = -Math.PI / 2),
     p.position.set(d.x, Re + 0.07, d.z),
     (p.receiveShadow = !0),
     e.add(p),
     i.box(w.hazardOut, d.w, 0.1, 0.6, d.x, Re + 0.08, d.z - d.l / 2 - 0.4, 0, 1),
     i.box(w.hazardOut, d.w, 0.1, 0.6, d.x, Re + 0.08, d.z + d.l / 2 + 0.4, 0, 1),
     i.box(w.pipeYellow, 24, 0.02, 0.25, -42, Re + 0.06, s));
    let f = l - o / 2,
     u = -34;
    for (let y = f + 1.5; y <= u; y += 3)
     (i.box(w.concreteOut, 2.6, 0.9, 0.6, y, Re + 0.5, s - a / 2 - 0.3, 0, 2),
      i.box(w.concreteOut, 2.6, 0.9, 0.6, y, Re + 0.5, s + a / 2 + 0.3, 0, 2));
    for (let y = s - a / 2; y <= s + a / 2; y += 3) i.box(w.concreteOut, 0.6, 0.9, 2.6, f - 0.3, Re + 0.5, y, 0, 2);
    (t.solid(f, u, s - a / 2 - 0.7, s - a / 2 + 0.1, "barrier"),
     t.solid(f, u, s + a / 2 - 0.1, s + a / 2 + 0.7, "barrier"),
     t.solid(f - 0.7, f + 0.1, s - a / 2, s + a / 2, "barrier"),
     i.cyl(w.metalOutDark, 0.25, 0.45, 26, f + 4, Re + 13, s - a / 2 + 5, 8),
     i.box(w.lampRed, 0.5, 0.5, 0.5, f + 4, Re + 26.3, s - a / 2 + 5),
     i.box(w.metalOutDark, 0.2, 3.2, 0.2, -36.5, Re + 1.6, s + 12),
     i.box(w.metalOutDark, 0.2, 3.2, 0.2, -43.5, Re + 1.6, s + 12),
     i.build(e, { cast: !0, receive: !0 }));
    let x = new ht(
     new Qt(7, 1.7),
     new Zt({
      map: on(
       "سکوی شلیک قله — ارتفاع ۱۲۴ متر",
       "SUMMIT LAUNCH PAD \xB7 ALT 124 m",
       1024,
       250,
      ),
      toneMapped: !1,
     }),
    );
    (x.position.set(-40, Re + 2.4, s + 12 + 0.12), e.add(x));
    let m = x.clone();
    ((m.rotation.y = Math.PI), (m.position.z = s + 12 - 0.12), e.add(m), this.addConsoleMesh(B0[1]));
    let g = n.lamps;
    for (let [y, v] of [
     [-76.5, s - 14],
     [-76.5, s + 14],
     [-50, s - 17],
     [-50, s + 17],
    ])
     g.add(y, v, { y: Re, h: 12, ax: d.x, az: s, r: 28 });
    (g.add(-37, s - 17, { y: Re, h: 11, ax: -31, az: s, r: 22 }), g.add(-37, s + 17, { y: Re, h: 11, ax: -31, az: s, r: 22 }));
   }
   get atBottom() {
    return ot.y <= Ca + 0.2;
   }
   get atTop() {
    return ot.y >= Re - 0.2;
   }
   altitude() {
    return ot.y - -28;
   }
   statusText() {
    return `آسانسور ${ot.moving > 0 ? "در حال بالا رفتن" : "در حال پایین آمدن"} — ارتفاع ${ct(Math.round(this.altitude()))} متر`;
   }
   platConsolePos() {
    return { x: ot.x + ar.lx, y: ot.y, z: ot.z + ar.lz };
   }
   reset() {
    ((this.dir = 0),
     (ot.moving = 0),
     (ot.y = Ca),
     (ot.hatch = 0),
     (this.mid = 0),
     this.game.audio && this.game.audio.hydraulic(!1),
     this.apply());
   }
   bodies() {
    let t = this.game,
     e = [];
    t.driving || e.push({ x: t.player.pos.x, z: t.player.pos.z, y: t.player.y, r: 0.5, who: "player", v: null });
    for (let i of t.vehicles) for (let n of i.circles()) e.push({ x: n.x, z: n.z, y: i.y, r: n.r, who: i.kind, v: i });
    return e;
   }
   inRect(t, e = 0) {
    return t.x > Bi - e && t.x < Li + e && t.z > Ye - e && t.z < tn + e;
   }
   onPlatform(t, e, i) {
    return t > Bi && t < Li && e > Ye && e < tn && Math.abs(i - ot.y) < 3.5;
   }
   request(t = 0) {
    let e = this.game,
     i = e.ui;
    if (this.dir !== 0)
     return (
      i.toast(
       "آسانسور در حال حرکت است",
       "warn",
      ),
      !1
     );
    let n = t;
    if ((n || (n = this.atBottom ? 1 : this.atTop ? -1 : 1), n > 0 && this.atTop))
     return (
      i.toast(
       "آسانسور همین حالا در قله است",
       "",
      ),
      !1
     );
    if (n < 0 && this.atBottom)
     return (
      i.toast(
       "آسانسور همین حالا در سالن است",
       "",
      ),
      !1
     );
    let s = this.bodies();
    for (let o of s)
     if (!(!o.v || !(this.inRect(o, 2.2) && Math.abs(o.v.y - ot.y) < 3.5))) {
      if (o.v.deployed)
       return (
        i.toast(
         "جک‌های لانچر باید جمع باشد",
         "warn",
        ),
        !1
       );
      if (o.x - o.r < Bi + 0.15 || o.x + o.r > Li - 0.15 || o.z - o.r < Ye + 0.15 || o.z + o.r > tn - 0.15)
       return (
        i.toast(
         "خودرو را کامل داخل سکوی آسانسور بگذار",
         "warn",
        ),
        !1
       );
     }
    for (let o of s)
     if (this.inRect(o, 0)) {
      if (n < 0 && o.y < ot.y - 3.5)
       return (
        i.toast(
         "زیر سکوی آسانسور مانع هست",
         "warn",
        ),
        !1
       );
      if (n > 0 && o.y > Re - 3)
       return (
        i.toast(
         "روی دریچهٔ قله مانع هست",
         "warn",
        ),
        !1
       );
     }
    return (
     (this.dir = n),
     (ot.moving = n),
     (this.t = 0),
     e.audio.hydraulic(!0, 0.2),
     e.audio.click(),
     i.toast(
      n > 0
       ? "آسانسور به سمت قلهٔ کوه — ۱۲۴ متر"
       : "آسانسور به سمت سالن زیرزمینی",
      "good",
     ),
     e.ui.radio(
      "فرماندهی",
      n > 0
       ? "آسانسور هیدرولیک فعال شد. دریچهٔ قله چند ثانیه قبل از رسیدن باز می‌شود؛ تا توقف کامل از سکو پیاده نشو."
       : "آسانسور در حال بازگشت به سالن است.",
      5200,
     ),
     this.apply(),
     !0
    );
   }
   update(t) {
    let e = this.game;
    if (((this.t += t), this.dir !== 0)) {
     let i = this.dir > 0 ? Re : Ca,
      n = this.dir > 0 ? Ca : Re,
      s = Math.abs(i - ot.y),
      o = Math.abs(ot.y - n),
      a = Dt(1.4 + Math.min(s, o) * 0.95, 0.9, ot.speed);
     ((ot.y += this.dir * a * t),
      e.audio.hydraulic(!0, a / ot.speed),
      e.cam && e.cam.shake !== void 0 && !e.cin && (e.cam.shake = Math.max(e.cam.shake, 0.035 * (a / ot.speed))),
      (i - ot.y) * this.dir <= 0 &&
       ((ot.y = i),
       (this.dir = 0),
       (ot.moving = 0),
       e.audio.hydraulic(!1),
       e.audio.thud(0.4),
       e.ui.toast(
        i === Re
         ? "به سکوی قله رسیدی"
         : "به سالن زیرزمینی رسیدی",
        "good",
       ),
       i === Re &&
        e.mission &&
        e.ui.radio(
         "فرماندهی",
         "لانچر را از لبهٔ غربی آسانسور به سکوی قله ببر؛ این‌جا برای رادار دشمن سخت‌تر قابل‌ردیابی است.",
         6500,
        )));
    }
    ((ot.hatch = Ue(Re - 19, Re - 8, ot.y)), this.apply());
   }
   apply() {
    let t = ot.y;
    this.plat.position.set(ot.x, t, ot.z);
    let e = t > Ca + 0.5;
    for (let o of this.fences) o.enabled = e;
    this.gateW.enabled = t < Re - 0.4;
    let i = -34;
    for (let o of this.rams) {
     let a = t - 0.85,
      l = Math.max(0.5, a - i),
      c = [
       [0, 0.42, 0.62],
       [0.34, 0.74, 0.5],
       [0.66, 1, 0.38],
      ];
     for (let h = 0; h < 3; h++) {
      let [d, p, f] = c[h],
       u = (p - d) * l;
      (o.st[h].scale.set(f, u, f), o.st[h].position.set(o.x, i + d * l + u / 2, o.z));
     }
     for (let h = 0; h < 2; h++) {
      let d = i + (h === 0 ? 0.4 : 0.72) * l;
      (o.col[h].scale.set(h === 0 ? 0.78 : 0.62, 0.35, h === 0 ? 0.78 : 0.62), o.col[h].position.set(o.x, d, o.z));
     }
    }
    let n = ot.hatch * 1.5;
    for (let o of this.leaves) o.piv.rotation.x = -o.sgn * n;
    let s = this.dir !== 0 ? (Math.sin(this.t * 9) > 0 ? 4.5 : 0.15) : 0.5;
    for (let o of this.beaconMats) o.emissiveIntensity = s;
   }
   interact() {
    let t = this.game,
     e = t.player.pos,
     i = t.player.y;
    if (t.driving) {
     let o = t.driving;
     if (this.onPlatform(o.pos.x, o.pos.z, o.y)) {
      let a = "<kbd>E</kbd> پیاده شدن";
      return this.dir !== 0
       ? {
          text: `${this.statusText()} \xB7 ${a}`,
          fn: () => {
           Math.abs(o.speed) < 2.5 && t.exitVehicle();
          },
         }
       : {
          text: `<kbd>L</kbd> ${this.atBottom ? "رفتن به قلهٔ کوه" : "بازگشت به سالن"} (آسانسور) \xB7 ${a}`,
          fn: () => {
           Math.abs(o.speed) < 2.5 ? t.exitVehicle() : t.ui.toast("اول توقف کن", "warn");
          },
         };
     }
     return null;
    }
    let s = [{ ...this.platConsolePos(), id: "plat" }, ...B0];
    for (let o of s) {
     if (Math.hypot(e.x - o.x, e.z - o.z) > 3.3 || Math.abs(i - o.y) > 3.5) continue;
     if (this.dir !== 0) return { text: this.statusText(), fn: null };
     let a = o.id === "plat" || (o.id === "hall" && this.atBottom) || (o.id === "summit" && this.atTop);
     return o.id === "plat"
      ? {
         text: `<kbd>E</kbd> آسانسور: ${this.atBottom ? "رفتن به قلهٔ کوه" : this.atTop ? "بازگشت به سالن" : "ادامه"}`,
         fn: () => this.request(0),
        }
      : a
        ? {
           text: `<kbd>E</kbd> آسانسور: ${this.atBottom ? "رفتن به قلهٔ کوه" : "بازگشت به سالن"}`,
           fn: () => this.request(o.id === "hall" ? 1 : -1),
          }
        : {
           text: `<kbd>E</kbd> فراخوانی آسانسور به ${o.label}`,
           fn: () => this.request(o.id === "hall" ? -1 : 1),
          };
    }
    return null;
   }
   keyPress() {
    let t = this.game,
     e = t.driving ? { x: t.driving.pos.x, z: t.driving.pos.z, y: t.driving.y } : { x: t.player.pos.x, z: t.player.pos.z, y: t.player.y };
    return this.onPlatform(e.x, e.z, e.y)
     ? this.request(0)
     : (t.ui.toast(
        "برای استفاده از آسانسور روی سکو بایست و L را بزن",
        "warn",
       ),
       !1);
   }
   locks(t) {
    return this.dir !== 0 && this.onPlatform(t.pos.x, t.pos.z, t.y);
   }
  };
 var Zc = 4.2,
  Gy = -12e3,
  tf = Zc / 3e4,
  Kc = class {
   constructor(t, e, i, n = 0.25) {
    ((this.canvas = Oi(t, e)),
     (this.ctx = this.canvas.getContext("2d")),
     (this.tex = new vi(this.canvas)),
     (this.tex.colorSpace = ke),
     (this.mat = new Zt({ map: this.tex, toneMapped: !1 })),
     (this.drawFn = i),
     (this.interval = n),
     (this.acc = 1e9),
     (this.w = t),
     (this.h = e));
   }
   update(t, e) {
    ((this.acc += t),
     !(this.acc < this.interval) && ((this.acc = 0), this.drawFn(this.ctx, this.w, this.h, e), (this.tex.needsUpdate = !0)));
   }
  },
  ef = class {
   constructor(t) {
    ((this.game = t),
     (this.scene = t.scene),
     (this.group = new kt()),
     this.scene.add(this.group),
     (this.solids = []),
     (this.lamps = []),
     (this.doors = []),
     (this.screens = []),
     (this.decoMissiles = []),
     (this.poolLights = []),
     (this.assigned = new Map()),
     (this.time = 0),
     (this.deskText = [
      "ماموریتی دریافت نشده",
      "برای دریافت ماموریت [E] را بزن",
     ]),
     (this.holoMarkers = []),
     (this.missionHolo = []));
    let e = t.q.pool;
    for (let i = 0; i < e; i++) {
     let n = new Es(16773341, 0, 70, 2);
     ((n.castShadow = !1), this.scene.add(n), this.poolLights.push(n));
    }
    this.tmpV = new R();
   }
   build() {
    ((this.under = By(this)), (this.surface = Hy(this)), (this.lift = new Qu(this)));
   }
   addLamp(t, e, i) {
    this.lamps.push(new R(t, e, i));
   }
   solid(t, e, i, n, s = "") {
    let o = { x0: Math.min(t, e), x1: Math.max(t, e), z0: Math.min(i, n), z1: Math.max(i, n), tag: s, enabled: !0 };
    return (this.solids.push(o), o);
   }
   collide(t, e, yy) {
    let i = !1,
     lv = yy !== void 0 && yy < -20 && axInBox(t.x,t.z) ? 2 : 0;
    for (let n of this.solids) {
     if (!n.enabled || (n.lv | 0) !== lv || t.x < n.x0 - e || t.x > n.x1 + e || t.z < n.z0 - e || t.z > n.z1 + e) continue;
     let s = Dt(t.x, n.x0, n.x1),
      o = Dt(t.z, n.z0, n.z1),
      a = t.x - s,
      l = t.z - o,
      c = a * a + l * l;
     if (c < e * e) {
      if (c > 1e-8) {
       let h = Math.sqrt(c),
        d = e - h;
       ((t.x += (a / h) * d), (t.z += (l / h) * d));
      } else {
       let h = t.x - n.x0,
        d = n.x1 - t.x,
        p = t.z - n.z0,
        f = n.z1 - t.z,
        u = Math.min(h, d, p, f);
       u === h ? (t.x = n.x0 - e) : u === d ? (t.x = n.x1 + e) : u === p ? (t.z = n.z0 - e) : (t.z = n.z1 + e);
      }
      i = !0;
     }
    }
    return i;
   }
   raySolids(t, e, i, n, yy) {
    let s = 1,
     lv = yy !== void 0 && yy < -20 && axInBox(t,e) ? 2 : 0;
    for (let o of this.solids) {
     if (!o.enabled || (o.lv | 0) !== lv || o.tag === "low") continue;
     let a = 0,
      l = 1;
     for (let [c, h, d, p] of [
      [t, i, o.x0, o.x1],
      [e, n, o.z0, o.z1],
     ]) {
      if (Math.abs(h) < 1e-9) {
       if (c < d || c > p) {
        a = 2;
        break;
       }
       continue;
      }
      let f = (d - c) / h,
       u = (p - c) / h;
      if (f > u) {
       let x = f;
       ((f = u), (u = x));
      }
      if (((a = Math.max(a, f)), (l = Math.min(l, u)), a > l)) {
       a = 2;
       break;
      }
     }
     a <= 1 && a < s && (s = a);
    }
    return s;
   }
   insideFactor(t) {
    {
     let q = AXInside(t.x, t.y, t.z);
     if (q !== null) return q;
    }
    if (Vu(t.x, t.z, 4)) return 1 - Ue(ot.topY - 17, ot.topY - 4, t.y);
    let e = oe(t.x, t.z);
    return t.y > e - 2.2 || (t.z > -80 && Math.abs(t.x) < 12) ? 0 : Ue(-82, -102, t.z);
   }
   addDoor(t) {
    let e = [];
    for (let s of [-1, 1]) {
     let o = new kt(),
      a = t.width / 2 + 0.15,
      l = new ht(Ps(a, t.height, t.thick, 3), t.mat);
     ((l.castShadow = !0), o.add(l));
     let c = new ht(Ps(a, 0.7, t.thick + 0.06, 1), w.hazard);
     ((c.position.y = -t.height / 2 + 0.5), o.add(c));
     let h = c.clone();
     ((h.position.y = t.height / 2 - 0.5), o.add(h));
     let d = new ht(new re(0.2, t.height, t.thick + 0.08), w.steel);
     ((d.position.x = -s * (a / 2 - 0.1)), o.add(d));
     let p = new ht(new re(0.15, t.height - 1.6, t.thick + 0.12), w.steelDark);
     ((p.position.x = s * a * 0.18),
      o.add(p),
      o.position.set(s * (t.width / 4 + 0.07), t.ly + t.height / 2, t.lz),
      t.parent.add(o),
      e.push({ g: o, closedX: o.position.x, sx: s }));
    }
    if (t.label) {
     let s = new ht(new Qt(t.width * 0.55, t.width * 0.55 * 0.25), new Zt({ map: on(t.label, "", 1024, 256, "#7a1d14"), toneMapped: !1 }));
     (s.position.set(0, t.ly + t.height + 0.6, t.lz - t.thick / 2 - 0.12), (s.rotation.y = Math.PI), t.parent.add(s));
     let o = s.clone();
     ((o.position.z = t.lz + t.thick / 2 + 0.12), (o.rotation.y = 0), t.parent.add(o));
    }
    let i = this.solid(-t.hw, t.hw, t.solidZ[0], t.solidZ[1], "door"),
     n = { ...t, leaves: e, frac: 0, solid: i, openWidth: t.width / 2 + 0.2, center: new R(t.wx, t.wy, t.wz) };
    return (this.doors.push(n), n);
   }
   makeScreens() {
    let t=new Kc(3072,532,bigScreen,.23),
     e = [0, 1, 2].map(
      (n) =>
       new Kc(
        256,
        154,
        (s, o, a, l) => {
         if (
          ((s.fillStyle = "#041018"), s.fillRect(0, 0, o, a), (s.strokeStyle = n === 1 ? "#ffb84a" : "#4af0ff"), (s.lineWidth = 2), n === 0)
         ) {
          s.beginPath();
          for (let c = 0; c < o; c += 4) {
           let h = a / 2 + Math.sin(c * 0.07 + l * 2) * 36 * Math.sin(c * 0.013 + l);
           c ? s.lineTo(c, h) : s.moveTo(c, h);
          }
          s.stroke();
         } else if (n === 1)
          for (let c = 0; c < 8; c++) {
           s.fillStyle = "#ffb84a";
           let h = 18 + ((c * 53 + Math.floor(l * 3)) % 140);
           s.fillRect(14, 14 + c * 16, h, 8);
          }
         else
          (s.beginPath(),
           s.arc(o / 2, a / 2, 56, 0, 7),
           s.stroke(),
           s.beginPath(),
           s.moveTo(o / 2, a / 2),
           s.lineTo(o / 2 + Math.cos(l * 2) * 56, a / 2 + Math.sin(l * 2) * 56),
           s.stroke());
        },
        0.3,
       ),
     ),
     i = new Kc(
      512,
      214,
      (n, s, o) => {
       ((n.fillStyle = "#05131c"),
        n.fillRect(0, 0, s, o),
        (n.strokeStyle = "#4af0ff"),
        (n.lineWidth = 3),
        n.strokeRect(4, 4, s - 8, o - 8),
        (n.direction = "rtl"),
        (n.textAlign = "center"),
        (n.textBaseline = "middle"),
        (n.fillStyle = "#ffd36a"),
        (n.font = "800 38px Vazirmatn, sans-serif"),
        n.fillText(
         tx("ایستگاه دریافت ماموریت"),
         s / 2,
         40,
        ),
        (n.fillStyle = "#e8f6ff"),
        (n.font = "600 30px Vazirmatn, sans-serif"),
        (this.deskText || []).forEach((a, l) => n.fillText(tx(a), s / 2, 100 + l * 46, s-42)));
      },
      0.5,
     );
    return (this.screens.push(t, ...e, i), (this.deskScr = i), { bigMat: t.mat, deskMats: e.map((n) => n.mat), deskScreenMat: i.mat });
   }
   setDeskText(t) {
    ((this.deskText = t), this.deskScr && (this.deskScr.acc = 1e9));
   }
   makeHologram() {
    let t = new kt(),
     e = 512,
     i = Oi(e),
     n = i.getContext("2d"),
     s = 6;
    for (let h = 0; h < e; h += s)
     for (let d = 0; d < e; d += s) {
      let p = (d / e) * 2 - 1,
       f = (h / e) * 2 - 1;
      if (p * p + f * f > 1) continue;
      let u = (p * Zc) / tf,
       x = (f * Zc) / tf + Gy,
       m = oe(u, x),
       g = Dt(m / 420, 0, 1);
      ((n.fillStyle = `rgba(${40 + g * 60},${150 + g * 90},${200 + g * 55},${0.25 + g * 0.5})`), n.fillRect(d, h, s, s));
     }
    ((n.strokeStyle = "rgba(90,230,255,0.55)"), (n.lineWidth = 1.5));
    for (let h = 1; h <= 5; h++) (n.beginPath(), n.arc(e / 2, e / 2, (e / 2) * (h / 5) - 2, 0, 7), n.stroke());
    for (let h = 0; h < 12; h++)
     (n.beginPath(),
      n.moveTo(e / 2, e / 2),
      n.lineTo(e / 2 + (Math.cos((h * Math.PI) / 6) * e) / 2, e / 2 + (Math.sin((h * Math.PI) / 6) * e) / 2),
      n.stroke());
    let o = new vi(i);
    o.colorSpace = ke;
    let a = new ht(
     new Vn(Zc, 48),
     new Zt({ map: o, transparent: !0, opacity: 0.95, blending: _i, depthWrite: !1, toneMapped: !1, side: qe }),
    );
    ((a.rotation.x = -Math.PI / 2), t.add(a));
    let l = new ht(new Tn(Zc, 0.04, 8, 64), new Zt({ color: new ut(0.3, 0.9, 1), toneMapped: !1 }));
    ((l.rotation.x = Math.PI / 2), t.add(l));
    let c = (h, d, p, f = 1.6) => {
     let u = new ht(
      new Jt(0.05, 0.05, f, 6),
      new Zt({ color: p, transparent: !0, opacity: 0.9, blending: _i, depthWrite: !1, toneMapped: !1 }),
     );
     u.position.set(h * tf, f / 2, (d - Gy) * tf);
     let x = new ht(new Be(0.12, 10, 8), new Zt({ color: p, toneMapped: !1 }));
     return ((x.position.y = f / 2), u.add(x), t.add(u), u);
    };
    this.baseMarker = c(0, 0, new ut(0.2, 1, 0.5), 1);
    for (let h of Object.keys(gi)) {
     let d = gi[h],
      p = c(d.x, d.z, new ut(1, 0.45, 0.15), 0.9);
     ((p.userData.key = h), this.holoMarkers.push(p));
    }
    return ((this.holoGroup = t), (this.holoRing = l), (this.holoDisc = a), t);
   }
   setMissionHolo(t) {
    this.missionHolo = t || [];
   }
   update(t, e, i, n) {
    this.time += t;
    for (let o of this.doors) {
     let a = !1;
     for (let d of e) {
      let p = d.x - o.center.x,
       f = d.z - o.center.z;
      if (p * p + f * f < o.trigger * o.trigger && Math.abs((d.y ?? o.center.y) - o.center.y) < 14) {
       a = !0;
       break;
      }
     }
     let l = a ? 1 : 0,
      c = a ? 0.7 : 0.35;
     o.frac += Dt(l - o.frac, -c * t, c * t);
     let h = o.frac * o.frac * (3 - 2 * o.frac);
     for (let d of o.leaves) d.g.position.x = d.closedX + d.sx * h * (o.width / 2 + 0.1);
     o.solid.enabled = o.frac < 0.55;
    }
    let s = this.poolLights.length;
    if (s) {
     let o = this.lamps
       .map((c, h) => [i.distanceToSquared(c), h])
       .sort((c, h) => c[0] - h[0])
       .slice(0, s),
      a = new Set(o.map((c) => c[1]));
     for (let [c, h] of [...this.assigned]) a.has(c) || (this.assigned.delete(c), (this.poolLights[h].userData.busy = !1));
     for (let [, c] of o) {
      if (this.assigned.has(c)) continue;
      let h = this.poolLights.findIndex((d) => !d.userData.busy);
      if (h < 0) break;
      (this.assigned.set(c, h), (this.poolLights[h].userData.busy = !0), this.poolLights[h].position.copy(this.lamps[c]));
     }
     for(let c of this.poolLights){
       const z=c.position.z
       const tunnel=z>-218&&z<-74
       const command=z<-352
       const luminance=tunnel?52:command?236:650
       const falloff=Dt((38-c.position.distanceTo(i))/13,0,1)
       c.color.set(tunnel?0xffe3bc:command&&c.position.x>0?0xffcc9f:0xc4e1ff)
       c.distance=tunnel?16:34
       c.intensity=c.userData.busy?luminance*n*falloff:0
     }
    }
    if(i.z<-330 && i.y<0)for (let o of this.screens) o.update(t, this.time);
    if (this.holoGroup) {
     this.holoRing.rotation.z += t * 0.4;
     let o = 0.55 + 0.45 * Math.sin(this.time * 5);
     for (let a of this.holoMarkers) {
      let l = this.missionHolo.includes(a.userData.key);
      (a.material.color.setRGB(l ? 1 : 0.5, l ? 0.1 + 0.3 * o : 0.28, l ? 0.05 : 0.1), (a.scale.y = l ? 1 + o * 0.4 : 1));
     }
    }
   }
  };
 var cs = Si(777);
 function H0(r) {
  (r.box(w.concreteOut, 9, 0.8, 9, 0, 0.4, 0, 0, 4),
   r.cyl(w.paintGray, 1.5, 2.2, 9.5, 0, 5.4, 0, 12),
   r.box(w.paintGray, 3.4, 1.4, 3.4, 0, 10.4, 0),
   r.box(w.lampRed, 0.4, 0.4, 0.4, 0, 11.4, 0));
 }
 function G0() {
  let r = new kt(),
   t = new xi();
  t.box(w.paintWhite, 17, 8.5, 0.5, 0, 5.2, 0);
  for (let e = -3; e <= 3; e++) t.box(w.paintGray, 0.35, 8.6, 0.9, e * 2.4, 5.2, 0.5);
  for (let e = -1; e <= 1; e++) t.box(w.paintGray, 17.2, 0.3, 0.9, 0, 5.2 + e * 3.2, 0.5);
  return (
   t.box(w.paintGray, 1, 1, 2.6, 0, 5.2, 2.2),
   t.cyl(w.paintGray, 0.1, 0.1, 5.5, -1.2, 3, 1.5, 6, 0.4, 0, 0),
   t.box(w.paintGray, 2.4, 2.8, 2.4, 0, 1.4, -0.6),
   t.build(r),
   r
  );
 }
 function gE(r) {
  (r.cyl(w.concreteOut, 6.5, 7.2, 7, 0, 3.5, 0, 20),
   r.sphere(w.paintWhite, 8.6, 0, 9.5, 0, 28, 16),
   r.box(w.metalOutDark, 3, 4.2, 0.4, 0, 3, 7),
   r.cyl(w.paintGray, 0.12, 0.12, 5, 0, 18.5, 0, 6),
   r.box(w.lampRed, 0.35, 0.35, 0.35, 0, 21.2, 0));
 }
 function V0(r) {
  for (let t = 0; t < 3; t++) r.box(t % 2 ? w.camo : w.olive, 8.4, 3, 2.8, 0, 1.5, t * 3.1 - 3.1, 0, 3);
  (r.box(w.paintGray, 8.8, 0.3, 9.4, 0, 3.1, 0),
   r.cyl(w.black, 0.1, 0.1, 6, 3, 6, 2, 5),
   r.box(w.glassOut, 0.1, 0.8, 1.6, 4.25, 1.9, -3.1));
 }
 function xE(r) {
  (r.box(w.olive, 5.5, 2.4, 2.4, 0, 1.2, 0, 0, 3),
   r.cyl(w.black, 0.2, 0.2, 2.2, 2.3, 3.4, 0.6, 6),
   r.box(w.paintGray, 1.4, 1.8, 1.6, 4, 0.9, 0));
 }
 function jc(r, t = 28) {
  r.cyl(w.metalOutDark, 0.18, 0.45, t, 0, t / 2, 0, 6);
  for (let e of [0, 2.1, 4.2])
   r.cyl(
    w.black,
    0.03,
    0.03,
    t * 1.15,
    Math.cos(e) * t * 0.28,
    t / 2,
    Math.sin(e) * t * 0.28,
    4,
    Math.sin(e) * 0.25,
    0,
    -Math.cos(e) * 0.25,
   );
  r.box(w.lampRed, 0.3, 0.3, 0.3, 0, t + 0.2, 0);
 }
 function yE(r) {
  (r.box(w.olive, 3, 1.4, 8.8, 0, 1.6, -0.5, 0, 3),
   r.box(w.olive, 3, 2, 2.4, 0, 2.1, 4.6, 0, 3),
   r.box(w.glassOut, 2.6, 0.8, 0.08, 0, 2.5, 5.8));
  for (let t of [-4, -1.8, 1.4, 3.8]) for (let e of [-1, 1]) r.cyl(w.rubber, 0.78, 0.78, 0.6, e * 1.5, 0.78, t, 12, 0, 0, Math.PI / 2);
  (r.box(w.olive, 3, 0.4, 3.5, 0, 2.5, -2.8), r.box(w.metalOutDark, 2.4, 0.5, 1.4, 0, 2.55, -3.2));
  for (let t of [-1, 1]) r.cyl(w.paintGray, 0.14, 0.14, 1.6, t * 1.7, 0.9, -4.6, 6);
 }
 function vE(r) {
  for (let t of [-1, 1])
   for (let e of [0, 1])
    (r.box(w.paintGray, 0.95, 0.95, 7.4, t * 0.55, e * 1.05 + 0.55, 3.7, 0, 2),
     r.box(w.black, 0.8, 0.8, 0.12, t * 0.55, e * 1.05 + 0.55, 7.42),
     r.box(w.paintWhite, 0.97, 0.97, 0.35, t * 0.55, e * 1.05 + 0.55, 6.4));
  (r.box(w.olive, 2.4, 0.3, 6.4, 0, -0.1, 3.2, 0, 3), r.box(w.metalOutDark, 0.5, 0.5, 0.9, 0, -0.3, 0.1));
 }
 function nf(r, t, e, i, n = 0) {
  let s = new kt(),
   o = new xi();
  (yE(o), o.build(s));
  let a = new kt();
  a.position.set(0, 2.95, -3.2);
  let l = new kt();
  a.add(l);
  let c = new xi();
  (vE(c), c.build(l));
  let h = new we();
  (h.position.set(0, 1, 7.5), l.add(h), s.add(a), s.position.set(t, e, i), (s.rotation.y = n), r.add(s));
  let d = { yaw: a, pitch: l, tip: h, raised: 0, recoil: 0, az: 0 };
  return ((l.rotation.x = -0.05), { group: s, rack: d });
 }
 function Vy(r) {
  (r.box(w.olive, 3, 1.4, 8.8, 0, 1.6, -0.5, 0, 3),
   r.box(w.olive, 3, 2, 2.4, 0, 2.1, 4.6, 0, 3),
   r.box(w.glassOut, 2.6, 0.8, 0.08, 0, 2.5, 5.8));
  for (let t of [-4, -1.8, 1.4, 3.8]) for (let e of [-1, 1]) r.cyl(w.rubber, 0.78, 0.78, 0.6, e * 1.5, 0.78, t, 12, 0, 0, Math.PI / 2);
  (r.box(w.paintGray, 1.4, 5, 1.4, 0, 5, -2.5),
   r.box(w.paintGray, 2.2, 0.8, 2.2, 0, 7.5, -2.5),
   r.cyl(w.paintGray, 1, 1, 0.3, 3.2, 6.5, 0, 14, Math.PI / 2),
   r.box(w.lampRed, 0.3, 0.3, 0.3, 0, 7.9, -2.5));
 }
 function _E(r) {
  (r.box(w.paintWhite, 6.2, 4.2, 0.5, 0, 0, 0, 0, 2, -0.18),
   r.box(w.black, 5.6, 3.6, 0.06, 0, 0, 0.3, 0, 2, -0.18),
   r.box(w.paintGray, 6.4, 0.25, 0.7, 0, 2.2, 0, 0, 2),
   r.box(w.paintGray, 0.9, 1.2, 1.4, 0, -0.2, -0.8));
 }
 function ME(r) {
  let n = new Jt(15, 15, 34, 24, 1, !0, Math.PI / 2, Math.PI);
  (n.rotateX(Math.PI / 2), n.scale(1, 11 / (30 / 2), 1));
  let s = n.attributes.uv;
  for (let o = 0; o < s.count; o++) s.setXY(o, s.getX(o) * 6, s.getY(o) * 3);
  (r.add(n, w.corrOut, r.mat4(0, 0, 0)),
   r.box(w.corrOut, 0.4, 11 * 0.9, 34, -30 / 2 + 0.2, 11 * 0.45, 0, 0, 4),
   r.box(w.corrOut, 0.4, 11 * 0.9, 34, 30 / 2 - 0.2, 11 * 0.45, 0, 0, 4),
   r.box(w.black, 28, 11 * 0.7, 0.3, 0, 11 * 0.35, 34 / 2 - 0.1),
   r.box(w.metalOutDark, 29, 0.5, 0.6, 0, 11 * 0.72, 34 / 2),
   r.box(w.concreteOut, 32, 0.3, 38, 0, 0.15, 0, 0, 6));
 }
 function bE(r) {
  (r.box(w.concreteOut, 4.4, 17, 4.4, 0, 8.5, 0, 0, 4),
   r.box(w.glassOut, 8.2, 3.2, 8.2, 0, 19, 0),
   r.box(w.metalOutDark, 9, 0.5, 9, 0, 17.2, 0),
   r.box(w.metalOutDark, 9, 0.5, 9, 0, 20.9, 0),
   r.cyl(w.black, 0.06, 0.06, 5, 2, 23.5, 2, 5),
   r.box(w.lampRed, 0.3, 0.3, 0.3, 2, 26.2, 2));
 }
 function W0(r) {
  for (let t = 0; t < 3; t++) {
   let e = (t - 1) * 17;
   (r.cyl(w.paintWhite, 7, 7, 10, e, 5, 0, 22),
    r.cyl(w.metalOutDark, 7.2, 7.2, 0.5, e, 10.2, 0, 22),
    r.box(w.metalOutDark, 0.5, 10, 1, e + 7.1, 5, 0));
  }
  (r.box(w.concreteOut, 56, 1.2, 1, 0, 0.6, 12, 0, 4),
   r.box(w.concreteOut, 56, 1.2, 1, 0, 0.6, -12, 0, 4),
   r.box(w.concreteOut, 1, 1.2, 24, 28, 0.6, 0, 0, 4),
   r.box(w.concreteOut, 1, 1.2, 24, -28, 0.6, 0, 0, 4));
 }
 function Wy(r, t = 30, e = 20, i = 6.5) {
  (r.box(w.concreteOut, t, i, e, 0, i / 2, 0, 0, 4),
   r.box(w.sandbag, t + 12, i * 0.55, e + 10, 0, i * 0.5, -1, 0, 6),
   r.box(w.sandbag, t + 3, i * 0.45, e + 3, 0, i * 1, -2, 0, 6),
   r.box(w.black, 8, 4.6, 0.4, 0, 2.3, e / 2 + 0.1),
   r.cyl(w.metalOutDark, 0.15, 0.2, 14, t * 0.32, i + 7, -e * 0.2, 6),
   r.box(w.lampRed, 0.3, 0.3, 0.3, t * 0.32, i + 14.2, -e * 0.2));
 }
 function SE(r) {
  (r.box(w.concreteOut, 28, 0.7, 28, 0, 0.35, 0, 0, 5),
   r.cyl(w.metalOutDark, 10.8, 10.8, 0.5, 0, 0.9, 0, 32),
   r.cyl(w.black, 9.6, 9.6, 0.3, 0, 1.1, 0, 32),
   r.box(w.paintGray, 9.2, 0.5, 18.6, -4.7, 1.4, 0, 0, 2),
   r.box(w.paintGray, 9.2, 0.5, 18.6, 4.7, 1.4, 0, 0, 2),
   r.box(w.hazardOut, 0.6, 0.52, 18.8, 0, 1.41, 0, 0, 1));
  for (let t of [-1, 1]) for (let e of [-1, 1]) r.box(w.concreteOut, 1.8, 1.8, 1.8, t * 12.4, 1, e * 12.4, 0, 2);
  (r.cyl(w.metalOutDark, 0.18, 0.24, 9, 11.5, 4.5, 0, 6), r.box(w.lampRed, 0.3, 0.3, 0.3, 11.5, 9.1, 0));
 }
 function EE(r) {
  for (let t = -1; t <= 1; t++) {
   let e = t * 22,
    i = new Jt(8, 8, 18, 18, 1, !1, -Math.PI / 2, Math.PI);
   (i.rotateX(Math.PI / 2),
    i.scale(1, 0.62, 1),
    r.add(i, w.sandbag, r.mat4(e, 0, 0)),
    r.box(w.concreteOut, 12, 5, 0.6, e, 2.5, 9.2, 0, 4),
    r.box(w.black, 6, 3.6, 0.2, e, 1.8, 9.55),
    r.box(w.sandbag, 18, 4, 20, e, 2, 0, 0, 6));
  }
  (r.box(w.crate, 3, 2, 3, -10, 1, 16), r.box(w.crateTan, 3, 2, 3, 12, 1, 17), r.box(w.crate, 3, 2, 3, 14, 3, 17));
 }
 function wE(r) {
  (r.box(w.corrOutTan, 26, 3.8, 8, 0, 1.9, 0, 0, 4), r.box(w.metalOutDark, 27, 0.3, 9, 0, 4, 0));
  for (let t = -5; t <= 5; t++) r.box(w.glassOut, 1.2, 1, 0.1, t * 2.2, 2.4, 4.05);
  r.box(w.black, 1.5, 2.4, 0.1, 12, 1.2, 4.05);
 }
 function AE(r) {
  r.box(w.camo, 3.4, 1, 7, 0, 1.2, 0, 0, 3);
  for (let t of [-1, 1]) r.box(w.black, 0.7, 1.1, 7.6, t * 1.85, 0.75, 0);
  (r.box(w.camo, 2.6, 0.9, 3.2, 0, 2.2, -0.4, 0, 3), r.cyl(w.metalOutDark, 0.17, 0.17, 5.2, 0, 2.3, 3, 8, Math.PI / 2));
 }
 function Jc(r, t = w.camo) {
  (r.box(t, 2.6, 2.6, 6.3, 0, 1.9, -0.6, 0, 3), r.box(t, 2.6, 2, 2.2, 0, 1.5, 3.6, 0, 3));
  for (let e of [-2.8, 0.2, 3.4]) for (let i of [-1, 1]) r.cyl(w.rubber, 0.55, 0.55, 0.45, i * 1.3, 0.55, e, 12, 0, 0, Math.PI / 2);
 }
 function Xy(r) {
  (r.box(w.camoDark, 3.8, 0.12, 9, -1.55, 2.1, 0, 0, 3, 0, 0.72),
   r.box(w.camoDark, 3.8, 0.12, 9, 1.55, 2.1, 0, 0, 3, 0, -0.72),
   r.box(w.camoDark, 0.1, 1.4, 9, -3, 0.7, 0, 0, 3),
   r.box(w.camoDark, 0.1, 1.4, 9, 3, 0.7, 0, 0, 3));
 }
 var X0 = class {
   constructor(t, e, i) {
    (Object.assign(this, e),
     (this.mgr = t),
     (this.group = i),
     (this.maxHp = e.hp),
     (this.hp = e.hp),
     (this.destroyed = !1),
     (this.burning = !1),
     (this.wreck = null));
   }
   makeWreck() {
    let t = new kt(),
     e = Math.round(4 + this.size * 0.5),
     i = [w.black, w.rustRed, w.metalOutDark];
    for (let n = 0; n < e; n++) {
     let s = this.size * (0.15 + cs() * 0.3),
      o = new ht(new re(s * (0.6 + cs()), s * (0.3 + cs() * 0.6), s * (0.6 + cs())), i[n % 3]);
     (o.position.set((cs() - 0.5) * this.size * 1.1, s * 0.25, (cs() - 0.5) * this.size * 1.1),
      o.rotation.set((cs() - 0.5) * 0.7, cs() * 6, (cs() - 0.5) * 0.7),
      (o.castShadow = !0),
      t.add(o));
    }
    (t.position.set(this.x, this.y, this.z), (t.visible = !1), this.mgr.game.scene.add(t), (this.wreck = t));
   }
   applyDamage(t) {
    this.destroyed ||
     ((this.hp -= t),
     this.hp <= 0
      ? this.destroy()
      : !this.burning &&
        this.hp < this.maxHp * 0.7 &&
        ((this.burning = !0), this.mgr.game.fx.burn(this.x, this.y + 1, this.z, Math.min(1.6, 0.5 + this.size / 24), 60)));
   }
   destroy() {
    if (this.destroyed) return;
    this.destroyed = !0;
    let t = this.mgr.game.fx;
    if ((this.group && (this.group.visible = !1), !this.wreck && !this.invisible && this.makeWreck(), this.wreck)) {
     let i = oe(this.x, this.z);
     ((this.wreck.position.y = i < this.y - 0.5 ? i + 0.2 : this.y), (this.wreck.visible = !0));
    }
    (t.burn(this.x, this.y + 1, this.z, Math.min(2.2, 0.7 + this.size / 20), 140, this.size >= 8 || !!this.objective),
     t.debris(this.x, this.y, this.z, Math.round(10 + this.size * 0.8), 30 + this.size * 0.6, Math.max(0.6, this.size * 0.07)));
    let e = oe(this.x, this.z) < this.y - 0.5;
    if (
      (e || t.addDecal(this.x, this.z, this.size * 0.9, { y: this.y, color: 1972244, opacity: 0.85 }),
     this.mgr.game.onTargetDestroyed && this.mgr.game.onTargetDestroyed(this),
     this.volatile)
    ) {
     let i = this.mgr.game;
     this.mgr.later(0.35 + cs() * 0.5, () => {
      (t.secondary(this.x, this.y, this.z, this.volScale || 0.55),
       this.mgr.damageArea(this.x, this.y, this.z, 34 * (this.volScale || 0.55) * 1.5, 80, this.id));
     });
    }
   }
   reset() {
    ((this.hp = this.maxHp),
     (this.destroyed = !1),
     (this.burning = !1),
     (this._warned = !1),
     this.group && (this.group.visible = !0),
     this.wreck && (this.wreck.visible = !1));
   }
  },
  sf = class {
   constructor(t) {
    ((this.game = t),
     (this.byId = new Map()),
     (this.list = []),
     (this.spinners = []),
     (this.timers = []),
     (this.root = new kt()),
     t.scene.add(this.root),
     this.build());
   }
   later(t, e) {
    this.timers.push({ t, fn: e });
   }
   place(t, e, i, n, s, o, ...a) {
    let l = new xi();
    o(l, ...a);
    let c = new kt();
    return (l.build(c), c.position.set(e, i, n), (c.rotation.y = s || 0), t.add(c), c);
   }
   mkAntenna(t, e, i, n, s = 1) {
    let o = new kt();
    o.position.set(e, i, n);
    let a = new xi();
    return (_E(a), a.build(o), t.add(o), (t.userData.antenna = o), this.spinners.push({ g: o, speed: s }), o);
   }
   add(t, e) {
    let i = new X0(this, t, e);
    return (this.byId.set(t.id, i), this.list.push(i), i);
   }
   build() {
    let t = this.root,
     e = new xi(),
     i = gi,
     n = Fu,
     s = this.game.lamps,
     o = (a, l, c, h, d, p = {}) => s.add(a + h, l + d, { y: c, h: 11, ax: a + h * 0.4, az: l + d * 0.4, r: 26, ...p });
    {
     let a = i.radar,
      l = n.radar,
      c = a.x,
      h = a.z,
      d = this.place(t, c, l, h, 0, H0),
      p = G0();
     (p.position.set(0, 10.4, 0),
      d.add(p),
      this.spinners.push({ g: p, speed: 0.9 }),
      this.add(
       {
        id: "radar_main",
        name: "رادار هشدار اولیه",
        kind: "radar",
        x: c,
        y: l,
        z: h,
        hp: 90,
        size: 14,
        objective: !0,
       },
       d,
      ));
     let f = this.place(t, c + 58, l, h + 36, 0, gE);
     this.add(
      {
       id: "radar_dome",
       name: "رادار گنبدی",
       kind: "radar",
       x: c + 58,
       y: l,
       z: h + 36,
       hp: 90,
       size: 14,
      },
      f,
     );
     let u = this.place(t, c - 48, l, h + 28, 0.2, V0);
     this.add(
      {
       id: "radar_cmd",
       name: "کابین فرماندهی رادار",
       kind: "cmd",
       x: c - 48,
       y: l,
       z: h + 28,
       hp: 70,
       size: 10,
      },
      u,
     );
     let x = this.place(t, c - 30, l, h - 44, 0.4, xE);
     this.add(
      {
       id: "radar_gen",
       name: "ژنراتور",
       kind: "gen",
       x: c - 30,
       y: l,
       z: h - 44,
       hp: 40,
       size: 6,
       volatile: !0,
       volScale: 0.35,
      },
      x,
     );
     for (let [m, g, y] of [
      [-80, -60, 28],
      [90, -40, 24],
     ])
      e.add && this.place(t, c + m, l, h + g, 0, jc, y);
     for (let m = 0; m < 3; m++) this.place(t, c + 30 + m * 6, l, h + 76, 0.1, Jc);
     for (let m = 0; m < 4; m++) this.place(t, c - 90 + m * 9, l, h + 80, 0.3, Xy);
     for (let [m, g] of [
      [-44, -34],
      [46, -30],
      [-40, 52],
      [52, 66],
     ])
      o(c, h, l, m, g);
    }
    {
     let a = i.sam,
      l = n.sam,
      c = a.x,
      h = a.z,
      d = this.place(t, c, l, h, 0, Vy);
     (this.mkAntenna(d, 0, 8.4, -2.5, 1.1),
      this.add(
       {
        id: "sam_fcr",
        name: "رادار کنترل آتش",
        kind: "radar",
        x: c,
        y: l,
        z: h,
        hp: 80,
        size: 12,
        objective: !0,
        fcr: !0,
        antenna: d.userData.antenna,
       },
       d,
      ),
      [-26, -9, 9, 26].forEach((f, u) => {
       let x = c + f,
        m = h + 60,
        g = nf(t, x, l, m, 0);
       this.add(
        {
         id: "sam_l" + (u + 1),
         name: `لانچر پدافند ${u + 1}`,
         kind: "sam",
         x,
         y: l,
         z: m,
         hp: 70,
         size: 10,
         objective: !0,
         volatile: !0,
         volScale: 0.3,
         racks: [g.rack],
        },
        g.group,
       );
      }));
     let p = this.place(t, c - 52, l, h + 4, 0.1, V0);
     this.add(
      {
       id: "sam_cmd",
       name: "کابین فرماندهی پدافند",
       kind: "cmd",
       x: c - 52,
       y: l,
       z: h + 4,
       hp: 60,
       size: 10,
      },
      p,
     );
     for (let f = 0; f < 3; f++) this.place(t, c - 70 + f * 22, l, h + 100, 0, Jc, w.olive);
     this.place(t, c + 60, l, h - 20, 0, jc, 22);
     for (let [f, u] of [
      [-46, 24],
      [44, 28],
      [-40, 92],
      [40, 96],
     ])
      o(c, h, l, f, u);
    }
    {
     let a = i.fort,
      l = n.fort,
      c = a.x,
      h = a.z,
      d = this.place(t, c, l, h, 0, Wy, 34, 22, 7);
     this.add(
      {
       id: "fort_cmd",
       name:
        "پناهگاه زیرزمینی فرماندهی",
       kind: "cmd",
       x: c,
       y: l,
       z: h,
       hp: 170,
       size: 30,
       objective: !0,
       buried: !0,
      },
      d,
     );
     let p = this.place(t, c - 120, l, h - 90, 0.5, H0),
      f = G0();
     (f.position.set(0, 10.4, 0),
      p.add(f),
      this.spinners.push({ g: f, speed: 1.1 }),
      this.add(
       {
        id: "fort_radar",
        name: "رادار منطقه",
        kind: "radar",
        x: c - 120,
        y: l,
        z: h - 90,
        hp: 90,
        size: 14,
        objective: !0,
       },
       p,
      ));
     let u = new kt();
     (u.position.set(c + 130, l, h - 80), t.add(u));
     let x = [];
     for (let y = 0; y < 2; y++) {
      let v = nf(u, y * 16 - 8, 0, 0, 0);
      x.push(v.rack);
     }
     (this.add(
      {
       id: "fort_sam",
       name: "پدافند منطقه",
       kind: "sam",
       x: c + 130,
       y: l,
       z: h - 80,
       hp: 90,
       size: 20,
       objective: !0,
       volatile: !0,
       volScale: 0.4,
       racks: x,
      },
      u,
     ),
      (f.userData.fcr = !0),
      (this.byId.get("fort_radar").fcr = !0),
      (this.byId.get("fort_radar").antenna = f));
     let m = this.place(t, c - 40, l, h + 150, 0, EE);
     this.add(
      {
       id: "fort_ammo",
       name: "انبار مهمات",
       kind: "ammo",
       x: c - 40,
       y: l,
       z: h + 150,
       hp: 120,
       size: 34,
       objective: !0,
       volatile: !0,
       volScale: 1.3,
      },
      m,
     );
     for (let y = 0; y < 4; y++) {
      let v = c + 90 + (y % 2) * 40,
       M = h + 70 + Math.floor(y / 2) * 22,
       S = this.place(t, v, l, M, 0, wE);
      this.add({ id: "barr_" + y, name: "پادگان", kind: "barracks", x: v, y: l, z: M, hp: 80, size: 18 }, S);
     }
     for (let y = 0; y < 5; y++) {
      let v = c - 130 + y * 11,
       M = h + 30 + (y % 2) * 9,
       S = this.place(t, v, l, M, 0.2, AE);
      this.add({ id: "tank_" + y, name: "تانک", kind: "tank", x: v, y: l, z: M, hp: 50, size: 7 }, S);
     }
     let g = this.place(t, c + 60, l, h + 190, 0, W0);
     this.add(
      {
       id: "fuel_fort",
       name: "مخازن سوخت",
       kind: "fuel",
       x: c + 60,
       y: l,
       z: h + 190,
       hp: 80,
       size: 30,
       volatile: !0,
       volScale: 0.9,
      },
      g,
     );
     for (let y = 0; y < 4; y++) this.place(t, c + 20 + y * 8, l, h - 40, 0, Jc, w.olive);
     this.place(t, c + 10, l, h - 110, 0, jc, 30);
     for (let [y, v] of [
      [-60, 40],
      [50, 36],
      [-120, -62],
      [130, -56],
      [0, 120],
      [70, 150],
      [-40, -50],
     ])
      o(c, h, l, y, v, { r: 30 });
    }
    {
     let a = i.silo,
      l = n.silo,
      c = a.x,
      h = a.z,
      d = this.place(t, c, l, h, 0, Wy, 38, 24, 7);
     (this.add(
      {
       id: "silo_cmd",
       name: "پناهگاه فرماندهی آذرخش",
       kind: "cmd",
       x: c,
       y: l,
       z: h,
       hp: 190,
       size: 32,
       objective: !0,
       buried: !0,
      },
      d,
     ),
      [
       [-130, 70],
       [130, 70],
       [0, 150],
      ].forEach(([x, m], g) => {
       let y = c + x,
        v = h + m,
        M = this.place(t, y, l, v, 0, SE);
       this.add(
        {
         id: "silo_" + (g + 1),
         name: `سیلوی موشک ${g + 1}`,
         kind: "silo",
         x: y,
         y: l,
         z: v,
         hp: 150,
         size: 18,
         objective: !0,
         buried: !0,
        },
        M,
       );
      }));
     let p = this.place(t, c - 150, l, h - 110, 0.5, H0),
      f = G0();
     (f.position.set(0, 10.4, 0),
      p.add(f),
      this.spinners.push({ g: f, speed: 1 }),
      this.add(
       {
        id: "silo_radar",
        name: "رادار آذرخش",
        kind: "radar",
        x: c - 150,
        y: l,
        z: h - 110,
        hp: 90,
        size: 14,
        objective: !0,
        fcr: !0,
        antenna: f,
       },
       p,
      ),
      (f.userData.fcr = !0),
      [
       [c + 120, h - 100, "silo_sam_a", "پدافند آذرخش الف"],
       [c + 170, h - 40, "silo_sam_b", "پدافند آذرخش ب"],
      ].forEach(([x, m, g, y]) => {
       let v = new kt();
       (v.position.set(x, l, m), t.add(v));
       let M = [];
       for (let S = 0; S < 2; S++) {
        let E = nf(v, S * 16 - 8, 0, 0, 0);
        M.push(E.rack);
       }
       this.add({ id: g, name: y, kind: "sam", x, y: l, z: m, hp: 90, size: 20, objective: !0, volatile: !0, volScale: 0.4, racks: M }, v);
      }));
     let u = this.place(t, c - 60, l, h + 200, 0, W0);
     this.add(
      {
       id: "silo_fuel",
       name: "مخازن سوخت موشک",
       kind: "fuel",
       x: c - 60,
       y: l,
       z: h + 200,
       hp: 80,
       size: 30,
       objective: !0,
       volatile: !0,
       volScale: 1.1,
      },
      u,
     );
     for (let x = 0; x < 3; x++) this.place(t, c - 30 + x * 9, l, h - 60, 0, Jc, w.olive);
     for (let x = 0; x < 4; x++) this.place(t, c + 60 + x * 9, l, h + 40, 0.3, Xy);
     this.place(t, c + 40, l, h - 160, 0, jc, 30);
     for (let [x, m] of [
      [-60, 30],
      [60, 24],
      [-130, 50],
      [130, 50],
      [0, 130],
      [-150, -90],
      [140, -80],
     ])
      o(c, h, l, x, m, { r: 30 });
    }
    for (let a of this.list) a.y = a.y ?? 0;
   }
   damageArea(t, e, i, n, s, o, a = "surf") {
    let l = [];
    for (let c of this.list) {
     if (c.destroyed || c.id === o) continue;
     let h = Math.hypot(c.x - t, c.z - i);
     if (h > n) continue;
     let d = Dt(1 - h / n, 0, 1),
      p = c.destroyed,
      f = c.buried ? (a === "deep" ? 1 : a === "pen" ? 0.3 : 0.08) : 1;
     (c.buried &&
      a !== "deep" &&
      !c._warned &&
      d > 0.3 &&
      ((c._warned = !0),
      this.game.ui.toast(
       `${c.name}: عمق زیاد است؛ بمب معمولی اثر ندارد — کلاهک سنگرشکن لازم است`,
       "warn",
       4600,
      )),
      c.applyDamage(s * d * 1.8 * f),
      !p && c.destroyed && l.push(c));
    }
    return l;
   }
   objectivesDone(t) {
    return t.every((e) => this.byId.get(e)?.destroyed);
   }
   update(t) {
    for (let e of this.spinners) {
     let i = e.g.userData.aim;
     if (i) {
      let n = e.g.parent,
       o = Math.atan2(i.x - (n.position.x + e.g.position.x), i.z - (n.position.z + e.g.position.z)) - n.rotation.y - e.g.rotation.y;
      ((o = Math.atan2(Math.sin(o), Math.cos(o))), (e.g.rotation.y += Dt(o, -3.2 * t, 3.2 * t)));
     } else e.g.rotation.y += e.speed * t;
    }
    for (let e = this.timers.length - 1; e >= 0; e--) {
     let i = this.timers[e];
     ((i.t -= t), i.t <= 0 && (this.timers.splice(e, 1), i.fn()));
    }
   }
   reset() {
    for (let t of this.list) t.reset();
    this.timers.length = 0;
   }
  };
 var Hi = {
  he: {
   name: "ترکشی-انفجاری",
   color: 14725152,
   radius: 52,
   dmg: 100,
   fire: [1, 0.62, 0.22],
   stealth: 1,
  },
  arm: { name: "ضدرادار", color: 3112920, radius: 38, dmg: 115, fire: [1, 0.7, 0.35], stealth: 0.3 },
  pen: {
   name: "نفوذی",
   color: 13646378,
   radius: 34,
   dmg: 150,
   fire: [1, 0.55, 0.18],
   stealth: 0.8,
  },
  tb: {
   name: "ترموباریک",
   color: 15921906,
   radius: 78,
   dmg: 95,
   fire: [1, 0.5, 0.15],
   stealth: 1,
  },
  bb: {
   name: "سنگرشکن نفوذگر",
   color: 9067052,
   radius: 44,
   dmg: 300,
   fire: [1, 0.5, 0.16],
   stealth: 0.7,
   delay: 2,
   deep: !0,
   heavy: !0,
  },
  cl: {
   name: "خوشه‌ای (بارانی)",
   color: 5941306,
   radius: 28,
   dmg: 70,
   fire: [1, 0.6, 0.2],
   stealth: 1,
   cluster: 52,
   sub: !0,
  },
 };
 Hi.drone = {
  name: "پهپاد انتحاری شاهد ۱۳۶",
  color: 13488332,
  radius: 17,
  dmg: 58,
  fire: [1, 0.6, 0.22],
  stealth: 0.5,
  drone: !0,
 };
 var RE = 10.8,
  Qc = 5.4;
 function rf(type="he"){return livery(type,Hi[type]||Hi.he,RE,Qc)}
 var qy = {
  normal: [
   [6100, 26.2],
   [12e3, 31.8],
   [2e4, 47.3],
   [28e3, 60.5],
   [36e3, 72.2],
   [44e3, 84.4],
  ],
  lofted: [
   [6100, 32.1],
   [12e3, 39.2],
   [2e4, 59.1],
   [28e3, 74.7],
   [36e3, 87.1],
   [44e3, 100.2],
  ],
  flat: [
   [6100, 21.7],
   [12e3, 26.8],
   [2e4, 41],
  ],
 };
 function nh(r, t = "normal") {
  let e = qy[t] || qy.normal;
  if (r <= e[0][0]) return e[0][1] * (0.55 + (0.45 * Math.max(0, r)) / e[0][0]);
  for (let s = 1; s < e.length; s++)
   if (r <= e[s][0]) {
    let o = e[s - 1],
     a = e[s];
    return o[1] + ((a[1] - o[1]) * (r - o[0])) / (a[0] - o[0]);
   }
  let i = e[e.length - 2],
   n = e[e.length - 1];
  return n[1] + ((n[1] - i[1]) / (n[0] - i[0])) * (r - n[0]);
 }
 var ih = (r) => 11 + r / 96.5,
  Ky = 440,
  jy = 96.5,
  CE = 2870,
  PE = 2150,
  th = 0.25;
 function $y(r, t) {
  let e = r.defense;
  return e.sites.map((i) => ({
   id: i.id,
   rx: i.radar.x,
   rz: i.radar.z,
   react: i.react,
   detK: i.detectK || 1,
   channels: i.channels,
   dead: e.disabled || i.radar.destroyed ? -1 : 1 / 0,
   radarId: i.radar.id,
   L: i.ls.filter((n) => !n.destroyed).map((n) => ({ a: n.sam.ammo, cd: n.sam.cd })),
   ints: e.ints.filter((n) => !n.dead && !n.spent && n.site === i).map((n) => ({ f: n.flight, end: t + Math.max(0.4, 2.3 - n.t) })),
   s: i,
  }));
 }
 function eh(r) {
  let t = r.ax - r.ox,
   e = r.az - r.oz,
   i = Math.hypot(t, e) || 1,
   n = {
    kind: r.kind,
    T: r.T,
    Tv: r.Tv != null ? r.Tv : r.T,
    ax: r.ax,
    az: r.az,
    ux: t / i,
    uz: e / i,
    vh: r.kind === "drone" ? jy : Ky,
    rd: r.kind === "drone" ? PE : CE * (r.stealth || 1),
    f: r.f || null,
    slot: r.slot || null,
    kills: r.kills || null,
    tr0: r.tr0 || null,
    ints: [],
   };
  return ((n.span = (n.rd * 1.4 + 600) / n.vh + 4), n);
 }
 function Yy(r, t, e) {
  let i = [],
   n = (s, o) => {
    for (let a of r.defense.sites) if (Math.hypot(a.radar.x - s, a.radar.z - o) < 45) return a.id;
    return null;
   };
  for (let s of r.flights) {
   if (s.done) continue;
   let o = s.kind === "drone",
    a;
   (o
    ? (a = s.t < 18 ? e - s.t + ih(s.d) : e + s.remaining / jy)
    : (a = s.t < 40 ? e - s.t + nh(s.d, s.profile) : e + Math.max(0.3, s.remaining / Ky)),
    !o && a < e && (a = e + 0.3));
   let l = {};
   for (let c of r.defense.sites) {
    let h = c.tracks.get(s);
    h && (l[c.id] = e - h.t);
   }
   i.push(
    eh({
     kind: o ? "drone" : "missile",
     T: a,
     Tv: !o && s.type === "cl" ? a - 2 : a,
     ax: s.target.x,
     az: s.target.z,
     ox: s.pos.x,
     oz: s.pos.z,
     stealth: s.wh.stealth,
     f: s,
     tr0: l,
     kills: !o && s.type !== "cl" ? n(s.target.x, s.target.z) : null,
    }),
   );
  }
  for (let s of r.dQ) {
   let o = s.s;
   if (!o.aim) continue;
   let a = o.v.pos,
    l = Math.hypot(o.aim.x - a.x, o.aim.z - a.z);
   i.push(eh({ kind: "drone", T: s.at + ih(l), ax: o.aim.x, az: o.aim.z, ox: a.x, oz: a.z, stealth: 0.5 }));
  }
  for (let s of r.launchQ) {
   let o = s.s;
   if (!o.aim) continue;
   let a = o.v.pos,
    l = Math.hypot(o.aim.x - a.x, o.aim.z - a.z);
   if (o.drone) {
    for (let h = 0; h < o.count; h++)
     i.push(eh({ kind: "drone", T: s.at + h * 2 + ih(l), ax: o.aim.x, az: o.aim.z, ox: a.x, oz: a.z, stealth: 0.5 }));
    continue;
   }
   let c = s.at + nh(l, o.profile);
   i.push(
    eh({
     kind: "missile",
     T: c,
     Tv: o.def.type === "cl" ? c - 2 : c,
     ax: o.aim.x,
     az: o.aim.z,
     ox: a.x,
     oz: a.z,
     stealth: Hi[o.def.type].stealth,
     kills: o.def.type !== "cl" ? n(o.aim.x, o.aim.z) : null,
    }),
   );
  }
  return i;
 }
 function Zy(r, t, e, i = 0, n = 0, s = 1 / 0, o = 0) {
  let a = r.map((f) => ({
    id: f.id,
    rx: f.rx,
    rz: f.rz,
    react: f.react,
    detK: f.detK,
    channels: f.channels,
    dead: f.dead,
    radarId: f.radarId,
    first: 1 / 0,
    L: f.L.map((u) => ({ a: u.a, cd: u.cd })),
    ints: f.ints.map((u) => ({ f: u.f, end: u.end, res: !1, until: 0, e: null })),
    trk: new Map(),
   })),
   l = t.map((f) => ({ ...f, dead: !1, done: !1, hit: !1, nInt: 0, ints: [], killT: null })),
   c = new Map();
  for (let f of l) f.f && c.set(f.f, f);
  for (let f of a) {
   for (let u of f.ints) ((u.e = c.get(u.f) || null), u.e && u.e.ints.push(u));
   for (let u of l) u.tr0 && u.tr0[f.id] != null && (f.trk.set(u, u.tr0[f.id]), u.tr0[f.id] < f.first && (f.first = u.tr0[f.id]));
  }
  let h = e;
  for (let f of l) h = Math.max(h, f.T);
  h = Math.min(h + 3, s);
  let d = 0,
   p = new Map(a.map((f, u) => [f.id, u]));
  for (let f = e; f <= h; f += th) {
   let u = !1,
    x = 1 / 0;
   for (let m of l) {
    if ((!m.hit && m.kills && m.T < x && (x = m.T), m.dead || m.done)) continue;
    let g = m.Tv - m.span;
    if (f >= g) {
     u = !0;
     break;
    }
    g < x && (x = g);
   }
   if (!u)
    for (let m of a) {
     for (let g of m.ints)
      if (!g.res) {
       u = !0;
       break;
      }
     if (u) break;
    }
   if (!u) {
    if (x > h) break;
    x > f + th && (f = Math.floor(x / th) * th);
   }
   for (let m of l)
    if ((!m.done && !m.dead && f >= m.Tv && (m.done = !0), !m.hit && f >= m.T && ((m.hit = !0), !m.dead && m.kills))) {
     let g = a[p.get(m.kills)];
     g && g.dead > m.T && (g.dead = m.T);
    }
   for (let m of a) {
    let g = 0;
    for (let y of m.ints)
     if (!y.res)
      if (f >= y.end) {
       y.res = !0;
       let v = y.e;
       v &&
        m.dead > y.end &&
        !v.dead &&
        y.end <= v.Tv + 0.3 &&
        ((d += i), d >= 1 ? ((d -= 1), (y.until = y.end + 1.6)) : ((v.dead = !0), (v.killT = y.end)));
      } else g++;
    for (let y of m.L) y.cd = Math.max(0, y.cd - th);
    if (!(f >= m.dead))
     for (let y of l) {
      if (y.dead || y.done || f < y.Tv - y.span) continue;
      let v = y.vh * (y.T - f),
       M = y.ax - y.ux * v,
       S = y.az - y.uz * v,
       E = Math.hypot(M - m.rx, S - m.rz),
       _ = m.trk.get(y);
      if (_ === void 0)
       if (E < y.rd * m.detK) (m.trk.set(y, f), (_ = f), f < m.first && (m.first = f));
       else continue;
      if (f - _ < m.react + (y.kind === "drone" ? n : 0)) continue;
      let b = 0;
      for (let U of y.ints) (!U.res || f < U.until) && b++;
      let P = y.kind === "drone" ? 1 : Ve.perTarget;
      if (b >= P) continue;
      let C = y.kind === "drone" ? E : E * 1.5;
      if (C < Ve.minR || C > Ve.maxR) continue;
      let I = 0;
      for (let U = 0; U < m.L.length; U++) {
       let F = m.L[U];
       if (g >= m.channels) break;
       if (F.a <= 0 || F.cd > 0 || (o && f < m.first + m.react + o * U)) continue;
       (F.a--, (F.cd = Ve.cool), g++, I++);
       let D = { f: null, e: y, end: f + 1.15 + E / (1400 + y.vh), res: !1, until: 0 };
       if ((m.ints.push(D), y.ints.push(D), y.nInt++, b + I >= P)) break;
      }
     }
   }
  }
  return l;
 }
 var of = class {
  constructor(t) {
   ((this.g = t),
    (this.on = !0),
    (this.run = null),
    (this.plan = []),
    (this.nextPlan = 0),
    (this.manualWarp = !1),
    (this.aw = !1),
    (this.hold = null),
    (this.notes = ""));
  }
  get busy() {
   return !!(this.run && this.run.pending.length);
  }
  reset() {
   ((this.run = null), (this.plan = []), (this.aw = !1), (this.manualWarp = !1), (this.hold = null));
  }
  cancel(t) {
   this.run && ((this.run = null), (this.plan = []), this.releaseWarp(), t && this.g.ui.toast(t, "warn", 3200));
  }
  releaseWarp() {
   this.aw && ((this.g.timeWarp = 1), (this.aw = !1));
  }
  usable(t) {
   let e = this.g;
   return !this.on || e.defense.disabled ? !1 : t.length > 0;
  }
  start(t) {
   let e = this.g,
    i = t.filter((o) => o.drone),
    n = t.filter((o) => !o.drone),
    s = this.run || (this.run = { pending: [], t0: e.st });
   e.launchSalvo(i);
   for (let o of n) s.pending.includes(o) || s.pending.push(o);
   ((this.nextPlan = 0),
    this.replan(),
    s.pending.length &&
     e.ui.radio(
      "هوش مصنوعی",
      i.length
       ? "پهپادها اول پرتاب می‌شوند؛ زمان شلیک هر موشک را خودم طوری تنظیم می‌کنم که بعد از تمام‌شدن مهمات پدافند برخورد کند."
       : "زمان شلیک موشک‌ها را طوری تنظیم می‌کنم که پدافند فرصت رهگیری نداشته باشد.",
      7e3,
     ));
  }
  replan() {
   let t = this.g,
    e = t.st,
    i = this.run;
   if (!i) return;
   i.pending = i.pending.filter((f) => !f.fired);
   let n = $y(t, e),
    s = Yy(t, n, e),
    o = [...i.pending].sort((f, u) => (f.def.type === "arm" ? 0 : 1) - (u.def.type === "arm" ? 0 : 1) || f.i - u.i),
    a = e;
   for (let f of s) f.kind === "drone" && (a = Math.max(a, f.T));
   let l = [],
    c = [];
   for (let f of o) {
    if (!f.aim) continue;
    let u = f.v.pos,
     x = Math.hypot(f.aim.x - u.x, f.aim.z - u.z),
     m = nh(x, f.profile),
     g = f.def.type,
     y = g !== "cl" ? t.defense.sites.find((O) => Math.hypot(O.radar.x - f.aim.x, O.radar.z - f.aim.z) < 45) : null,
     v = (O) =>
      eh({
       kind: "missile",
       T: O,
       Tv: g === "cl" ? O - 2 : O,
       ax: f.aim.x,
       az: f.aim.z,
       ox: u.x,
       oz: u.z,
       stealth: Hi[g].stealth,
       slot: f,
       kills: y ? y.id : null,
      }),
     M = (O, G = 0, V = 0, st = 0) => {
      let W = v(O),
       X = Zy(n, [...s, ...l, W], e, G, V, O + 0.5, st),
       j = X[X.length - 1];
      return { safe: !j.dead && j.nInt === 0, nInt: j.nInt, dead: j.dead };
     },
     S = [
      [0, 0, 0, 0],
      [-2, 0, 0, 0],
      [2, 0, 0, 0],
      [-1, 0, 0, 1],
      [1, 0.12, 1, 0],
      [0, 0.25, 1.8, 1.5],
      [1.5, 0.12, 0.5, 0.8],
     ],
     E = (O) => S.every(([G, V, st, W]) => M(O + G, V, st, W).safe),
     _ = e + m,
     b = Math.min(700, Math.max(20, a - e + 30)),
     P = null,
     C = 1e9,
     I = _,
     U = null;
    for (let O = _; O <= _ + b; O += 3) {
     let G = M(O);
     if (((G.nInt < C || (G.nInt === C && !G.dead)) && ((C = G.nInt), (I = O)), G.safe)) {
      U = O;
      break;
     }
    }
    if (U != null) {
     let O = U;
     for (let G = U - 1; G > U - 3 && G >= _ && M(G).safe; G -= 1) O = G;
     for (let G = O; G <= O + 45; G += 1)
      if (E(G)) {
       P = { T: G };
       break;
      }
    }
    let F = P ? P.T : I,
     D = !!P;
    (l.push(v(F)), c.push({ slot: f, T: F, tL: F - m, eta: m, safe: D }));
   }
   this.plan = c;
   let h = t.slots.map((f) => f.aim).filter(Boolean),
    d = 0,
    p = 0;
   for (let f of t.defense.sites)
    if (!(!t.defense.siteAlive(f) || !h.some((u) => Math.hypot(u.x - f.radar.x, u.z - f.radar.z) < 3500)))
     for (let u of f.ls) u.destroyed || ((d += u.sam.ammo), (p += u.racks.length * Ve.ammoPerRack + (t.defense.alert >= 3 ? 1 : 0)));
   ((this.ammo = d), (this.ammo0 = p));
  }
  update(t) {
   let e = this.g,
    i = this.run;
   if (!i) return;
   if (((i.pending = i.pending.filter((s) => !s.fired)), !i.pending.length)) {
    ((this.run = null), (this.plan = []), this.releaseWarp());
    return;
   }
   if (e.st >= this.nextPlan) {
    this.replan();
    let s = Math.min(...this.plan.map((o) => o.tL - e.st), 1e9);
    this.nextPlan = e.st + (s > 25 ? 4 : s > 8 ? 2 : 0.6);
   }
   let n = 1e9;
   this.hold = null;
   for (let s of this.plan) {
    let o = s.tL - e.st;
    if (o <= 0.02) {
     let a = s.slot;
     if (!e.driving && Math.hypot(e.player.pos.x - a.v.pos.x, e.player.pos.z - a.v.pos.z) < 46) {
      this.hold = a;
      continue;
     }
     (e.ui.toast(
      `هوش مصنوعی: لانچر ${ct(a.i + 1)} شلیک شد — برخورد پیش‌بینی‌شده ${ct(Math.round(s.T - e.st))} ثانیهٔ دیگر`,
      "warn",
      4200,
     ),
      e.launch(a),
      (a.aiLaunchT = e.st),
      (this.nextPlan = 0));
    } else n = Math.min(n, o);
   }
   if (!this.manualWarp) {
    let s = n > 9 && !e.countdown ? 4 : 1;
    s > 1 && e.timeWarp === 1
     ? ((e.timeWarp = 4), (this.aw = !0))
     : s === 1 && this.aw && e.timeWarp > 1 && ((e.timeWarp = 1), (this.aw = !1));
   }
  }
  predict() {
   let t = this.g,
    e = t.st,
    i = $y(t, e),
    n = Yy(t, i, e);
   return Zy(i, n, e).map((o) => ({
    k: o.kind[0],
    f: o.f ? t.flights.indexOf(o.f) : -1,
    T: +(o.T - e).toFixed(1),
    n: o.nInt,
    dead: o.dead,
    kt: o.killT == null ? null : +(o.killT - e).toFixed(1),
   }));
  }
  hud() {
   let t = this.g;
   return !this.run || !this.plan.length
    ? null
    : {
       lines: this.plan.map((i) => {
        let n = Math.max(0, Math.round(i.tL - t.st)),
         s = Math.max(0, Math.round(i.T - t.st));
        return {
         name: `لانچر ${ct(i.slot.i + 1)} \xB7 ${Hi[i.slot.def.type].name}`,
         wait: n,
         hit: s,
         safe: i.safe,
        };
       }),
       ammo: this.ammo,
       ammo0: this.ammo0,
       hold: this.hold
        ? `از لانچر ${ct(this.hold.i + 1)} دور شو تا شلیک شود!`
        : null,
      };
  }
 };
 var IE = `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
  LE = `
uniform sampler2D tex; uniform vec2 px; uniform float first; uniform float thr; uniform float knee;
varying vec2 vUv;
vec3 pre(vec3 c){
  if (first < 0.5) return c;
  float l = max(c.r, max(c.g, c.b));
  float soft = clamp(l - thr + knee, 0.0, 2.0 * knee); soft = soft * soft / (4.0 * knee + 1e-4);
  float w = max(soft, l - thr) / max(l, 1e-4);
  return c * w;
}
void main(){
  vec3 c = pre(texture2D(tex, vUv).rgb) * 4.0;
  c += pre(texture2D(tex, vUv + vec2(-px.x, -px.y)).rgb);
  c += pre(texture2D(tex, vUv + vec2( px.x, -px.y)).rgb);
  c += pre(texture2D(tex, vUv + vec2(-px.x,  px.y)).rgb);
  c += pre(texture2D(tex, vUv + vec2( px.x,  px.y)).rgb);
  gl_FragColor = vec4(min(c / 8.0, vec3(60.0)), 1.0);
}`,
  DE = `
uniform sampler2D tex; uniform sampler2D add; uniform vec2 px; uniform float mixK;
varying vec2 vUv;
void main(){
  vec3 c = texture2D(tex, vUv + vec2(-px.x * 2.0, 0.0)).rgb;
  c += texture2D(tex, vUv + vec2(-px.x, px.y)).rgb * 2.0;
  c += texture2D(tex, vUv + vec2(0.0, px.y * 2.0)).rgb;
  c += texture2D(tex, vUv + vec2(px.x, px.y)).rgb * 2.0;
  c += texture2D(tex, vUv + vec2(px.x * 2.0, 0.0)).rgb;
  c += texture2D(tex, vUv + vec2(px.x, -px.y)).rgb * 2.0;
  c += texture2D(tex, vUv + vec2(0.0, -px.y * 2.0)).rgb;
  c += texture2D(tex, vUv + vec2(-px.x, -px.y)).rgb * 2.0;
  c /= 12.0;
  gl_FragColor = vec4(c * mixK + texture2D(add, vUv).rgb, 1.0);
}`,
  NE = `
uniform sampler2D tScene; uniform sampler2D tBloom;
uniform float bloomI; uniform float time; uniform float flash; uniform float vig; uniform float grain;
uniform float speed; uniform float aspect; uniform vec2 res; uniform float underground; uniform float useBloom;
uniform vec4 uShock[3]; uniform float heat;
varying vec2 vUv;
float hash(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
void main(){
  vec2 uv = vUv;
  vec2 q = uv - 0.5;
  // موج شوک: پیچیدگی فضای صفحه
  for (int i = 0; i < 3; i++) {
    vec4 s = uShock[i];
    if (s.w > 0.0) {
      vec2 d = (uv - s.xy) * vec2(aspect, 1.0);
      float L = length(d);
      float w = 0.035 + s.z * 0.05;
      float ring = exp(-pow((L - s.z) / w, 2.0));
      uv += normalize(d + 1e-5) * ring * s.w * vec2(1.0 / aspect, 1.0);
    }
  }
  // لرزش گرما (بالای آتش/اگزوز)
  if (heat > 0.0) uv += vec2(sin(uv.y * 90.0 + time * 6.0), cos(uv.x * 80.0 + time * 5.0)) * 0.0011 * heat;
  vec3 col;
  float r2 = dot(q, q);
  vec2 ca = q * (0.00011 + r2 * 0.0004);
  if (speed > 0.01) {
    vec3 acc = vec3(0.0); float tot = 0.0;
    for (int i = 0; i < 7; i++) {
      float k = float(i) / 6.0;
      float w = 1.0 - k * 0.6;
      acc += texture2D(tScene, uv - q * speed * 0.027 * k).rgb * w; tot += w;
    }
    col = acc / tot;
  } else {
    col = vec3(texture2D(tScene, uv + ca).r, texture2D(tScene, uv).g, texture2D(tScene, uv - ca).b);
  }
  if (useBloom > 0.5) col += texture2D(tBloom, uv).rgb * bloomI;
  // گریدینگ: سایه‌های خنک‌تر، هایلایت‌های گرم‌تر
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 shadowTint = mix(vec3(0.95, 0.99, 1.06), vec3(0.88, 0.96, 1.075), underground);
  col *= mix(shadowTint, vec3(1.05, 1.0, 0.92), smoothstep(0.05, 1.3, l));
  col = mix(vec3(l), col, 1.1 - underground * 0.1);
  // کنتراست ملایم
  col = mix(col, col * col * (3.0 - 2.0 * min(col, vec3(1.0))) , 0.0);
  // وینیت
  col *= 1.0 - vig * r2 * 1.9;
  // دانهٔ فیلم
  col += (hash(uv * res + fract(time) * 91.7) - 0.5) * grain;
  // فلش انفجار
  col += flash * vec3(1.0, 0.9, 0.74) * 2.4;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  af = class {
   constructor(t, e, i, n, s) {
    ((this.r = t),
     (this.scene = e),
     (this.camera = i),
     (this.level = n),
     (this.aa = s),
     (this.flash = 0),
     (this.speed = 0),
     (this.heat = 0),
     (this.vig = 0.19),
     (this.grain = 0.0024),
     (this.underground = 0),
     (this.bloomI = 0.5),
     (this.thr = 1),
     (this.knee = 0.6),
     (this.shocks = []),
     (this.time = 0));
    let o = new te();
    (o.setAttribute("position", new ce(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)),
     o.setAttribute("uv", new ce(new Float32Array([0, 0, 2, 0, 0, 2]), 2)),
     (this.quad = new ht(o, null)),
     (this.quad.frustumCulled = !1),
     (this.qs = new En()),
     this.qs.add(this.quad),
     (this.qc = new ws(-1, 1, 1, -1, 0, 1)));
    let a = (l, c, h = {}) => new ei({ vertexShader: IE, fragmentShader: l, uniforms: c, depthTest: !1, depthWrite: !1, ...h });
    ((this.mDown = a(LE, {
     tex: { value: null },
     px: { value: new at() },
     first: { value: 0 },
     thr: { value: this.thr },
     knee: { value: this.knee },
    })),
     (this.mUp = a(DE, { tex: { value: null }, add: { value: null }, px: { value: new at() }, mixK: { value: 1 } })),
     (this.shockU = [0, 1, 2].map(() => new Ae(0, 0, 0, 0))),
     (this.mComp = a(NE, {
      tScene: { value: null },
      tBloom: { value: null },
      bloomI: { value: 0.5 },
      time: { value: 0 },
      flash: { value: 0 },
      vig: { value: 0.34 },
      grain: { value: 0.03 },
      speed: { value: 0 },
      aspect: { value: 1 },
      res: { value: new at(1, 1) },
      underground: { value: 0 },
      useBloom: { value: 0 },
      uShock: { value: this.shockU },
      heat: { value: 0 },
     })),
     (this.rt = null),
     (this.down = []),
     (this.up = []),
     this.setLevel(n));
   }
   setLevel(t) {
    ((this.level = t), this.disposeRT(), !(t <= 0) && this.resize());
   }
   disposeRT() {
    this.rt && this.rt.dispose();
    for (let t of this.down.concat(this.up)) t.dispose();
    ((this.rt = null), (this.down = []), (this.up = []));
   }
   resize() {
    if (this.level <= 0) return;
    let t = this.r.getDrawingBufferSize(new at()),
     e = Math.max(2, t.x | 0),
     i = Math.max(2, t.y | 0);
    if (this.rt && this.rt.width === e && this.rt.height === i) return;
    this.disposeRT();
    let n = { type: fn, minFilter: ze, magFilter: ze, depthBuffer: !0, stencilBuffer: !1 };
    if (((this.rt = new ui(e, i, { ...n, samples: this.level >= 3 && this.aa ? 4 : 0 })), (this.w = e), (this.h = i), this.level >= 2)) {
     let s = this.level >= 3 ? 5 : 4;
     for (let o = 1; o <= s; o++) {
      let a = Math.max(2, e >> o),
       l = Math.max(2, i >> o),
       c = { ...n, depthBuffer: !1 };
      (this.down.push(new ui(a, l, c)), o < s && this.up.push(new ui(a, l, c)));
     }
    }
   }
   addShock(t, e, i, n, s, o) {
    this.level <= 0 ||
     (this.shocks.length >= 3 && this.shocks.shift(), this.shocks.push({ p: new R(t, e, i), maxR: n, dur: s, amp: o, t: 0 }));
   }
   boostFlash(t) {
    this.flash = Math.max(this.flash, Math.min(1, t));
   }
   update(t) {
    ((this.time += t), (this.flash = Math.max(0, this.flash - t * 2.4)));
    let e = this.camera.position,
     i = new R();
    for (let n = this.shockU.length - 1; n >= 0; n--) this.shockU[n].set(0, 0, 0, 0);
    for (let n = this.shocks.length - 1; n >= 0; n--) {
     let s = this.shocks[n];
     if (((s.t += t), s.t > s.dur)) {
      this.shocks.splice(n, 1);
      continue;
     }
    }
    this.shocks.forEach((n, s) => {
     let o = n.t / n.dur,
      a = 1 - Math.pow(1 - o, 2.2),
      l = n.maxR * a,
      c = e.distanceTo(n.p);
     if ((i.copy(n.p).project(this.camera), i.z > 1)) return;
     let h = Math.atan2(l, Math.max(c, 1)),
      d = xa.degToRad(this.camera.fov) * 0.5,
      p = (Math.tan(Math.min(h, 1.4)) / Math.tan(d)) * 0.5,
      f = xa.clamp(1 - c / (n.maxR * 6), 0, 1);
     this.shockU[s].set(i.x * 0.5 + 0.5, i.y * 0.5 + 0.5, p, n.amp * (1 - o) * (1 - o) * f);
    });
   }
   pass(t, e) {
    ((this.quad.material = t), this.r.setRenderTarget(e), this.r.render(this.qs, this.qc));
   }
   render() {
    let t = this.r;
    if (this.level <= 0 || !this.rt) {
     t.render(this.scene, this.camera);
     return;
    }
    (this.resize(), t.setRenderTarget(this.rt), t.render(this.scene, this.camera));
    let e = null;
    if (this.level >= 2 && this.down.length) {
     let n = this.rt.texture,
      s = this.w,
      o = this.h,
      a = this.mDown;
     ((a.uniforms.thr.value = this.thr), (a.uniforms.knee.value = this.knee));
     for (let h = 0; h < this.down.length; h++)
      ((a.uniforms.tex.value = n),
       a.uniforms.px.value.set(1 / s, 1 / o),
       (a.uniforms.first.value = h === 0 ? 1 : 0),
       this.pass(a, this.down[h]),
       (n = this.down[h].texture),
       (s = this.down[h].width),
       (o = this.down[h].height));
     let l = this.mUp,
      c = this.down[this.down.length - 1].texture;
     for (let h = this.up.length - 1; h >= 0; h--) {
      let d = this.up[h];
      ((l.uniforms.tex.value = c), (l.uniforms.add.value = this.down[h].texture));
      let p = this.down[h + 1];
      (l.uniforms.px.value.set(1 / p.width, 1 / p.height), (l.uniforms.mixK.value = 1), this.pass(l, d), (c = d.texture));
     }
     e = c;
    }
    let i = this.mComp.uniforms;
    ((i.tScene.value = this.rt.texture),
     (i.tBloom.value = e),
     (i.useBloom.value = e ? 1 : 0),
     (i.bloomI.value = this.bloomI),
     (i.time.value = this.time),
     (i.flash.value = this.flash),
     (i.vig.value = this.vig),
     (i.grain.value = this.grain),
     (i.speed.value = this.speed),
     (i.heat.value = this.heat),
     (i.aspect.value = this.w / this.h),
     i.res.value.set(this.w, this.h),
     (i.underground.value = this.underground),
     this.pass(this.mComp, null));
   }
  };
 var lf = class {
  constructor() {
   ((this.ctx = null), (this.ok = !1), (this.vol = 0.8), (this.rocketK = 0), (this.inside = 0));
  }
  init() {
   if (this.ctx) {
    this.ctx.state === "suspended" && this.ctx.resume();
    return;
   }
   try {
    let t = window.AudioContext || window.webkitAudioContext;
    if (!t) return;
    let e = (this.ctx = new t());
    ((this.master = e.createGain()), (this.master.gain.value = this.vol));
    let i = e.createDynamicsCompressor();
    ((i.threshold.value = -14), (i.ratio.value = 6), this.master.connect(i), i.connect(e.destination));
    let n = e.sampleRate * 3;
    this.noiseBuf = e.createBuffer(1, n, e.sampleRate);
    let s = this.noiseBuf.getChannelData(0),
     o = 0,
     a = 0,
     l = 0;
    for (let c = 0; c < n; c++) {
     let h = Math.random() * 2 - 1;
     ((o = 0.99765 * o + h * 0.099046),
      (a = 0.963 * a + h * 0.2965164),
      (l = 0.57 * l + h * 1.0526913),
      (s[c] = (o + a + l + h * 0.1848) * 0.18));
    }
    (this.buildAmbient(),
     this.buildEngine(),
     this.buildRocket(),
     this.buildHydraulic(),
     this.buildSiren(),
     this.buildDrone(),
     (this.ax = axSoundCreate(this)),
     (this.ok = !0));
   } catch {
    this.ok = !1;
   }
  }
  noise(t = !0) {
   let e = this.ctx.createBufferSource();
   return ((e.buffer = this.noiseBuf), (e.loop = t), e);
  }
  buildAmbient() {
   let t = this.ctx;
   ((this.humG = t.createGain()), (this.humG.gain.value = 0), this.humG.connect(this.master));
   for (let c of [50, 100.4, 151]) {
    let h = t.createOscillator();
    ((h.type = "sawtooth"), (h.frequency.value = c));
    let d = t.createGain();
    d.gain.value = c === 50 ? 0.05 : 0.018;
    let p = t.createBiquadFilter();
    ((p.type = "lowpass"), (p.frequency.value = 240), h.connect(p), p.connect(d), d.connect(this.humG), h.start());
   }
   let e = this.noise(),
    i = t.createBiquadFilter();
   ((i.type = "bandpass"), (i.frequency.value = 520), (i.Q.value = 0.5));
   let n = t.createGain();
   ((n.gain.value = 0.2),
    e.connect(i),
    i.connect(n),
    n.connect(this.humG),
    e.start(),
    (this.windG = t.createGain()),
    (this.windG.gain.value = 0),
    this.windG.connect(this.master));
   let s = this.noise(),
    o = t.createBiquadFilter();
   ((o.type = "lowpass"), (o.frequency.value = 520), (o.Q.value = 0.8));
   let a = t.createOscillator();
   a.frequency.value = 0.12;
   let l = t.createGain();
   ((l.gain.value = 200), a.connect(l), l.connect(o.frequency), a.start(), s.connect(o), o.connect(this.windG), s.start());
  }
  setAmbient(t) {
   if (!this.ok) return;
   let e = this.ctx.currentTime;
   (this.humG.gain.setTargetAtTime(t * 0.55, e, 0.4), this.windG.gain.setTargetAtTime((1 - t) * 0.28, e, 0.4));
  }
  buildEngine() {
   let t = this.ctx;
   ((this.engG = t.createGain()),
    (this.engG.gain.value = 0),
    this.engG.connect(this.master),
    (this.eng1 = t.createOscillator()),
    (this.eng1.type = "sawtooth"),
    (this.eng1.frequency.value = 40),
    (this.eng2 = t.createOscillator()),
    (this.eng2.type = "square"),
    (this.eng2.frequency.value = 20),
    (this.engLP = t.createBiquadFilter()),
    (this.engLP.type = "lowpass"),
    (this.engLP.frequency.value = 300),
    (this.engLP.Q.value = 2));
   let e = t.createGain();
   e.gain.value = 0.25;
   let i = t.createGain();
   ((i.gain.value = 0.2),
    this.eng1.connect(e),
    this.eng2.connect(i),
    e.connect(this.engLP),
    i.connect(this.engLP),
    this.engLP.connect(this.engG));
   let n = this.noise(),
    s = t.createBiquadFilter();
   ((s.type = "lowpass"), (s.frequency.value = 250));
   let o = t.createGain();
   ((o.gain.value = 0.5), n.connect(s), s.connect(o), o.connect(this.engG), n.start(), this.eng1.start(), this.eng2.start());
  }
  engine(t, e = 0, i = !0) {
   if (!this.ok) return;
   let n = this.ctx.currentTime,
    s = i ? 34 : 52;
   (this.engG.gain.setTargetAtTime(t ? 0.22 + e * 0.14 : 0, n, 0.15),
    this.eng1.frequency.setTargetAtTime(s + e * (i ? 52 : 80), n, 0.1),
    this.eng2.frequency.setTargetAtTime(s * 0.5 + e * (i ? 26 : 40), n, 0.1),
    this.engLP.frequency.setTargetAtTime(220 + e * 850, n, 0.1));
  }
  buildDrone() {
   let t = this.ctx;
   ((this.drG = t.createGain()), (this.drG.gain.value = 0), this.drG.connect(this.master));
   let e = t.createBiquadFilter();
   ((e.type = "lowpass"), (e.frequency.value = 1400), (e.Q.value = 1.5));
   let i = t.createGain();
   i.gain.value = 0.62;
   let n = t.createOscillator();
   n.frequency.value = 36;
   let s = t.createGain();
   ((s.gain.value = 0.38), n.connect(s), s.connect(i.gain), n.start());
   let o = t.createOscillator();
   ((o.type = "sawtooth"), (o.frequency.value = 112));
   let a = t.createOscillator();
   ((a.type = "square"), (a.frequency.value = 56));
   let l = t.createGain();
   l.gain.value = 0.3;
   let c = t.createGain();
   ((c.gain.value = 0.16),
    o.connect(l),
    a.connect(c),
    l.connect(e),
    c.connect(e),
    e.connect(i),
    i.connect(this.drG),
    o.start(),
    a.start(),
    (this.drO = [o, a]));
  }
  droneLevel(t, e = 0) {
   if (!this.ok || !this.drG) return;
   let i = t > 1e8 ? 0 : 1 / (1 + t / 380),
    n = this.ctx.currentTime;
   this.drG.gain.setTargetAtTime(i * 0.4, n, 0.25);
   let s = 112 + Dt(e, 0, 120) * 0.12;
   (this.drO[0].frequency.setTargetAtTime(s, n, 0.3), this.drO[1].frequency.setTargetAtTime(s * 0.5, n, 0.3));
  }
  buildRocket() {
   let t = this.ctx;
   ((this.rockG = t.createGain()), (this.rockG.gain.value = 0), this.rockG.connect(this.master));
   let e = this.noise(),
    i = t.createBiquadFilter();
   ((i.type = "bandpass"), (i.frequency.value = 700), (i.Q.value = 0.4));
   let n = this.noise(),
    s = t.createBiquadFilter();
   ((s.type = "lowpass"), (s.frequency.value = 160));
   let o = t.createGain();
   o.gain.value = 0.55;
   let a = t.createGain();
   ((a.gain.value = 1.2), e.connect(i), i.connect(o), o.connect(this.rockG), n.connect(s), s.connect(a), a.connect(this.rockG));
   let l = t.createOscillator();
   ((l.type = "sawtooth"), (l.frequency.value = 38));
   let c = t.createGain();
   ((c.gain.value = 0.35), l.connect(c), c.connect(this.rockG), l.start(), e.start(), n.start(), (this.rockBP = i));
  }
  rocketLevel(t, e = 0) {
   if (!this.ok) return;
   let i = 1 / (1 + e / 500);
   ((this.rocketK = t),
    this.rockG.gain.setTargetAtTime(t * 0.9 * i, this.ctx.currentTime, 0.12),
    this.rockBP.frequency.setTargetAtTime(500 + t * 500, this.ctx.currentTime, 0.2));
  }
  buildHydraulic() {
   let t = this.ctx;
   ((this.hydG = t.createGain()), (this.hydG.gain.value = 0), this.hydG.connect(this.master));
   let e = t.createOscillator();
   ((e.type = "sawtooth"), (e.frequency.value = 120), (this.hydO = e));
   let i = t.createBiquadFilter();
   ((i.type = "lowpass"), (i.frequency.value = 700));
   let n = this.noise(),
    s = t.createBiquadFilter();
   ((s.type = "bandpass"), (s.frequency.value = 1800), (s.Q.value = 3));
   let o = t.createGain();
   ((o.gain.value = 0.25), e.connect(i), i.connect(this.hydG), n.connect(s), s.connect(o), o.connect(this.hydG), e.start(), n.start());
  }
  hydraulic(t, e = 0) {
   if (!this.ok) return;
   let i = this.ctx.currentTime;
   (this.hydG.gain.setTargetAtTime(t ? 0.16 : 0, i, 0.08), this.hydO.frequency.setTargetAtTime(110 + e * 90, i, 0.1));
  }
  buildSiren() {
   let t = this.ctx;
   ((this.sirG = t.createGain()), (this.sirG.gain.value = 0), this.sirG.connect(this.master));
   let e = t.createOscillator();
   ((e.type = "sawtooth"), (e.frequency.value = 600));
   let i = t.createOscillator();
   i.frequency.value = 0.55;
   let n = t.createGain();
   ((n.gain.value = 260), i.connect(n), n.connect(e.frequency));
   let s = t.createBiquadFilter();
   ((s.type = "lowpass"), (s.frequency.value = 1400), e.connect(s), s.connect(this.sirG), e.start(), i.start());
  }
  siren(t) {
   this.ok && this.sirG.gain.setTargetAtTime(t ? 0.12 : 0, this.ctx.currentTime, 0.1);
  }
  tone(t, e = 0.12, i = "sine", n = 0.12, s = 0) {
   if (!this.ok) return;
   let o = this.ctx,
    a = o.currentTime,
    l = o.createOscillator();
   ((l.type = i), l.frequency.setValueAtTime(t, a), s && l.frequency.linearRampToValueAtTime(t + s, a + e));
   let c = o.createGain();
   (c.gain.setValueAtTime(0, a),
    c.gain.linearRampToValueAtTime(n, a + 0.01),
    c.gain.exponentialRampToValueAtTime(1e-4, a + e),
    l.connect(c),
    c.connect(this.master),
    l.start(a),
    l.stop(a + e + 0.02));
  }
  click() {
   this.tone(900, 0.05, "square", 0.05);
  }
  beep() {
   this.tone(1200, 0.09, "sine", 0.1);
  }
  confirm() {
   (this.tone(660, 0.1, "sine", 0.12), setTimeout(() => this.tone(990, 0.16, "sine", 0.12), 90));
  }
  error() {
   this.tone(180, 0.28, "sawtooth", 0.1, -60);
  }
  radio() {
   (this.tone(1500, 0.05, "square", 0.04), setTimeout(() => this.tone(1100, 0.06, "square", 0.04), 70));
  }
  count(t) {
   this.tone(t > 0 ? 880 : 1320, t > 0 ? 0.14 : 0.5, "sine", 0.18);
  }
  door() {
   if (!this.ok) return;
   let t = this.ctx,
    e = t.currentTime,
    i = this.noise(!1),
    n = t.createBiquadFilter();
   ((n.type = "bandpass"), n.frequency.setValueAtTime(300, e), n.frequency.linearRampToValueAtTime(120, e + 1.6), (n.Q.value = 1.2));
   let s = t.createGain();
   (s.gain.setValueAtTime(1e-4, e),
    s.gain.linearRampToValueAtTime(0.3, e + 0.15),
    s.gain.exponentialRampToValueAtTime(1e-4, e + 1.7),
    i.connect(n),
    n.connect(s),
    s.connect(this.master),
    i.start(e),
    i.stop(e + 1.8));
  }
  thud(t = 0.3) {
   if (!this.ok) return;
   let e = this.ctx,
    i = e.currentTime,
    n = e.createOscillator();
   (n.frequency.setValueAtTime(110, i), n.frequency.exponentialRampToValueAtTime(40, i + 0.3));
   let s = e.createGain();
   (s.gain.setValueAtTime(t, i),
    s.gain.exponentialRampToValueAtTime(1e-4, i + 0.35),
    n.connect(s),
    s.connect(this.master),
    n.start(i),
    n.stop(i + 0.4));
  }
  footstep(t) {
   if (!this.ok) return;
   let e = this.ctx,
    i = e.currentTime,
    n = this.noise(!1),
    s = e.createBiquadFilter();
   ((s.type = "lowpass"), (s.frequency.value = this.inside > 0.5 ? 1500 : 800));
   let o = e.createGain();
   (o.gain.setValueAtTime(t ? 0.11 : 0.07, i),
    o.gain.exponentialRampToValueAtTime(1e-4, i + 0.09),
    n.connect(s),
    s.connect(o),
    o.connect(this.master),
    n.start(i, Math.random() * 2),
    n.stop(i + 0.1));
  }
  explosion(t, e = 1) {
   if (!this.ok) return;
   let i = this.ctx,
    n = Dt(t / 1500, 0, 4),
    s = Dt(1.3 / (1 + t / (350 * e)), 0.1, 1.3) * Math.min(1.3, 0.5 + e * 0.6),
    o = i.currentTime + n,
    a = this.noise(!1),
    l = i.createBiquadFilter();
   ((l.type = "lowpass"), l.frequency.setValueAtTime(4200, o), l.frequency.exponentialRampToValueAtTime(90, o + 2.8));
   let c = i.createGain();
   (c.gain.setValueAtTime(1e-4, o),
    c.gain.linearRampToValueAtTime(s, o + 0.02),
    c.gain.exponentialRampToValueAtTime(1e-4, o + 3.4),
    a.connect(l),
    l.connect(c),
    c.connect(this.master),
    a.start(o, Math.random() * 1.5),
    a.stop(o + 3.5));
   let h = i.createOscillator();
   ((h.type = "sine"), h.frequency.setValueAtTime(70, o), h.frequency.exponentialRampToValueAtTime(22, o + 1.8));
   let d = i.createGain();
   (d.gain.setValueAtTime(1e-4, o),
    d.gain.linearRampToValueAtTime(s * 1.1, o + 0.03),
    d.gain.exponentialRampToValueAtTime(1e-4, o + 2.4),
    h.connect(d),
    d.connect(this.master),
    h.start(o),
    h.stop(o + 2.5));
   for (let p = 0; p < 6; p++) {
    let f = o + 0.25 + Math.random() * 1.6,
     u = this.noise(!1),
     x = i.createBiquadFilter();
    ((x.type = "bandpass"), (x.frequency.value = 1200 + Math.random() * 2500), (x.Q.value = 1));
    let m = i.createGain();
    (m.gain.setValueAtTime(s * 0.25, f),
     m.gain.exponentialRampToValueAtTime(1e-4, f + 0.12),
     u.connect(x),
     x.connect(m),
     m.connect(this.master),
     u.start(f, Math.random() * 2),
     u.stop(f + 0.14));
   }
  }
  separation() {
   this.ok && (this.thud(0.25), this.tone(300, 0.2, "square", 0.08, -150));
  }
  warn() {
   (this.tone(1e3, 0.11, "square", 0.07),
    setTimeout(() => this.tone(760, 0.11, "square", 0.07), 130),
    setTimeout(() => this.tone(1e3, 0.11, "square", 0.07), 260));
  }
  whoosh(t = 0, e = 0.3) {
   if (!this.ok) return;
   let i = this.ctx,
    n = i.currentTime + Dt(t / 1500, 0, 3),
    s = 1 / (1 + t / 700),
    o = this.noise(!1),
    a = i.createBiquadFilter();
   ((a.type = "bandpass"), (a.Q.value = 0.8), a.frequency.setValueAtTime(1600, n), a.frequency.exponentialRampToValueAtTime(260, n + 1.5));
   let l = i.createGain();
   (l.gain.setValueAtTime(1e-4, n),
    l.gain.linearRampToValueAtTime(e * s, n + 0.06),
    l.gain.exponentialRampToValueAtTime(1e-4, n + 1.6),
    o.connect(a),
    a.connect(l),
    l.connect(this.master),
    o.start(n, Math.random()),
    o.stop(n + 1.7));
  }
  setVolume(t) {
   ((this.vol = t), this.ok && (this.master.gain.value = t));
  }
 };
 var cf = class {
  constructor(t) {
   ((this.canvas = t),
    (this.keys = new Set()),
    (this.pressedNow = new Set()),
    (this.dx = 0),
    (this.dy = 0),
    (this.wheel = 0),
    (this.buttons = new Set()),
    (this.locked = !1),
    (this.enabled = !0),
    (this.onLockChange = null),
    (this.onKey = null),
    (this.mouse = melty.input.createMouseFilter()),
    (this.dragMode = !1),
    window.addEventListener("keydown", (e) => {
     if (this.onKey && this.onKey(e, !0)) {
      e.preventDefault();
      return;
     }
     (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.code) && e.preventDefault(),
      this.keys.has(e.code) || this.pressedNow.add(e.code),
      this.keys.add(e.code));
    }),
    window.addEventListener("keyup", (e) => {
     this.keys.delete(e.code);
    }),
    window.addEventListener("blur", () => {
     (this.keys.clear(), this.buttons.clear());
    }),
    document.addEventListener("mousemove", (e) => {
     (this.locked || (this.dragMode && this.buttons.has(0))) &&
      this.motion(e);
    }),
    t.addEventListener("mousedown", (e) => {
     this.buttons.add(e.button);
    }),
    window.addEventListener("mouseup", (e) => {
     this.buttons.delete(e.button);
    }),
    t.addEventListener("contextmenu", (e) => e.preventDefault()),
    window.addEventListener(
     "wheel",
     (e) => {
      (this.locked || this.dragMode) && (this.wheel += Math.sign(e.deltaY));
     },
     { passive: !0 },
    ),
    document.addEventListener("pointerlockerror", () => {
     this.everLocked || ((this.dragMode = !0), this.onLockError && this.onLockError());
    }),
    document.addEventListener("pointerlockchange", () => {
     ((this.locked = document.pointerLockElement === t),
      this.locked && (this.everLocked = !0),
      this.onLockChange && this.onLockChange(this.locked));
    }));
  }
  motion(e) {
   const {dx,dy}=this.mouse.accept(e.movementX||0,e.movementY||0)
   this.dx+=dx*pref.mouse/100;this.dy+=dy*pref.mouse/100
  }
  async lock() {
   if (this.locked||this.pending)return
   this.pending=true
   try {
    const result=await melty.input.lockPointer(this.canvas)
    this.dragMode=!result.ok
    this.mouse.reset(!!result.value?.unadjusted)
   }catch{this.dragMode=true}finally{this.pending=false}
  }
  unlock() {
   try {
    document.exitPointerLock && document.exitPointerLock();
   } catch {}
  }
  down(t) {
   return this.keys.has(t);
  }
  pressed(t) {
   return this.pressedNow.has(t);
  }
  endFrame() {
   (this.pressedNow.clear(), (this.dx = 0), (this.dy = 0), (this.wheel = 0));
  }
 };
 var hf = class {
   constructor(t) {
    ((this.game = t),
     (this.soldier = new sh("soldier")),
     (this.soldier.baseY = 0),
     (this.group = this.soldier.group),
     t.scene.add(this.group),
     (this.pos = { x: 0, z: 0 }),
     (this.y = 0),
     (this.heading = 0),
     (this.speed = 0),
     (this.vx = 0),
     (this.vz = 0),
     (this.visible = !0));
   }
   place(t, e, i) {
    ((this.pos.x = t), (this.pos.z = e), (this.heading = i), (this.vx = this.vz = this.vy = 0), (this.speed = 0), (this.y = Sa(t, e)), this.sync());
   }
   setVisible(t) {
    ((this.visible = t), (this.group.visible = t));
   }
   update(t, e, i, n, s, o) {
    let a = { x: -Math.sin(n), z: -Math.cos(n) },
     l = { x: Math.cos(n), z: -Math.sin(n) },
     c = a.x * e.z + l.x * e.x,
     h = a.z * e.z + l.z * e.x,
     d = Math.hypot(c, h),
     p = i ? 7.4 : 3.5;
    d > 0.01 && ((c /= d), (h /= d));
    const parts=this.game.parts,physics=parts.physics
    const grounded=this.y<=ji(this.pos.x,this.pos.z,this.y+1)+.08
    const velocity=parts.movement({dt:t,x:this.pos.x,y:this.y,z:this.pos.z,vx:this.vx,vy:this.vy||0,vz:this.vz,moveX:c,moveZ:h,grounded,jump:false,sprint:!!i})
    const grip=grounded&&d<.01?Math.exp(-physics.friction*3*t):1
    this.vx=velocity.vx*grip;this.vz=velocity.vz*grip
    this.vy=(grounded?Math.max(0,velocity.vy):velocity.vy)+physics.gravityY*t
    const steps=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.105))
    for(let step=0;step<steps;step++){
     this.pos.x+=this.vx*t/steps;this.pos.z+=this.vz*t/steps
     s.collide(this.pos,.42,this.y)
     s.arch.move(this.pos,this.y,.42)
    }
    for (let m of o)
     if (!m.occupied)
      for (let g of m.circles()) {
       let y = this.pos.x - g.x,
        v = this.pos.z - g.z,
        M = Math.hypot(y, v),
        S = g.r + 0.4;
       M < S && M > 1e-4 && ((this.pos.x = g.x + (y / M) * S), (this.pos.z = g.z + (v / M) * S));
      }
    ((this.speed = Math.hypot(this.vx, this.vz)),
     this.speed > 0.4 && (this.heading = E0(this.heading, Math.atan2(this.vx, this.vz), 12, t)));
    let x = ji(this.pos.x, this.pos.z, this.y + 1);
    if(this.y+this.vy*t<=x+.09){this.y=x;this.vy=0}else this.y+=this.vy*t;
    ((this.soldier.baseY = this.y), this.soldier.animate(t,this.speed,0,this.heading), this.sync());
   }
   sync() {
    ((this.group.position.x = this.pos.x),
     (this.group.position.z = this.pos.z),
     (this.group.rotation.y = this.heading),
     (this.group.position.y = this.y + (this.soldier.bounce || 0)));
   }
  },
  df = class {
   constructor(t, e) {
    ((this.camera = t),
     (this.game = e),
     (this.yaw = 0),
     (this.pitch = 0.28),
     (this.dist = 4.2),
     (this.distTarget = 4.2),
     (this.pos = new R()),
     (this.look = new R()),
     (this.idle = 0),
     (this.shake = 0),
     (this.shakeT = 0),
     (this.fov = 62),
     (this.fovT = 62),
     (this.userDist = 1),
     (this.manual = null),
     (this.tmp = new R()));
   }
   addShake(t) {
    this.shake = Math.min(1.6, this.shake + t);
   }
   ceilingAt(t, e, i) {
    {
     let q = AXCeil(t, i, e);
     if (q !== null) return q;
    }
    if (Vu(t, i, 0.5)) return 1e9;
    if (t > -33 && t < 33) {
     if (i < _e.z1 && i > _e.z0 - 2 && e < 0) return -28 + _e.h - 0.3;
     if (i <= Pi.z1 && i > Pi.z0 - 2 && e < 0) return -28 + Pi.h - 0.3;
    }
    return i < -74 && i > -216 && Math.abs(t) < 7 && e < 6 ? os(i) + 5.97 : 1e9;
   }
   update(t, e, i, n = {}) {
    let s = this.camera;
    if (this.manual) {
     (s.position.copy(this.manual.pos),
      s.lookAt(this.manual.look),
      s.fov !== this.manual.fov && ((s.fov = this.manual.fov), s.updateProjectionMatrix()),
      this.pos.copy(s.position));
     return;
    }
    let o = 0.0023;
    if (
     (e.dx || e.dy ? ((this.yaw -= e.dx * o), (this.pitch = Dt(this.pitch + e.dy * o, -0.35, 1.25)), (this.idle = 0)) : (this.idle += t),
     e.wheel && (this.userDist = Dt(this.userDist * (1 + e.wheel * 0.1), 0.55, 2.2)),
     n.followHeading !== void 0 && this.idle > 1.6)
    ) {
     let P = n.followHeading + Math.PI;
     ((this.yaw = E0(this.yaw, P, 2, t)), (this.pitch = Xe(this.pitch, n.followPitch ?? 0.2, 1.5, t)));
    }
    let c=i.x,h=i.y+(n.height??1.55),d=i.z
    let f=Math.sin(this.yaw)*Math.cos(this.pitch),u=Math.sin(this.pitch),x=Math.cos(this.yaw)*Math.cos(this.pitch)
    let range=n.dist
    if(n.foot){
      const result=this.game.parts.camera({dt:t,x:i.x,y:i.y,z:i.z,yaw:this.yaw,pitch:-this.pitch})
      c=result.targetX;h=result.targetY;d=result.targetZ
      range=Math.hypot(result.x-c,result.y-h,result.z-d)
      f=(result.x-c)/range;u=(result.y-h)/range;x=(result.z-d)/range
      h+=this.game.player.soldier.sway||0
    }
    const a=(range??4.2)*this.userDist
    this.dist=this.first?a:Xe(this.dist,a,9,t)
    let m=this.dist
    if(d>-215||Math.abs(c)>33){
     const g=this.game.world.raySolids(c,d,f*m+f*.5,x*m+x*.5,h)
     if(g<1)m=Math.max(.66,m*g-.25)
    }
    // Adjust the orbit before testing the roof. This keeps the tail in view on the climb.
    const corridor=d>-246&&d<-41&&Math.abs(c)<6.3&&i.y<0
    if(corridor&&m>.1){
      const end=d+x*m, roof=os(end)+5.82+4*Ue(-75,-60,end)+4*Ue(-214,-232,end)
      u=Dt(u,(os(end)+.77-h)/m,(roof-h)/m)
    }
    m=this.game.world.arch.distance(c,h,d,f,u,x,m)
    let y = c + f * m,
     v = h + u * m,
     M = d + x * m,
     S = ji(y, M, v + 2) + 0.35;
    v < S && (v = S);
    let E = this.ceilingAt(y, v, M);
    v > E && (v = E);
    let _ = 1 - Math.exp(-14 * t);
    if (
     ((this.pos.x = Yt(this.pos.x, y, this.first ? 1 : _)),
     (this.pos.y = Yt(this.pos.y, v, this.first ? 1 : _)),
     (this.pos.z = Yt(this.pos.z, M, this.first ? 1 : _)),
     (this.first = !1),
     corridor&&(this.pos.y=Math.min(this.pos.y,this.ceilingAt(this.pos.x,this.pos.y,this.pos.z))),
     this.look.set(c, h, d),
     s.position.copy(this.pos),
     this.shake > 0.001)
    ) {
     this.shakeT += t * 38;
     let P = this.shake*pref.shake/100;
     ((s.position.x += Math.sin(this.shakeT * 1.3) * 0.18 * P),
      (s.position.y += Math.sin(this.shakeT * 1.7 + 1) * 0.14 * P),
      (s.position.z += Math.cos(this.shakeT * 1.1) * 0.18 * P),
      (this.shake = Math.max(0, this.shake - t * 1.1)));
    }
    s.lookAt(this.look)
    const driver=this.game.driving
    const roll=driver ? Dt((driver.steer||0)*Math.abs(driver.speed)*.004,-.033,.033) : -.006*(this.game.player.soldier.turn||0)
    this.roll=Xe(this.roll||0,roll,5,t)
    s.rotateZ(this.roll)
    let b = n.fov ?? 62;
    ((this.fov = Xe(this.fov, b, 4, t)), Math.abs(s.fov - this.fov) > 0.01 && ((s.fov = this.fov), s.updateProjectionMatrix()));
   }
   snap() {
    this.first = !0;
   }
  };
 var Nn = R,
  kE = Hi.drone,
  Z0 = 17,
  zE = 96,
  UE = 130,
  Y0 = null,
  Qy = null;
 function ev() {
  if (Y0) return { geo: Y0, mat: Qy };
  let r = {
    body: new ee({ color: 13488332, roughness: 0.55, metalness: 0.15 }),
    wing: new ee({ color: 12567744, roughness: 0.6, metalness: 0.1, side: qe }),
    nose: new ee({ color: 9410194, roughness: 0.5, metalness: 0.25 }),
    dark: new ee({ color: 3883072, roughness: 0.6, metalness: 0.4 }),
    fin: new ee({ color: 8028798, roughness: 0.6, metalness: 0.15, side: qe }),
    wood: new ee({ color: 7031338, roughness: 0.7, metalness: 0 }),
    jato: new ee({ color: 6253386, roughness: 0.5, metalness: 0.45 }),
    steel: new ee({ color: 5067350, roughness: 0.5, metalness: 0.6 }),
    red: new Zt({ color: 11151906 }),
    disc: new Zt({ color: 13620956, transparent: !0, opacity: 0, depthWrite: !1, side: qe }),
   },
   t = {},
   e = [
    [0.1, -1.32],
    [0.118, -1.15],
    [0.13, -0.9],
    [0.15, -0.5],
    [0.168, -0.1],
    [0.176, 0.4],
    [0.172, 0.95],
    [0.15, 1.3],
    [0.11, 1.55],
    [0.06, 1.7],
    [0, 1.76],
   ];
  t.fuse = new bs(
   e.map(([s, o]) => new at(s, o)),
   24,
  ).rotateX(Math.PI / 2);
  let i = new Zi();
  (i.moveTo(0, 0.64),
   i.lineTo(0.46, 0.1),
   i.lineTo(1.25, -0.82),
   i.lineTo(1.25, -1.2),
   i.lineTo(0.3, -1.12),
   i.lineTo(-0.3, -1.12),
   i.lineTo(-1.25, -1.2),
   i.lineTo(-1.25, -0.82),
   i.lineTo(-0.46, 0.1),
   i.closePath(),
   (t.wing = new yn(i, { depth: 0.045, bevelEnabled: !0, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 1 })
    .rotateX(Math.PI / 2)
    .translate(0, 0.02, 0)));
  let n = new Zi();
  return (
   n.moveTo(-0.76, -0.22),
   n.lineTo(-1, 0.44),
   n.lineTo(-1.2, 0.44),
   n.lineTo(-1.2, -0.22),
   n.closePath(),
   (t.fin = new yn(n, { depth: 0.035, bevelEnabled: !1 }).rotateY(-Math.PI / 2).translate(0.0175, 0, 0)),
   (t.cowl = new Jt(0.128, 0.12, 0.46, 16).rotateX(Math.PI / 2)),
   (t.cowlRing = new Tn(0.128, 0.012, 5, 16)),
   (t.exh = new Jt(0.035, 0.048, 0.3, 8).rotateX(Math.PI / 2)),
   (t.spin = new dn(0.055, 0.15, 12).rotateX(-Math.PI / 2)),
   (t.blade = new re(0.64, 0.075, 0.014)),
   (t.jato = new Jt(0.085, 0.085, 0.82, 12).rotateX(Math.PI / 2)),
   (t.jatoCap = new Be(0.085, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2)),
   (t.nozzle = new Jt(0.06, 0.1, 0.16, 10).rotateX(Math.PI / 2)),
   (t.puck = new Jt(0.05, 0.055, 0.03, 12)),
   (t.scoop = new re(0.11, 0.05, 0.32)),
   (t.band = new Tn(0.173, 0.006, 4, 24)),
   (t.strap = new re(0.2, 0.012, 0.04)),
   (t.disc = new Vn(0.34, 20)),
   (Y0 = t),
   (Qy = r),
   { geo: t, mat: r }
  );
 }
 function OE() {
  let { geo: r, mat: t } = ev(),
   e = new kt(),
   i = (f, u, x, m = 0, g = 0, y = 0) => {
    let v = new ht(u, x);
    return (v.position.set(m, g, y), (v.castShadow = !0), f.add(v), v);
   };
  (i(e, r.fuse, t.body), i(e, r.wing, t.wing, 0, -0.04, 0));
  for (let f of [-1, 1]) {
   let u = i(e, r.fin, t.fin, f * 1.22, -0.04, 0);
   ((u.rotation.z = -f * 0.1), f < 0 && (u.scale.x = -1));
  }
  let n = i(e, r.band, t.dark, 0, 0, 1.08);
  ((n.rotation.x = Math.PI / 2), i(e, new Be(0.06, 10, 8), t.nose, 0, 0, 1.7).scale.set(1, 1, 1.4));
  let o = i(e, r.band, t.dark, 0, 0, -0.55);
  ((o.rotation.x = Math.PI / 2), i(e, r.cowl, t.dark, 0, 0, -1.5));
  for (let f of [-1.66, -1.5, -1.34]) {
   let u = i(e, r.cowlRing, t.steel, 0, 0, f);
   ((u.rotation.x = 0), (u.rotation.x = 0));
  }
  ((i(e, r.exh, t.steel, 0, -0.1, -1.58).rotation.x = 0.1), i(e, r.puck, t.dark, 0, 0.18, 0.15), i(e, r.scoop, t.dark, 0, -0.18, 0.55));
  let a = new kt();
  (a.position.set(0, -0.26, -0.82), e.add(a), i(a, r.jato, t.jato), i(a, r.jatoCap, t.jato, 0, 0, 0.41));
  let l = i(a, r.nozzle, t.steel, 0, 0, -0.45);
  for (let f of [-0.25, 0.2]) i(a, r.strap, t.steel, 0, 0.09, f);
  let c = Ea(0.36);
  (c.position.set(0, 0, -0.55), c.userData.setStrength(0.001), a.add(c));
  let h = new kt();
  (h.position.set(0, 0, -1.78), e.add(h), i(h, r.spin, t.dark, 0, 0, -0.05));
  let d = i(h, r.blade, t.wood);
  d.rotation.z = 0.12;
  let p = new ht(r.disc, t.disc.clone());
  return ((p.rotation.y = 0), (p.position.z = -0.02), h.add(p), ls(e), { group: e, prop: h, disc: p, jato: a, jatoPlume: c });
 }
 function iv(r = 5) {
  let { mat: t } = ev(),
   e = new kt(),
   i = (h, d, p, f, u, x, m) => {
    let g = new ht(new re(h, d, p), f);
    return (g.position.set(u, x, m), (g.castShadow = !0), e.add(g), g);
   },
   n = 5.2,
   s = 4.6,
   o = 0.66,
   a = -0.12,
   l = a + (r - 1) * o + 0.7;
  for (let h of [-1, 1]) i(0.16, 0.2, s + 0.6, t.steel, h * 1.28, -0.36, n);
  for (let h of [n - s / 2, n - 0.8, n + 0.8, n + s / 2]) {
   i(2.75, 0.14, 0.14, t.steel, 0, -0.36, h);
   for (let d of [-1, 1]) i(0.12, l + 0.5, 0.12, t.steel, d * 1.3, (l - 0.36) / 2 - 0.1, h);
  }
  for (let h = 0; h < r; h++) {
   let d = a + h * o - 0.26;
   i(0.1, 0.09, s, t.steel, 0, d, n);
   for (let p of [n - 1.2, n + 0.5]) i(0.46, 0.06, 0.1, t.steel, 0, d + 0.04, p);
   for (let p of [-1, 1]) i(0.07, 0.07, s - 0.4, t.steel, p * 1.3, d + 0.28, n);
  }
  (i(2.8, 0.08, s, t.steel, 0, l + 0.1, n), i(0.5, 0.5, 0.02, t.red, 1.34, l * 0.5, n - s / 2 - 0.02));
  let c = [];
  for (let h = 0; h < r; h++) {
   let d = OE();
   (d.group.position.set(0, a + h * o, n), e.add(d.group), c.push({ obj: d.group, m: d, launched: !1 }));
  }
  return (ls(e), { group: e, drones: c, n: r, zc: n, step: o, y0: a, height: l });
 }
 function tv(r, t, e, i) {
  let n = r.lights[1],
   s = n.userData,
   o = s.dr !== void 0 && r.time - s.dr < 0.25;
  (s.k < 400 || (o && s.k < 3e3)) && (r.flash(1, t.x, t.y, t.z, e, i), (s.dr = r.time));
 }
 var uf = class {
  constructor(t, e, i, n) {
   ((this.game = t),
    (this.vehicle = e),
    (this.idx = i),
    (this.kind = "drone"),
    (this.type = "drone"),
    (this.wh = kE),
    (this.profile = "normal"));
   let s = e.rack.drones[i];
   ((s.launched = !0),
    (this.model = s.m),
    (this.obj = s.obj),
    t.scene.attach(this.obj),
    (this.rnd = Si(5e3 + i * 31 + Math.floor(t.t * 7))));
   let o = 26;
   ((this.target = { x: n.x + (this.rnd() - 0.5) * o * 2, z: n.z + (this.rnd() - 0.5) * o * 2 }),
    (this.target.y = oe(this.target.x, this.target.z)),
    (this.pos = new Nn()),
    this.obj.getWorldPosition(this.pos),
    (this.prev = this.pos.clone()));
   let a = e.missileAxis();
   ((this.psi = Math.atan2(a.x, a.z)),
    (this.gam = Math.asin(Dt(a.y, -1, 1))),
    (this.dir = a.clone()),
    (this.v = 0),
    (this.t = 0),
    (this.phase = "ignite"),
    (this.done = !1),
    (this.impacted = !1),
    (this.remaining = Math.hypot(this.target.x - this.pos.x, this.target.z - this.pos.z)),
    (this.d = this.remaining),
    (this.alt = 0),
    (this.yCmd = this.pos.y),
    (this.trailAcc = 0),
    (this.jatoGone = !1),
    (this.fate = null),
    (this.up = new Nn(0, 1, 0)),
    this.orient(),
    this.model.jatoPlume.userData.setStrength(0.05),
    (this.hum = 0),
    t.onDroneLaunch && t.onDroneLaunch(this));
  }
  orient() {
   let t = this.dir,
    e = new Nn().crossVectors(this.up, t);
   e.lengthSq() < 1e-4 ? e.set(1, 0, 0) : e.normalize();
   let i = this.bank || 0,
    n = new Nn().crossVectors(t, e);
   (this.obj.quaternion.setFromRotationMatrix(new Vt().makeBasis(e, n, t)), this.obj.rotateZ(i), this.obj.position.copy(this.pos));
  }
  get eta() {
   return this.done ? 0 : this.remaining / Math.max(this.v, 60) + (this.phase === "ignite" ? 0.5 : 0);
  }
  intercepted(t, e, i) {
   if (this.done) return;
   let n = this.game,
    s = n.fx;
   ((this.done = !0),
    (this.phase = "done"),
    (this.fate = "intercepted"),
    (this.deathPos = new Nn(t, e, i)),
    n.scene.remove(this.obj),
    s.airBurst(t, e, i, 0.8),
    (this.wreckBits = []));
   for (let o = 0; o < 4; o++)
    this.wreckBits.push({
     p: new Nn(t, e, i),
     v: new Nn((Math.random() - 0.5) * 30, 5 + Math.random() * 20, (Math.random() - 0.5) * 30).addScaledVector(this.dir, this.v * 0.5),
     t: 0,
    });
  }
  updateWreck(t) {
   let e = this.game.fx;
   for (let i = this.wreckBits.length - 1; i >= 0; i--) {
    let n = this.wreckBits[i];
    ((n.t += t),
     (n.v.y -= 20 * t),
     n.v.multiplyScalar(Math.exp(-0.3 * t)),
     n.p.addScaledVector(n.v, t),
     Math.random() < 0.7 &&
      e.smoke.spawn(
       n.p.x,
       n.p.y,
       n.p.z,
       (Math.random() - 0.5) * 2,
       (Math.random() - 0.5) * 2,
       (Math.random() - 0.5) * 2,
       2.4 + Math.random() * 2,
       1.4,
       6,
       0.55,
       0,
       [0.12, 0.11, 0.1],
       [0.4, 0.38, 0.36],
       0.4,
       0,
       0.2,
      ),
     Math.random() < 0.45 && e.fire.spawn(n.p.x, n.p.y, n.p.z, 0, 0, 0, 0.3, 1.6, 3.4, 0.9, 0, [3.5, 1.4, 0.3], [0.9, 0.2, 0.05], 1, 0, 0));
    let s = oe(n.p.x, n.p.z);
    n.p.y < s + 0.8 && (e.miniBlast(n.p.x, s, n.p.z, 0.3), this.wreckBits.splice(i, 1));
   }
  }
  update(t) {
   if (this.done) {
    (this.wreckBits && this.wreckBits.length && this.updateWreck(t), this.jatoBottle && this.updateBottle(t));
    return;
   }
   let e = this.game,
    i = e.fx;
   ((this.t += t), this.prev.copy(this.pos));
   let n = this.model;
   if (this.phase === "ignite") {
    let h = Dt(this.t / 0.5, 0, 1);
    (n.jatoPlume.userData.setStrength(0.2 + h * 0.8), n.jatoPlume.userData.tick(this.t));
    let d = new Nn(0, -0.26, -1.35).applyMatrix4(this.obj.matrixWorld);
    (Math.random() < 0.9 &&
     i.smoke.spawn(
      d.x,
      d.y,
      d.z,
      (Math.random() - 0.5) * 5,
      -1 - Math.random() * 3,
      (Math.random() - 0.5) * 5,
      2.5 + Math.random(),
      1.6,
      8,
      0.7,
      0,
      [0.95, 0.93, 0.9],
      [0.7, 0.68, 0.65],
      1.2,
      0,
      0.3,
     ),
     tv(i, d, 1500 + 900 * h, 16756848),
     e.droneSound && e.droneSound(this, 0.5),
     this.t >= 0.5 && ((this.phase = "boost"), (this.tBoost = 0)));
    return;
   }
   if (this.phase === "boost") {
    ((this.tBoost += t), (this.v = Math.min(76, this.v + 46 * t)), n.jatoPlume.userData.setStrength(1), n.jatoPlume.userData.tick(this.t));
    let h = new Nn(0, -0.26, -1.5).applyMatrix4(this.obj.matrixWorld);
    for (this.trailAcc += this.v * t; this.trailAcc > 2.4;)
     ((this.trailAcc -= 2.4),
      i.smoke.spawn(
       h.x - this.dir.x * this.trailAcc,
       h.y - this.dir.y * this.trailAcc,
       h.z - this.dir.z * this.trailAcc,
       (Math.random() - 0.5) * 2,
       (Math.random() - 0.5) * 2 + 0.5,
       (Math.random() - 0.5) * 2,
       5 + Math.random() * 3,
       1.5,
       9,
       0.7,
       0,
       [0.95, 0.94, 0.92],
       [0.7, 0.69, 0.67],
       0.4,
       0,
       0.2,
      ));
    (tv(i, h, 1100, 16754784), e.droneSound && e.droneSound(this, 0.8), this.tBoost > 1.9 && ((this.phase = "climb"), this.dropBottle()));
   } else ((this.v += (zE - this.v) * (1 - Math.exp(-0.7 * t))), this.t > 0.2 && e.droneSound && e.droneSound(this, 1));
   let s = this.target.x - this.pos.x,
    o = this.target.z - this.pos.z,
    a = Math.hypot(s, o);
   if (((this.remaining = a), (this.alt = this.pos.y - oe(this.pos.x, this.pos.z)), this.phase !== "boost")) {
    let h = Math.atan2(s, o),
     d = Bc(h - this.psi),
     p = Dt(d, -0.45 * t, 0.45 * t);
    ((this.psi += p), (this.bank = Yt(this.bank || 0, Dt(-d * 2.2, -0.45, 0.45), 1 - Math.exp(-3 * t))));
    let f = Math.sin(this.psi),
     u = Math.cos(this.psi),
     x = oe(this.pos.x, this.pos.z);
    for (let g = 150; g <= 1500; g += 150) x = Math.max(x, oe(this.pos.x + f * g, this.pos.z + u * g) - g * 0.04);
    let m;
    a < 900
     ? (this.phase !== "dive" && ((this.phase = "dive"), e.onDroneDive && e.onDroneDive(this)),
       (m = Dt(Math.atan2(this.target.y + 2 - this.pos.y, Math.max(a, 20)), -0.85, 0.1)),
       (this.gam += Dt(m - this.gam, -0.5 * t, 0.5 * t)))
     : ((this.yCmd += (x + UE - this.yCmd) * (1 - Math.exp(-0.9 * t))),
       (m = Dt((this.yCmd - this.pos.y) / 500, -0.22, 0.3)),
       this.phase === "climb" && Math.abs(this.yCmd - this.pos.y) < 25 && (this.phase = "cruise"),
       (this.gam += Dt(m - this.gam, -0.18 * t, 0.18 * t)));
   }
   let l = Math.cos(this.gam);
   if (
    (this.dir.set(l * Math.sin(this.psi), Math.sin(this.gam), l * Math.cos(this.psi)),
    this.pos.addScaledVector(this.dir, this.v * t),
    this.orient(),
    (n.prop.rotation.z += t * (this.phase === "ignite" ? 0 : 260)),
    (n.disc.material.opacity = this.phase === "ignite" ? 0 : 0.16),
    this.phase !== "boost" && Math.random() < 3 * t)
   ) {
    let h = new Nn(0, -0.1, -1.7).applyMatrix4(this.obj.matrixWorld);
    i.smoke.spawn(h.x, h.y, h.z, 0, 0, 0, 1.6, 0.4, 2.2, 0.16, 0, [0.7, 0.7, 0.7], [0.5, 0.5, 0.5], 0.5, 0, 0);
   }
   let c = oe(this.pos.x, this.pos.z);
   (this.pos.y < c + 1.5 && this.t > 1.5 ? this.impact() : this.phase === "dive" && a < 6 && this.impact(),
    this.jatoBottle && this.updateBottle(t));
  }
  dropBottle() {
   let t = this.game,
    e = this.model;
   if ((e.jatoPlume.userData.setStrength(0.001), this.jatoGone)) return;
   this.jatoGone = !0;
   let i = e.jato;
   (this.obj.updateMatrixWorld(!0),
    t.scene.attach(i),
    (this.jatoBottle = {
     obj: i,
     v: this.dir
      .clone()
      .multiplyScalar(this.v * 0.6)
      .add(new Nn(0, -3, 0)),
     w: new Nn(1.6, 0.9, 0.4),
     t: 0,
    }));
  }
  updateBottle(t) {
   let e = this.jatoBottle;
   if (!e) return;
   ((e.t += t), (e.v.y -= 9.8 * t), e.obj.position.addScaledVector(e.v, t), e.obj.rotateX(e.w.x * t), e.obj.rotateY(e.w.y * t));
   let i = oe(e.obj.position.x, e.obj.position.z);
   (e.obj.position.y < i + 0.3 || e.t > 8) && (this.game.scene.remove(e.obj), (this.jatoBottle = null));
  }
  impact() {
   this.impacted ||
    ((this.impacted = !0),
    (this.done = !0),
    (this.phase = "done"),
    (this.fate = "impact"),
    this.game.scene.remove(this.obj),
    this.game.onDroneImpact && this.game.onDroneImpact(this, this.pos.x, oe(this.pos.x, this.pos.z), this.pos.z));
  }
  dispose() {
   (this.game.scene.remove(this.obj), this.jatoBottle && this.game.scene.remove(this.jatoBottle.obj));
  }
 };
 var ie = (r, t, e, i, n, s, o = !0) => {
   let a = new ht(r, t);
   return (a.position.set(e, i, n), (a.castShadow = o), (a.receiveShadow = !0), s && s.add(a), a);
  },
  Te = (r, t, e, i = 2) => Ps(r, t, e, i);
 function nv(r, t) {
  let e = new kt(),
   i = new ht(new Jt(r, r, t, 24, 1).rotateZ(Math.PI / 2), w.rubber);
  ((i.castShadow = !0), e.add(i));
  let n = new ht(new Jt(r * 0.58, r * 0.58, t + 0.03, 16, 1).rotateZ(Math.PI / 2), w.metalOut);
  e.add(n);
  let s = new ht(new Jt(r * 0.2, r * 0.2, t + 0.08, 8, 1).rotateZ(Math.PI / 2), w.metalOutDark);
  e.add(s);
  for (let o = 0; o < 6; o++) {
   let a = new ht(new Jt(0.03, 0.03, t + 0.1, 5).rotateZ(Math.PI / 2), w.black),
    l = (o / 6) * Math.PI * 2;
   (a.position.set(0, Math.sin(l) * r * 0.36, Math.cos(l) * r * 0.36), e.add(a));
  }
  return (ls(e), e);
 }
 function FE(r) {
  let t = new kt(),
   e = { wheels: [], steerWheels: [], jacks: [] };
  for (let c of [-1, 1]) ie(Te(0.36, 0.55, 12.8), w.metalOutDark, c * 0.95, 1, -0.1, t);
  for (let c = -6; c <= 6; c += 2) ie(Te(2.2, 0.3, 0.3), w.metalOutDark, 0, 0.95, c, t);
  [4.4, 2.2, -2.9, -5.1].forEach((c, h) => {
   ie(Te(2.9, 0.22, 0.28), w.metalOutDark, 0, 0.64, c, t);
   for (let d of [-1, 1]) {
    let p = nv(0.64, 0.52),
     f = new kt();
    (f.position.set(d * 1.42, 0.64, c), f.add(p), t.add(f), e.wheels.push(p), h < 2 && e.steerWheels.push(f));
   }
  });
  for (let [c, h] of [
   [3.3, 3.5],
   [-4, 3.3],
  ])
   for (let d of [-1, 1]) (ie(Te(0.7, 0.14, h, 3), w.camo, d * 1.42, 1.5, c, t), ie(Te(0.1, 0.5, h, 3), w.camo, d * 1.74, 1.28, c, t));
  void 0;
  ie(Te(3, 0.28, 0.5, 2), w.metalOutDark, 0, 1.25, 6.35, t);
  for (let c of [-1, 1])
   (ie(Te(0.5, 0.28, 0.12), w.lamp, c * 1, 1.85, 6.27, t, !1),
    ie(Te(0.12, 0.12, 0.5), w.metalOutDark, c * 1.6, 3.2, 6.2, t),
    ie(Te(0.3, 0.5, 0.06), w.metalOutDark, c * 1.67, 3.15, 6.18, t));
  (ie(Te(2, 0.2, 1.2, 2), w.metalOutDark, 0, 3.78, 4.9, t),
   ie(new Jt(0.03, 0.03, 1.8, 5), w.black, -1, 4.6, 4.5, t),
   ie(new Jt(0.13, 0.16, 0.2, 10), w.lampWarm, 1, 3.95, 4.6, t, !1));
  for (let c of [-1, 1])
   (ie(new Jt(0.34, 0.34, 1.6, 14).rotateX(Math.PI / 2), w.paintGray, c * 1.45, 0.95, 0.6, t),
    ie(Te(0.5, 0.5, 1.1, 2), w.metalOutDark, c * 1.4, 1.05, -1.4, t));
  (ie(new Jt(0.12, 0.14, 2.4, 8), w.metalOutDark, -1.2, 3.1, 3.55, t), ie(Te(2.9, 0.26, 8.6, 3), w.camoDark, 0, 1.52, -2.3, t));
  for (let c of [-1, 1]) ie(Te(0.34, 1.69, 0.56, 2), w.metalOutDark, c * 0.95, 2.27, -6, t);
  ie(new Jt(0.115, 0.115, 2.2, 10).rotateZ(Math.PI / 2), w.metalOutDark, 0, 3.08, -6, t);
  for (let c of [-2.6, 1.2])
   (ie(Te(0.5, 1.5, 0.5, 2), w.metalOutDark, 0, 2.3, c, t), ie(Te(1.4, 0.35, 0.55, 2), w.metalOutDark, 0, 3.12, c, t));
  for (let c of [-6.5, -3.4])
   for (let h of [-1, 1]) {
    let d = new kt();
    (d.position.set(h * 1.78, 1.45, c), ie(Te(0.5, 0.28, 0.5), w.metalOutDark, h * 0.1, 0, 0, d));
    let p = ie(new Jt(0.09, 0.09, 1, 8), w.metalOut, h * 0.2, 0, 0, d),
     f = ie(new Jt(0.3, 0.34, 0.1, 12), w.metalOutDark, h * 0.2, 0, 0, d);
    (t.add(d), e.jacks.push({ g: d, leg: p, foot: f, sx: h }));
   }
  let n = new ht(
   new Qt(2.4, 0.55),
   new Zt({
    map: Xu([{ text: `لانچر ${r + 1}`, size: 76 }], { w: 512, h: 128, bg: "#1b1f18", fg: "#f1ead0", weight: 800 }),
    toneMapped: !1,
   }),
  );
  (n.position.set(1.455, 2.25, -1), (n.rotation.y = Math.PI / 2), t.add(n));
  let s = n.clone();
  ((s.position.x = -1.455), (s.rotation.y = -Math.PI / 2), t.add(s));
  let o = new kt();
  (o.position.set(0, 3.85, -6), t.add(o));
  let a = new kt();
  o.add(a);
  for (let c of [-1, 1]) ie(Te(0.2, 0.28, 9.8, 2), w.metalOutDark, c * 0.55, -0.56, 5, a);
  e.cradleRings = [];
  for (let c of [1.2, 4.6, 8]) e.cradleRings.push(ie(new Tn(0.56, 0.05, 6, 20), w.metalOutDark, 0, 0, c, a));
  let l = [];
  for (let c of [-1, 1]) {
   let h = new kt(),
    d = ie(new Jt(0.1, 0.1, 1, 8).rotateX(Math.PI / 2), w.pipeYellow, 0, 0, 0.5, h),
    p = ie(new Jt(0.06, 0.06, 1, 8).rotateX(Math.PI / 2), w.metalOut, 0, 0, 0.5, h);
   (h.position.set(c * 0.8, 1.75, -3.6), t.add(h), l.push({ g: h, cyl: d, pis: p, sx: c }));
  }
  const extras=new xi();trimVehicle(extras,w,false);extras.build(t);
  return (Object.assign(e, { tilt: o, cradle: a, rams: l, id: r }), ls(t), { group: t, parts: e });
 }
 function BE() {
  let r = new kt(),
   t = { wheels: [], steerWheels: [], jacks: [] };
  ie(Te(2, 0.8, 4.9, 3), w.olive, 0, 0.95, 0, r);
  (ie(Te(1.95, 0.35, 1.2, 3), w.olive, 0, 1.5, 1.95, r), ie(Te(2.1, 0.2, 0.3), w.metalOutDark, 0, 0.72, 2.55, r));
  for (let e of [-1, 1]) ie(Te(0.3, 0.2, 0.1), w.lamp, e * 0.7, 1.35, 2.54, r, !1);
  ie(Te(1.9, 0.1, 1.9, 3), w.metalOutDark, 0, 1.35, -1.55, r);
  for (let e of [-1, 1]) ie(Te(0.08, 0.5, 1.9, 3), w.olive, e * 0.98, 1.55, -1.55, r);
  ie(Te(1.9, 0.5, 0.08, 3), w.olive, 0, 1.55, -2.5, r);
  const extras=new xi();trimVehicle(extras,w,true);extras.build(r);
  for (let e of [1.55, -1.5])
   for (let i of [-1, 1]) {
    let n = nv(0.44, 0.3),
     s = new kt();
    (s.position.set(i * 0.98, 0.44, e), s.add(n), r.add(s), t.wheels.push(n), e > 0 && t.steerWheels.push(s));
   }
  return (ls(r), { group: r, parts: t });
 }
 var HE = {
   tel: {
    wheelbase: 7.4,
    track: 2.8,
    maxSpeed: 19,
    maxRev: 6,
    accel: 4.2,
    brake: 9,
    maxSteer: 0.5,
    hw: 1.55,
    offsets: [-4.6, -2.3, 0, 2.3, 4.8],
    r: 1.6,
    len: 13.4,
    ride: 0,
    ax: [-5.1, 4.4],
   },
   jeep: {
    wheelbase: 3.05,
    track: 1.96,
    maxSpeed: 29,
    maxRev: 9,
    accel: 8.5,
    brake: 14,
    maxSteer: 0.62,
    hw: 1,
    offsets: [-1.3, 0, 1.5],
    r: 1.1,
    len: 5,
    ride: 0,
    ax: [-1.5, 1.55],
   },
  },
  rh = class {
   constructor(t, e, i = 0) {
    ((this.game = t), (this.kind = e), (this.id = i), (this.p = HE[e]));
    let n = e === "tel" ? FE(i) : BE();
    ((this.group = n.group),
     (this.parts = n.parts),
     this.group.traverse((s) => {
      s.isMesh && (s.matrixAutoUpdate = !0);
     }),
     t.scene.add(this.group),
     (this.pos = { x: 0, z: 0 }),
     (this.y = 0),
     (this.heading = 0),
     (this.speed = 0),
     (this.steer = 0),
     (this.pitch = 0),
     (this.roll = 0),
     (this.pitchS = 0),
     (this.rollS = 0),
     (this.bob = 0),
     (this.occupied = !1),
     (this.deployed = !1),
     (this.jackT = 0),
     (this.elevation = 0),
     (this.tilt = 0),
     (this.missile = null),
     (this.accelS = 0),
     (this.spin = 0),
     (this.state = "bay"),
     (this.assigned = !1),
     (this.slot = null),
     (this.padId = -1),
     (this.consoleObj = null),
     (this.input = { throttle: 0, steer: 0, hand: !1 }),
     (this.auto = !1),
     (this.exhaustT = 0));
   }
   attachDrones(t = 5) {
    let e = iv(t);
    ((this.rack = e), (this.missile = { group: e.group, rack: e, isRack: !0 }), this.parts.cradle.add(e.group));
    for (let i of this.parts.cradleRings) i.visible = !1;
    this.missileType = "drone";
   }
   attachMissile(t, e = 5) {
    if (t === "drone") {
     this.attachDrones(e);
     return;
    }
    for (let i of this.parts.cradleRings) i.visible = !0;
    ((this.rack = null),
     (this.missile = rf(t)),
     this.parts.cradle.add(this.missile.group),
     this.missile.group.position.set(0, 0, 0.2),
     (this.missileType = t));
   }
   place(t, e, i) {
    ((this.pos.x = t),
     (this.pos.z = e),
     (this.heading = i),
     (this.speed = 0),
     (this.steer = 0),
     (this.y = Sa(t, e)),
     (this.pitch = 0),
     (this.roll = 0),
     (this.pitchS = 0),
     (this.rollS = 0),
     this.applyTransform());
   }
   fwd() {
    return { x: Math.sin(this.heading), z: Math.cos(this.heading) };
   }
   side(t = 1) {
    return { x: Math.cos(this.heading) * t, z: -Math.sin(this.heading) * t };
   }
   worldPoint(t, e) {
    let i = Math.cos(this.heading),
     n = Math.sin(this.heading);
    return { x: this.pos.x + t * i + e * n, z: this.pos.z - t * n + e * i };
   }
   doorPoint() {
    return this.worldPoint(this.kind === "tel" ? 2.5 : 1.7, this.kind === "tel" ? 5.35 : 0.5);
   }
   exitPoint() {
    return this.worldPoint(this.kind === "tel" ? 3.5 : 2.3, this.kind === "tel" ? 5.35 : 0.5);
   }
   circles() {
    let t = this.fwd();
    return this.p.offsets.map((e) => ({ x: this.pos.x + t.x * e, z: this.pos.z + t.z * e, r: this.p.r }));
   }
   update(t, e) {
    let i = this.p;
    if (this.deployed) ((this.jackT = Math.min(1, this.jackT + t / 3.2)), (this.speed = 0));
    else if (this.occupied || this.auto) {
     let y = this.input,
      v = y.throttle,
      M = 0;
     if (
      (v > 0
       ? (M = this.speed < -0.4 ? i.brake : i.accel * (1 - Math.pow(Math.max(0, this.speed) / i.maxSpeed, 2)))
       : v < 0 && (M = this.speed > 0.4 ? -i.brake : -i.accel * 0.7 * (1 - Math.pow(Math.max(0, -this.speed) / i.maxRev, 2))),
      v > 0 ? (M *= v) : v < 0 && (M *= -v),
      v < 0 && (M = -Math.abs(M)),
      v === 0)
     ) {
      let _ = 1.5 + this.speed * this.speed * 0.012;
      M = -Math.sign(this.speed) * Math.min(Math.abs(this.speed) / Math.max(t, 0.001), _);
     }
     (y.hand && (M = -Math.sign(this.speed) * Math.min(Math.abs(this.speed) / Math.max(t, 0.001), i.brake * 1.6)),
      (M -= 9.8 * Math.sin(this.pitch) * 0.55),
      (this.speed += M * t),
      (this.speed = Dt(this.speed, -i.maxRev, i.maxSpeed)));
     let S = i.maxSteer / (1 + Math.abs(this.speed) * (this.kind === "tel" ? 0.09 : 0.06));
     this.steer = Xe(this.steer, y.steer * S, 5, t);
     let E = (this.speed / i.wheelbase) * Math.tan(this.steer);
     ((this.heading += E * t), (this.accelS = Xe(this.accelS, M, 6, t)));
    } else ((this.speed = Xe(this.speed, 0, 3, t)), (this.steer = Xe(this.steer, 0, 4, t)), (this.accelS = Xe(this.accelS, 0, 6, t)));
    let n = this.fwd();
    if(this.speed!==0||this.occupied||this.auto){
    const increments=Math.max(1,Math.ceil(Math.abs(this.speed*t)/(.25*this.p.r)))
    for(let step=0;step<increments;step++){
     this.pos.x+=n.x*this.speed*t/increments;this.pos.z+=n.z*this.speed*t/increments
     let y = 0,
      v = 0,
      M = !1;
     for (let S of this.circles()) {
      let E = { x: S.x, z: S.z };
      e.collide(E, S.r, this.y) && ((y += E.x - S.x), (v += E.z - S.z), (M = !0));
     }
     if (M) {
      let S = this.p.offsets.length;
      ((this.pos.x += (y / S) * 1.6), (this.pos.z += (v / S) * 1.6), Math.hypot(y, v) > 0.02 && (this.speed *= 0.82));
     }
    }
    }
    let s = i.track / 2,
     [o, a] = i.ax,
     l = Math.sin(this.heading),
     c = Math.cos(this.heading),
     h = (y, v) => ji(this.pos.x + y * c + v * l, this.pos.z - y * l + v * c, this.y + 1.5),
     d = h(s, a),
     p = h(-s, a),
     f = h(s, o),
     u = h(-s, o),
     x = (d + p) / 2,
     m = (f + u) / 2,
     g = (x + m) / 2;
    ((this.pitch = Math.atan2(x - m, a - o)),
     (this.roll = Math.atan2((d + f) / 2 - (p + u) / 2, i.track)),
     (this.y = Xe(this.y, g, 14, t)),
     (this.pitchS = Xe(this.pitchS, this.pitch - this.accelS * 0.004, 8, t)),
     (this.rollS = Xe(this.rollS, this.roll + this.speed * this.steer * 0.012, 8, t)),
     (this.spin += (this.speed / 0.6) * t));
    for (let y of this.parts.wheels) y.rotation.x = this.spin;
    for (let y of this.parts.steerWheels) y.rotation.y = this.steer * 0.9;
    (this.kind === "tel" && this.updateTEL(t), this.applyTransform());
   }
   updateTEL(t) {
    let e = Ue(0, 1, this.jackT);
    for (let n of this.parts.jacks) {
     let s = 1 - e,
      o = 0.35 + e * 1.1;
     ((n.leg.scale.y = o), (n.leg.position.y = -o / 2 + 0.05), (n.foot.position.y = -o + 0.05));
    }
    ((this.parts.cradle.rotation.x = -w0(this.elevation)),
     (this.parts.tilt.rotation.z = w0(this.tilt)),
     this.parts.tilt.updateMatrix(),
     this.parts.cradle.updateMatrix());
    let i = new R(0, -0.6, 4.2).applyMatrix4(this.parts.cradle.matrix).applyMatrix4(this.parts.tilt.matrix);
    for (let n of this.parts.rams) {
     let s = n.g.position,
      o = new R(n.sx * 0.55, i.y, i.z),
      l = o.clone().sub(s).length();
     (n.g.lookAt(n.g.parent.localToWorld(o.clone())),
      (n.cyl.scale.z = Math.min(l, 1.8)),
      (n.cyl.position.z = Math.min(l, 1.8) / 2),
      (n.pis.scale.z = Math.max(0.05, l - 1)),
      (n.pis.position.z = 1 + Math.max(0.05, l - 1) / 2 - 0.5));
    }
   }
   applyTransform() {
    let t = this.group;
    (t.position.set(this.pos.x, this.y + this.p.ride + (this.y> -12&&((Math.abs(this.pos.x)<6 && this.pos.z>-78 && this.pos.z<490)||fromRoad(this.pos.x,this.pos.z)<5.45)?.05:0) + (this.axBob || 0), this.pos.z),
     t.rotation.set(-this.pitchS + (this.axPitch || 0), this.heading, this.rollS + (this.axRoll || 0), "YXZ"),
     t.updateMatrixWorld(!0));
   }
   missileBase() {
    let t = new R();
    return (this.parts.cradle.localToWorld(t.set(0, 0, 0.2)), t);
   }
   missileAxis() {
    let t = new Fe();
    return (this.parts.cradle.getWorldQuaternion(t), new R(0, 0, 1).applyQuaternion(t));
   }
  },
  ff = class {
   constructor(t, e) {
    ((this.game = t), (this.vehicle = e), (this.group = new kt()));
    let i = this.group;
    for (let a = 0; a < 3; a++) {
     let l = (a / 3) * Math.PI * 2;
     ie(new Jt(0.025, 0.03, 0.95, 6), w.metalOutDark, Math.cos(l) * 0.3, 0.45, Math.sin(l) * 0.3, i).rotation.set(
      Math.sin(l) * 0.3,
      0,
      -Math.cos(l) * 0.3,
     );
    }
    ie(Te(0.9, 0.12, 0.6, 1), w.metalOutDark, 0, 0.98, 0, i);
    let n = ie(Te(0.85, 0.32, 0.55, 1), w.olive, 0, 1.15, 0, i);
    ((this.canvas = Oi(256, 128)), (this.ctx = this.canvas.getContext("2d")), (this.tex = new vi(this.canvas)), (this.tex.colorSpace = ke));
    let s = new ht(new Qt(0.62, 0.3), new Zt({ map: this.tex, toneMapped: !1 }));
    (s.position.set(0, 1.33, 0.12), (s.rotation.x = -0.9), i.add(s), ie(Te(0.4, 0.04, 0.12, 1), w.black, 0, 1.31, 0.3, i));
    let o = ie(new Jt(0.02, 0.025, 0.12, 6), w.black, 0.28, 1.35, 0.12, i);
    ie(new Be(0.035, 8, 6), w.lampRed, 0.28, 1.42, 0.12, i, !1);
    for (let a = 0; a < 4; a++) ie(new Jt(0.02, 0.02, 0.02, 8), a % 2 ? w.lampGreen : w.lampRed, -0.3 + a * 0.07, 1.33, 0.3, i, !1);
    ((this.cableMesh = null), (this.label = 0), this.draw(0, 0, "آماده"), t.scene.add(i));
   }
   place(t, e, i) {
    (this.group.position.set(t, ji(t, e), e), (this.group.rotation.y = i), (this.pos = { x: t, z: e }));
    let n = this.vehicle,
     s = new R(t, this.group.position.y + 0.1, e),
     o = n.worldPoint(1, -6.6),
     a = new R(o.x, n.y + 1, o.z),
     l = s.clone().lerp(a, 0.5);
    l.y = Math.min(s.y, a.y) - 0 + 0.04;
    let c = new Nr([
     s,
     s
      .clone()
      .lerp(l, 0.5)
      .setY(s.y + 0.02),
     l.setY(s.y + 0.03),
     a
      .clone()
      .lerp(l, 0.5)
      .setY(s.y + 0.04),
     a,
    ]);
    ((this.cableMesh = new ht(new zr(c, 24, 0.035, 5, !1), w.black)),
     (this.cableMesh.castShadow = !1),
     this.game.scene.add(this.cableMesh));
   }
   draw(t, e, i) {
    let n = this.ctx,
     s = 256,
     o = 128;
    ((n.fillStyle = "#04120a"),
     n.fillRect(0, 0, s, o),
     (n.strokeStyle = "#3aff8a"),
     (n.lineWidth = 2),
     n.strokeRect(3, 3, s - 6, o - 6),
     (n.fillStyle = "#7dffb0"),
     (n.font = "700 22px Vazirmatn, sans-serif"),
     (n.textAlign = "center"),
     (n.direction = "rtl"),
     n.fillText(tx(i), s / 2, 32),
     (n.font = "600 20px Vazirmatn, sans-serif"),
     n.fillText(tx(`زاویه ${t.toFixed(1)}\xB0`), s / 2, 70),
     n.fillText(tx(`انحراف ${e.toFixed(1)}\xB0`), s / 2, 100),
     (this.tex.needsUpdate = !0));
   }
   update(t, e) {
    ((this.lblT = (this.lblT || 0) + 1), this.lblT % 8 === 0 && this.draw(t.elevation, t.tilt, e));
   }
   dispose() {
    (this.game.scene.remove(this.group), this.cableMesh && this.game.scene.remove(this.cableMesh));
   }
  };
 var oh = new R(0, 1, 0),
  pf = 8.3,
  Is = {
   normal: { name: "عادی", a: 1, kh: 1, kv: 2, v: 1 },
   lofted: {
    name: "پرتابی (اوج بلند)",
    a: 1.7,
    kh: 0.75,
    kv: 2.7,
    v: 0.9,
   },
   flat: { name: "تخت (کم‌ارتفاع)", a: 0.4, kh: 1.3, kv: 1.25, v: 1.1 },
  };
 function GE(r, t, e = Is.normal) {
  let i = t.x - r.x,
   n = t.z - r.z,
   s = Math.hypot(i, n),
   o = i / s,
   a = n / s,
   l = Dt(0.3 * s, 650, 7500) * e.a,
   c = Dt(0.24 * s, 650, 4200),
   h = c * e.kh,
   d = c * e.kv,
   p = { s: 0, y: r.y },
   f = { s: 0.03 * s, y: r.y + l * 1.4 },
   u = { s: s - h, y: t.y + d },
   x = { s, y: t.y },
   m = Math.round(Dt(s / 14, 700, 3200)),
   g = [],
   y = [0],
   v = null;
  for (let E = 0; E <= m; E++) {
   let _ = E / m,
    b = 1 - _,
    P = b * b * b * p.s + 3 * b * b * _ * f.s + 3 * b * _ * _ * u.s + _ * _ * _ * x.s,
    C = b * b * b * p.y + 3 * b * b * _ * f.y + 3 * b * _ * _ * u.y + _ * _ * _ * x.y,
    I = new R(r.x + o * P, C, r.z + a * P);
   (g.push(I), v && y.push(y[E - 1] + I.distanceTo(v)), (v = I));
  }
  let M = y[m];
  return {
   at: (E, _ = new R()) => {
    E = Dt(E, 0, M);
    let b = 0,
     P = m;
    for (; P - b > 1;) {
     let I = (b + P) >> 1;
     y[I] <= E ? (b = I) : (P = I);
    }
    let C = (E - y[b]) / Math.max(1e-6, y[P] - y[b]);
    return _.copy(g[b]).lerp(g[P], C);
   },
   total: M,
   d: s,
   hx: o,
   hz: a,
   pts: g,
   lens: y,
  };
 }
 var mf = class {
  constructor(t, e, i, n, s = {}) {
   ((this.game = t),
    (this.vehicle = e),
    (this.type = n),
    (this.kind = "missile"),
    (this.profile = s.profile || "normal"),
    (this.prof = Is[this.profile] || Is.normal),
    (this.wh = Hi[n] || Hi.he),
    (this.target = { x: i.x, z: i.z, y: oe(i.x, i.z) }));
   let o = e.missile;
   this.model = o;
   let a = e.missileBase(),
    l = e.missileAxis();
   ((this.origin = a.clone().addScaledVector(l, pf)),
    (this.path = GE({ x: this.origin.x, z: this.origin.z, y: this.origin.y }, this.target, this.prof)),
    (this.d = this.path.d),
    (this.vmax = Dt(this.d * 0.062, 230, 620) * this.prof.v),
    (this.sepDist = Dt(0.2 * this.d, 650, 3200)),
    (this.group = new kt()),
    t.scene.add(this.group),
    t.scene.attach(o.group),
    this.group.add(o.group),
    this.group.position.copy(this.origin),
    this.orient(l),
    o.group.position.set(0, 0, -pf),
    o.group.quaternion.identity(),
    (this.plume = Ea(1)),
    this.plume.position.set(0, 0, -.095),
    o.group.add(this.plume),
    this.plume.userData.setStrength(0.001),
    (this.phase = "ignite"),
    (this.t = 0),
    (this.sArc = 0),
    (this.v = 0),
    (this.pos = this.origin.clone()),
    (this.dir = l.clone()),
    (this.prev = this.origin.clone()),
    (this.sepDone = !1),
    (this.done = !1),
    (this.impacted = !1),
    (this.rnd = Si(99)),
    (this.px = new R(1, 0, 0)),
    (this.trailAcc = 0),
    (this.booster = null),
    (this.remaining = this.d),
    (this.heat = null),
    (e.missile = null),
    (e.state = "launched"),
    t.fx.launchBlast(this.origin.x, e.y, this.origin.z),
    t.onLaunchStart && t.onLaunchStart(this));
  }
  orient(t) {
   let e = t.clone().normalize(),
    i = new R().crossVectors(oh, e);
   (i.lengthSq() < 1e-4 ? i.copy(this.px || new R(1, 0, 0)) : i.normalize(), (this.px = i.clone()));
   let n = new R().crossVectors(e, i),
    s = new Vt().makeBasis(i, n, e);
   this.group.quaternion.setFromRotationMatrix(s);
  }
  get eta() {
   if (this.done) return 0;
   let t = Math.max(0, this.path.total - this.sArc);
   return this.phase === "ignite" ? Math.max(0, 2.4 - this.t) + t / (this.vmax * 0.85) : t / Math.max(this.v, this.vmax * 0.7);
  }
  basePos(t = new R()) {
   return t.copy(this.pos).addScaledVector(this.dir, -pf);
  }
  intercepted(t, e, i) {
   if (this.done) return;
   let n = this.game;
   ((this.done = !0),
    (this.phase = "done"),
    (this.fate = "intercepted"),
    (this.impacted = !1),
    (this.deathPos = new R(t, e, i)),
    n.scene.remove(this.group),
    n.fx.flash(0, 0, 0, 0, 0),
    n.rocketSound && n.rocketSound(0, this),
    n.fx.airBurst(t, e, i, 1.35),
    (this.wreckBits = []));
   for (let s = 0; s < 7; s++)
    this.wreckBits.push({
     p: new R(t, e, i),
     v: new R((Math.random() - 0.5) * 60, 10 + Math.random() * 40, (Math.random() - 0.5) * 60).addScaledVector(this.dir, this.v * 0.35),
     t: 0,
    });
  }
  updateWreck(t) {
   let e = this.game.fx;
   for (let i = this.wreckBits.length - 1; i >= 0; i--) {
    let n = this.wreckBits[i];
    ((n.t += t),
     (n.v.y -= 22 * t),
     n.v.multiplyScalar(Math.exp(-0.25 * t)),
     n.p.addScaledVector(n.v, t),
     Math.random() < 0.8 &&
      e.smoke.spawn(
       n.p.x,
       n.p.y,
       n.p.z,
       (Math.random() - 0.5) * 3,
       (Math.random() - 0.5) * 3,
       (Math.random() - 0.5) * 3,
       3 + Math.random() * 3,
       2.2,
       9,
       0.6,
       0,
       [0.12, 0.11, 0.1],
       [0.4, 0.38, 0.36],
       0.4,
       0,
       0.2,
      ),
     Math.random() < 0.5 && e.fire.spawn(n.p.x, n.p.y, n.p.z, 0, 0, 0, 0.3, 2.4, 5, 0.9, 0, [3.5, 1.4, 0.3], [0.9, 0.2, 0.05], 1, 0, 0),
     n.p.y < oe(n.p.x, n.p.z) + 1 &&
      (e.explode(n.p.x, oe(n.p.x, n.p.z), n.p.z, { radius: 9, fire: [1, 0.6, 0.2], noDecal: !0 }), this.wreckBits.splice(i, 1)));
   }
  }
  update(t) {
   if (this.done) {
    (this.booster && this.updateBooster(t),
     this.wreckBits && this.wreckBits.length && this.updateWreck(t),
     this.burrow && this.updateBurrow(t));
    return;
   }
   let e = this.game,
    i = e.fx;
   if (((this.t += t), this.phase === "cluster")) {
    (this.updateCluster(t), this.booster && this.updateBooster(t));
    return;
   }
   if (this.phase === "ignite") {
    kindle(this)
    if(this.t>=2.4){this.phase="boost";this.tBoost=0;e.onLiftoff?.(this)}
    return
   }
   if ((this.prev.copy(this.pos), this.phase === "boost"))
    ((this.tBoost += t),
     this.v < this.vmax ? (this.v += Dt(20 + 24 * this.tBoost, 20, 80) * t) : (this.v += (this.vmax - this.v) * t * 0.2));
   else {
    let c = this.dir.y;
    ((this.v += (-c * 9.8 * 2.4 + 6) * t), (this.v = Dt(this.v, this.vmax * 0.8, this.vmax * 1.7)));
   }
   ((this.sArc += this.v * t), this.path.at(this.sArc, this.pos));
   let n = this.path.at(this.sArc - 3),
    s = this.path.at(this.sArc + 3);
   (this.dir.copy(s).sub(n).normalize(), this.group.position.copy(this.pos), this.orient(this.dir));
   let o = Math.hypot(this.target.x - this.pos.x, this.target.z - this.pos.z);
   ((this.remaining = o), (this.alt = this.pos.y - oe(this.pos.x, this.pos.z)));
   let a = this.basePos();
   if (this.phase === "boost") {
    (this.plume.userData.setStrength(1), this.plume.userData.tick(this.t), (this.trailAcc += this.v * t));
    let c = 4.5,
     h = this.dir,
     d = 0;
    for (; this.trailAcc >= c && d < 12;) {
     ((this.trailAcc -= c), d++);
     let p = this.trailAcc / Math.max(1, this.v * t),
      f = a.x - h.x * this.trailAcc,
      u = a.y - h.y * this.trailAcc,
      x = a.z - h.z * this.trailAcc,
      m = 2.2 + Math.random();
     i.smoke.spawn(
      f,
      u,
      x,
      (Math.random() - 0.5) * 3,
      (Math.random() - 0.5) * 3 + 0.8,
      (Math.random() - 0.5) * 3,
      7 + Math.random() * 4,
      m,
      13 + Math.random() * 5,
      0.62,
      0,
      [0.9, 0.88, 0.84],
      [0.62, 0.6, 0.58],
      0.3,
      -0.05,
      (Math.random() - 0.5) * 0.4,
     );
    }
    if (this.t < 7.5) {
     let p = 1 - this.t / 7.5;
     i.flash(0, a.x, a.y - 3, a.z, 2400 * p * p + 200, 16754784);
    } else i.flash(0, a.x, a.y, a.z, 0);
    e.rocketSound && e.rocketSound(1, this);
   } else
    this.phase === "dive" &&
     (Math.random() < 0.6 &&
      i.spark.spawn(
       this.pos.x - this.dir.x * 3.5,
       this.pos.y - this.dir.y * 3.5,
       this.pos.z - this.dir.z * 3.5,
       0,
       0,
       0,
       0.5,
       2.6,
       0.5,
       0.9,
       0,
       [3.5, 1.6, 0.5],
       [1.2, 0.3, 0.05],
       1,
       0,
       0,
      ),
     e.rocketSound && e.rocketSound(0, this));
   if (this.wh.cluster && this.phase === "dive" && !this.clustered) {
    let c = this.v * Math.hypot(this.dir.x, this.dir.z);
    if (o < c * 2.2 && (o < this.clusterReach(c) || this.alt < 70)) {
     this.dispense();
     return;
    }
   }
   !this.sepDone && this.phase === "boost" && o < this.sepDist && this.dir.y < 0.35 && this.separate();
   let l = oe(this.pos.x, this.pos.z);
   ((this.sArc >= this.path.total - 0.5 || this.pos.y < l + 2) && this.impact(), this.booster && this.updateBooster(t));
  }
  separate() {
   ((this.sepDone = !0), (this.phase = "dive"));
   let t = this.game,
    e = t.fx,
    i = this.model;
   this.plume.userData.setStrength(0.001);
   let n = i.booster;
   (this.group.updateMatrixWorld(!0), t.scene.attach(n));
   let s = new R().crossVectors(this.dir, oh).normalize(),
    o = this.dir
     .clone()
     .multiplyScalar(this.v * 0.78)
     .addScaledVector(s, 7)
     .addScaledVector(oh, -5);
   ((this.booster = { obj: n, vel: o, w: new R((Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 1.2, 1.6 + Math.random()), t: 0 }),
    (this.v += 9));
   let a = this.pos.clone().addScaledVector(this.dir, -pf + 5.4);
   for (let l = 0; l < 26; l++) {
    let c = Math.random() * 6.28;
    e.spark.spawn(
     a.x,
     a.y,
     a.z,
     Math.cos(c) * 14 + this.dir.x * this.v,
     Math.sin(c) * 14 + this.dir.y * this.v,
     (Math.random() - 0.5) * 14 + this.dir.z * this.v,
     0.5 + Math.random() * 0.6,
     2.2,
     0.4,
     1,
     0,
     [4, 2.4, 1],
     [1.4, 0.3, 0.05],
     0.8,
     0,
     0,
    );
   }
   for (let l = 0; l < 12; l++)
    e.smoke.spawn(
     a.x,
     a.y,
     a.z,
     (Math.random() - 0.5) * 10,
     (Math.random() - 0.5) * 10,
     (Math.random() - 0.5) * 10,
     3 + Math.random() * 3,
     3,
     12,
     0.7,
     0,
     [0.95, 0.92, 0.85],
     [0.7, 0.68, 0.65],
     0.5,
     0,
     0,
    );
   (e.flash(0, a.x, a.y, a.z, 4500, 16773312), t.onSeparation && t.onSeparation(this));
  }
  updateBooster(t) {
   let e = this.booster,
    i = this.game.fx;
   if (!e || e.dead) return;
   if (
    ((e.t += t),
    e.vel.multiplyScalar(Math.exp(-0.55 * t)),
    (e.vel.y -= 12.5 * t),
    e.obj.position.addScaledVector(e.vel, t),
    e.obj.rotateX(e.w.x * t),
    e.obj.rotateY(e.w.y * t),
    e.obj.rotateZ(e.w.z * t),
    Math.random() < 0.7)
   ) {
    let s = e.obj.position;
    i.smoke.spawn(
     s.x,
     s.y,
     s.z,
     (Math.random() - 0.5) * 2,
     0,
     (Math.random() - 0.5) * 2,
     4,
     2,
     9,
     0.5,
     0,
     [0.5, 0.48, 0.46],
     [0.4, 0.38, 0.36],
     0.4,
     0,
     0,
    );
   }
   if (Math.random() < 0.3) {
    let s = e.obj.position;
    i.fire.spawn(s.x, s.y, s.z, 0, 0, 0, 0.35, 2, 4, 0.9, 0, [3, 1.2, 0.3], [0.8, 0.2, 0.05], 1, 0, 0);
   }
   let n = oe(e.obj.position.x, e.obj.position.z);
   if (e.obj.position.y < n + 1) {
    e.dead = !0;
    let s = e.obj.position;
    (this.game.scene.remove(e.obj),
     i.explode(s.x, n + 0.5, s.z, { radius: 14, fire: [1, 0.6, 0.2] }),
     this.game.onBoosterLanded && this.game.onBoosterLanded(s));
   }
  }
  impact() {
   if (this.impacted) return;
   ((this.impacted = !0), (this.done = !0), (this.phase = "done"));
   let t = this.game,
    e = this.pos,
    i = oe(this.target.x, this.target.z),
    n = this.sArc >= this.path.total - 0.5 ? this.target.x : e.x,
    s = this.sArc >= this.path.total - 0.5 ? this.target.z : e.z;
   (this.wh.delay || t.scene.remove(this.group),
    (this.impactDir = this.dir.clone()),
    (this.impactV = this.v),
    t.fx.flash(0, 0, 0, 0, 0),
    t.rocketSound && t.rocketSound(0, this),
    t.onImpact && t.onImpact(this, n, oe(n, s), s));
  }
  startBurrow(t, e, i) {
   ((this.burrow = { t: 0, gy: e, v: Math.min(this.impactV || 300, 150) }), this.group.position.set(t, e + 0.4, i));
  }
  updateBurrow(t) {
   let e = this.burrow,
    i = this.game.fx,
    n = this.impactDir;
   e.t += t;
   let s = e.v * Math.exp(-2.6 * e.t);
   (this.group.position.addScaledVector(n, s * t),
    Math.random() < 0.7 &&
     i.smoke.spawn(
      this.group.position.x,
      e.gy + 0.5,
      this.group.position.z,
      (Math.random() - 0.5) * 6,
      2 + Math.random() * 6,
      (Math.random() - 0.5) * 6,
      3 + Math.random() * 3,
      2,
      12,
      0.7,
      0,
      [0.6, 0.48, 0.34],
      [0.4, 0.34, 0.27],
      0.8,
      0.3,
      0.3,
     ),
    (e.t > 1 || this.group.position.y < e.gy - 8) && (this.game.scene.remove(this.group), (this.burrow = null)));
  }
  clusterReach(t) {
   let e = oe(this.target.x, this.target.z),
    i = this.pos.y,
    n = this.v * 0.92 * this.dir.y + 10,
    s = 0,
    o = 1 - Math.exp(-1.6 * 0.05);
   for (let a = 0; a < 160 && i > e + 0.6; a++) ((n -= 9.8 * 2 * 0.05), n < -62 && (n += (-62 - n) * o), (i += n * 0.05), (s += 0.05));
   return ((t * 0.92) / 1.5) * (1 - Math.exp(-1.5 * s));
  }
  dispense() {
   let t = this.game,
    e = t.fx;
   ((this.clustered = !0),
    (this.phase = "cluster"),
    t.scene.remove(this.group),
    e.airBurst(this.pos.x, this.pos.y, this.pos.z, 0.7),
    t.audio && t.audio.separation && t.audio.separation());
   let i = this.wh.cluster,
    n = new R().crossVectors(this.dir, oh);
   (n.lengthSq() < 1e-4 && n.set(1, 0, 0), n.normalize(), (this.bits = []));
   let s = this.rnd;
   for (let a = 0; a < i; a++) {
    let l = this.dir
     .clone()
     .multiplyScalar(this.v * (0.88 + s() * 0.04 * 2))
     .addScaledVector(n, (s() - 0.5) * 160)
     .addScaledVector(oh, (s() - 0.5) * 50 + 10);
    (l.addScaledVector(this.dir, (s() - 0.5) * 46),
     this.bits.push({ p: this.pos.clone().addScaledVector(n, (s() - 0.5) * 3), v: l, dead: !1, t: 0 }));
   }
   let o = new Jt(0.16, 0.16, 0.7, 6).rotateX(Math.PI / 2);
   ((this.bitMesh = new Ri(o, new ee({ color: 4872758, roughness: 0.6, metalness: 0.4 }), i)),
    (this.bitMesh.frustumCulled = !1),
    (this.bitMesh.castShadow = !1),
    t.scene.add(this.bitMesh),
    (this.bitDummy = new we()),
    (this.bitsAlive = i),
    (this.landed = 0),
    t.onDispense && t.onDispense(this));
  }
  updateCluster(t) {
   let e = this.game,
    i = e.fx,
    n = this.bitDummy,
    s = 0,
    o = 0,
    a = 0,
    l = 0,
    c = 0,
    h = 0,
    d = 0,
    p = Math.exp(-1.5 * t),
    f = 1 - Math.exp(-1.6 * t);
   (this.bits.forEach((u, x) => {
    if (u.dead) {
     (n.position.set(0, -9999, 0), n.updateMatrix(), this.bitMesh.setMatrixAt(x, n.matrix));
     return;
    }
    ((u.t += t),
     (u.v.x *= p),
     (u.v.z *= p),
     (u.v.y -= 9.8 * 2 * t),
     u.v.y < -62 && (u.v.y += (-62 - u.v.y) * f),
     u.p.addScaledVector(u.v, t),
     Math.random() < 6 * t &&
      i.smoke.spawn(u.p.x, u.p.y, u.p.z, 0, 0, 0, 1.6, 0.7, 3.4, 0.4, 0, [0.9, 0.9, 0.88], [0.7, 0.7, 0.68], 0.5, 0, 0));
    let m = oe(u.p.x, u.p.z);
    if (u.p.y <= m + 0.6) {
     ((u.dead = !0), this.landed++, e.onBomblet && e.onBomblet(this, u.p.x, m, u.p.z));
     return;
    }
    (n.position.copy(u.p),
     n.lookAt(u.p.x + u.v.x, u.p.y + u.v.y, u.p.z + u.v.z),
     n.updateMatrix(),
     this.bitMesh.setMatrixAt(x, n.matrix),
     (s += u.p.x),
     (o += u.p.y),
     (a += u.p.z),
     (l += u.v.x),
     (c += u.v.y),
     (h += u.v.z),
     d++);
   }),
    (this.bitMesh.instanceMatrix.needsUpdate = !0),
    d > 0
     ? (this.prev.copy(this.pos),
       this.pos.set(s / d, o / d, a / d),
       this.dir.set(l, c, h).normalize(),
       (this.v = Math.hypot(l, c, h) / d),
       (this.remaining = Math.hypot(this.target.x - this.pos.x, this.target.z - this.pos.z)),
       (this.alt = this.pos.y - oe(this.pos.x, this.pos.z)))
     : (e.scene.remove(this.bitMesh),
       this.bitMesh.geometry.dispose(),
       (this.done = !0),
       (this.phase = "done"),
       (this.impacted = !0),
       (this.remaining = 0),
       e.onClusterDone && e.onClusterDone(this)));
  }
  dispose() {
   (this.game.scene.remove(this.group),
    this.booster && !this.booster.dead && this.game.scene.remove(this.booster.obj),
    this.bitMesh && this.game.scene.remove(this.bitMesh));
  }
 };
 var Pa = [
  {
   id: 1,
   tod: 9.5,
   place: "ایستگاه دیده‌بان",
   title: "عملیات دیده‌بان",
   diff: "آسان",
   diffKind: "",
   compound: "radar",
   holo: ["radar"],
   par: 480,
   brief:
    "رادار هشدار اولیهٔ دشمن در ایستگاه \xABدیده‌بان\xBB (حدود ۱۱ کیلومتر) همهٔ پروازهای ما را می‌بیند. با یک موشک ضدرادار آن را کور کن.",
   threat: null,
   slots: [{ target: "radar_main", type: "arm" }],
   objectives: ["radar_main"],
  },
  {
   id: 2,
   tod: 15.5,
   place: "پایگاه سپر",
   title: "شکستن سپر",
   diff: "متوسط",
   diffKind: "mid",
   compound: "sam",
   holo: ["sam"],
   par: 640,
   brief:
    "پایگاه پدافند \xABسپر\xBB (حدود ۱۳ کیلومتر) مانع پروازهای ماست. رادار کنترل آتش را با موشک ضدرادار و خوشهٔ لانچرها را با موشک ترکشی نابود کن.",
   threat:
    "پدافند فعال است: تا رادار کنترل آتش زنده است هر موشک عادی رهگیری می‌شود. اول رادار، بعد بقیه.",
   briefing:
    "موشک ضدرادار سطح مقطع کوچکی دارد و دیر دیده می‌شود؛ با F \xABهوش مصنوعی\xBB ضدرادار را اول می‌فرستد و موشک دوم را طوری زمان‌بندی می‌کند که پس از کورشدن رادار برسد (بدون هوش مصنوعی: دستی با کلیدهای ۱ و ۲).",
   drone: { target: "sam_l2", aim: ["sam_l1", "sam_l4"] },
   slots: [
    { target: "sam_fcr", type: "arm" },
    { target: "sam_l2", type: "he", aim: ["sam_l1", "sam_l4"] },
   ],
   objectives: ["sam_fcr", "sam_l1", "sam_l2", "sam_l3", "sam_l4"],
  },
  {
   id: 4,
   tod: 19,
   place: "منطقهٔ قلعه",
   title: "ضربهٔ قلعه",
   diff: "بسیار سخت",
   diffKind: "hard",
   compound: "fort",
   holo: ["fort"],
   par: 1e3,
   brief:
    "منطقهٔ نظامی \xABقلعه\xBB (حدود ۳۳ کیلومتر) مرکز فرماندهی دشمن است. فرماندهی در پناهگاه زیرزمینی است و فقط کلاهک سنگرشکن آن را می‌شکند.",
   threat:
    "رادار منطقه پدافند را هدایت می‌کند؛ پناهگاه فرماندهی مدفون است و با بمب معمولی منهدم نمی‌شود.",
   briefing:
    "رادار منطقه چشم پدافند \xABقلعه\xBB است؛ هوش مصنوعی (F) آن را اول می‌زند و بقیه را پس از کورشدنش می‌رساند: پدافند، انبار مهمات و پناهگاه زیرزمینی (سنگرشکن پس از برخورد ۲ ثانیه زیر زمین می‌رود و منفجر می‌شود).",
   drone: { target: "fort_sam" },
   slots: [
    { target: "fort_radar", type: "arm" },
    { target: "fort_sam", type: "he" },
    { target: "fort_cmd", type: "bb" },
    { target: "fort_ammo", type: "tb" },
   ],
   objectives: ["fort_radar", "fort_sam", "fort_cmd", "fort_ammo"],
  },
  {
   id: 5,
   tod: 5.2,
   place: "پایگاه سپر",
   title: "موج و ضربه",
   diff: "سخت",
   diffKind: "hard",
   compound: "sam",
   holo: ["sam"],
   par: 900,
   maxAlert: 2,
   brief:
    "عملیات ترکیبی روی پایگاه \xABسپر\xBB: ضدرادار در اختیار نیست. اول موج پهپادهای شاهد را بفرست تا رهگیرهای دشمن را مشغول کنند؛ وقتی نزدیک هدف رسیدند، موشک‌ها را طوری شلیک کن که هم‌زمان برسند.",
   threat:
    "هر رادار کنترل آتش هم‌زمان فقط ۳ رهگیر را هدایت می‌کند و ذخیرهٔ رهگیرها محدود است؛ پهپادها آن را اشباع می‌کنند.",
   briefing:
    "هر چهار لانچر را آماده کن و F بزن: هوش مصنوعی اول هر دو دستهٔ پهپاد (۱۰ شاهد) را می‌فرستد و موشک‌ها را چند دقیقه بعد، دقیقاً وقتی شلیک می‌کند که رهگیرهای پدافند تمام شده باشد (در فهرست پروازها زمان شلیک و برخورد دیده می‌شود). کلید T زمان را تسریع می‌کند؛ G هوش مصنوعی را خاموش می‌کند تا خودت زمان‌بندی کنی.",
   slots: [
    { target: "sam_l2", type: "drone", count: 5, aim: ["sam_l1", "sam_l4"] },
    { target: "sam_l2", type: "drone", count: 5, aim: ["sam_l1", "sam_l4"] },
    { target: "sam_fcr", type: "he" },
    { target: "sam_l2", type: "he", aim: ["sam_l1", "sam_l4"] },
   ],
   objectives: ["sam_fcr", "sam_l1", "sam_l2", "sam_l3", "sam_l4"],
  },
  {
   id: 6,
   tod: 20.6,
   place: "منطقهٔ قلعه",
   title: "یورش قلعه",
   diff: "نفس‌گیر",
   diffKind: "hard",
   compound: "fort",
   holo: ["fort"],
   par: 1100,
   brief:
    "حملهٔ کامل به \xABقلعه\xBB: پهپادها پدافند را اشباع می‌کنند، موشک خوشه‌ای (بارانی) تانک‌ها و پادگان‌ها را می‌زند و سنگرشکن پناهگاه فرماندهی را می‌شکند.",
   threat:
    "رادار و پدافند منطقه زنده‌اند؛ بدون پهپاد برای اشباع، موشک‌ها رهگیری می‌شوند.",
   briefing:
    "همهٔ لانچرها را آماده کن و F بزن. هوش مصنوعی اول پهپادها را می‌فرستد و سنگرشکن و دو موشک خوشه‌ای را وقتی شلیک می‌کند که مهمات پدافند \xABقلعه\xBB تمام شده باشد. موشک خوشه‌ای بالای هدف باز می‌شود و ۵۲ زیرمهمات روی بیضی می‌ریزد.",
   slots: [
    { target: "fort_sam", type: "drone", count: 5 },
    { target: "fort_cmd", type: "bb" },
    { target: "tank_2", type: "cl", aim: ["tank_0", "tank_4"] },
    { target: "barr_0", type: "cl", aim: ["barr_0", "barr_3"] },
   ],
   objectives: ["fort_cmd", "tank_0", "tank_1", "tank_2", "tank_3", "tank_4", "barr_0", "barr_1", "barr_2", "barr_3"],
  },
  {
   id: 7,
   tod: 22.8,
   place: "پایگاه آذرخش",
   title: "شب آذرخش",
   diff: "سخت",
   diffKind: "hard",
   compound: "silo",
   holo: ["silo"],
   par: 1250,
   brief:
    "پایگاه موشکی \xABآذرخش\xBB (حدود ۳۱ کیلومتر، شمال‌غرب) پناهگاه موشک‌های دورپرواز دشمن است. در تاریکی رادار را کور کن، پدافند و مخازن سوخت موشک را نابود کن.",
   threat:
    "پدافند کوچک ولی تیزبین: یک رادار و دو لانچر؛ هر موشک عادی تا کور‌نشدن رادار رهگیری می‌شود.",
   briefing:
    "ضدرادار را اول بفرست؛ بقیه موشک‌ها را \xABهوش مصنوعی\xBB طوری زمان‌بندی می‌کند که پس از کورشدن رادار برسند (کلید G: روشن/خاموش). می‌توانی از تابلو یک یا دو دستهٔ پهپاد پشتیبان هم اضافه کنی.",
   drone: { target: "silo_sam_a", aim: ["silo_sam_a", "silo_sam_b"] },
   slots: [
    { target: "silo_radar", type: "arm" },
    { target: "silo_sam_a", type: "he" },
    { target: "silo_sam_b", type: "he" },
    { target: "silo_fuel", type: "tb" },
   ],
   objectives: ["silo_radar", "silo_sam_a", "silo_sam_b", "silo_fuel"],
  },
  {
   id: 8,
   tod: 4.7,
   place: "پایگاه آذرخش",
   title: "سیلوهای مدفون",
   diff: "نفس‌گیر",
   diffKind: "hard",
   compound: "silo",
   holo: ["silo"],
   par: 1900,
   maxAlert: 3,
   brief:
    "سه سیلوی زیرزمینی و پناهگاه فرماندهی \xABآذرخش\xBB را قبل از سپیده‌دم نابود کن. فقط کلاهک سنگرشکن به سیلوها می‌رسد و ضدرادار در اختیار نیست.",
   threat:
    "رادار و دو لانچر پدافند زنده‌اند؛ بدون پهپاد، سنگرشکن‌ها هم رهگیر می‌شوند (سطح مقطع رادارشان ۷۰٪ است).",
   briefing:
    "دو دستهٔ پهپاد (۱۰ شاهد) را شلیک کن؛ هوش مصنوعی هر چهار سنگرشکن را وقتی شلیک می‌کند که مهمات پدافند تمام شده باشد. موشک‌ها بیش از یک دقیقه در راه‌اند.",
   slots: [
    { target: "silo_sam_a", type: "drone", count: 5, aim: ["silo_sam_a", "silo_sam_b"] },
    { target: "silo_sam_a", type: "drone", count: 5, aim: ["silo_sam_a", "silo_sam_b"] },
    { target: "silo_cmd", type: "bb" },
    { target: "silo_1", type: "bb" },
    { target: "silo_2", type: "bb" },
    { target: "silo_3", type: "bb" },
   ],
   objectives: ["silo_cmd", "silo_1", "silo_2", "silo_3"],
  },
  {
   id: 10,
   tod: 5.8,
   place: "آذرخش + قلعه",
   placeOverride:
    "دو پایگاه: \xABآذرخش\xBB و \xABقلعه\xBB",
   title: "سپیده‌دم سرخ",
   diff: "اسطوره‌ای",
   diffKind: "hard",
   compound: "silo",
   holo: ["silo", "fort"],
   par: 2200,
   maxAlert: 3,
   brief:
    "ضربهٔ نهایی هم‌زمان به دو پایگاه دور: رادار و فرماندهی زیرزمینی \xABآذرخش\xBB و \xABقلعه\xBB، به‌علاوهٔ هر دو لانچر پدافند آذرخش. شش لانچر، شش موشک.",
   threat:
    "دو پایگاه پدافندی مستقل؛ هر ضدرادار فقط یکی را کور می‌کند و پدافند دیگر هنوز می‌بیند.",
   briefing:
    "دو ضدرادار اول؛ سنگرشکن‌ها و موشک‌های ترکشی بعد از کورشدن رادار هر پایگاه می‌رسند. هوش مصنوعی (G) برخورد همه را یکی‌یکی هماهنگ می‌کند.",
   slots: [
    { target: "silo_radar", type: "arm" },
    { target: "fort_radar", type: "arm" },
    { target: "silo_cmd", type: "bb" },
    { target: "fort_cmd", type: "bb" },
    { target: "silo_sam_a", type: "he" },
    { target: "silo_sam_b", type: "he" },
   ],
   objectives: ["silo_radar", "fort_radar", "silo_cmd", "fort_cmd", "silo_sam_a", "silo_sam_b"],
  },
 ];
 for (let r of Pa) r.place = r.placeOverride || gi[r.compound].name;
 function K0(r, t) {
  if (Array.isArray(r.aim)) {
   let i = 0,
    n = 0;
   for (let s of r.aim) {
    let o = t.byId.get(s);
    ((i += o.x), (n += o.z));
   }
   return { x: i / r.aim.length, z: n / r.aim.length };
  }
  let e = t.byId.get(r.target);
  return { x: e.x, z: e.z };
 }
 function sv(r, t) {
  let { x: e, z: i } = K0(r, t),
   n = ly(e, i);
  return { E: Math.round(n.E / 10) * 10, N: Math.round(n.N / 10) * 10 };
 }
/* ==== v5 modules ==== */
/* ================= v5 core: data, level-2 queries, helpers, sliding doors ================= */
var AXD = {
 ready: false,
 // vehicle elevator (surface <-> level 2)
 ev: { x: 215, z: 382, hx: 9, hz: 8, top: 0, bot: -44, y: 0, hatch: 0, dir: 0, moving: 0, speed: 4.6 },
 // level 2 grid
 l2: { floor: -44, gx0: 120, gz0: 280, gw: 105, gh: 110, cs: 2, occ: null, hh: null },
};
var AXRECTS = [
 { id: "bay", x0: 200, x1: 230, z0: 368, z1: 396, h: 10 },
 { id: "t1", x0: 230, x1: 240, z0: 378, z1: 386, h: 6 },
 { id: "h2", x0: 240, x1: 320, z0: 346, z1: 426, h: 14 },
 { id: "t2", x0: 210, x1: 218, z0: 396, z1: 440, h: 6 },
 { id: "cc", x0: 188, x1: 240, z0: 440, z1: 480, h: 9 },
 { id: "t3", x0: 210, x1: 218, z0: 322, z1: 368, h: 6 },
 { id: "mb", x0: 194, x1: 234, z0: 292, z1: 322, h: 8 },
 { id: "t4", x0: 150, x1: 200, z0: 378, z1: 386, h: 6 },
 { id: "pp", x0: 128, x1: 150, z0: 364, z1: 400, h: 10 },
];
(function () {
 const L = AXD.l2;
 L.occ = new Uint8Array(L.gw * L.gh);
 L.hh = new Float32Array(L.gw * L.gh);
 for (const r of AXRECTS) {
  for (let x = r.x0; x < r.x1; x += L.cs)
   for (let z = r.z0; z < r.z1; z += L.cs) {
    const i = ((x - L.gx0) / L.cs) | 0, j = ((z - L.gz0) / L.cs) | 0, k = j * L.gw + i;
    L.occ[k] = 1;
    L.hh[k] = Math.max(L.hh[k], r.h);
   }
 }
 AXD.ready = true;
})();
function axCell(x, z) {
 const L = AXD.l2, i = Math.floor((x - L.gx0) / L.cs), j = Math.floor((z - L.gz0) / L.cs);
 if (i < 0 || j < 0 || i >= L.gw || j >= L.gh) return -1;
 const k = j * L.gw + i;
 return L.occ[k] ? k : -1;
}
function axInBox(x, z) {
 const L = AXD.l2;
 return x >= L.gx0 && x < L.gx0 + L.gw * L.cs && z >= L.gz0 && z < L.gz0 + L.gh * L.cs;
}
/* floor height override: returns null when the normal terrain logic applies */
function AXQ(x, z, y) {
 if (!AXD.ready) return null;
 const E = AXD.ev;
 if (Math.abs(x - E.x) < E.hx && Math.abs(z - E.z) < E.hz) {
  if (E.hatch < 0.5 && y >= -3) return 0;
  return y >= E.y - 1.9 ? E.y : AXD.l2.floor;
 }
 if (y < -20 && axInBox(x, z)) return AXD.l2.floor;
 return null;
}
/* ceiling height for the camera inside level 2 (null = no override) */
function AXCeil(x, z, y) {
 if (y >= -20 || !axInBox(x, z)) return null;
 const E = AXD.ev;
 if (Math.abs(x - E.x) < E.hx && Math.abs(z - E.z) < E.hz) return 1e9;
 const k = axCell(x, z);
 if (k < 0) return AXD.l2.floor + 3;
 return AXD.l2.floor + AXD.l2.hh[k] - 0.35;
}
/* lighting factor ("inside") for level 2 */
function AXInside(x, y, z) {
 if (y < -6 && axInBox(x, z)) {
  const E = AXD.ev;
  if (Math.abs(x - E.x) < E.hx + 1 && Math.abs(z - E.z) < E.hz + 1) return 1 - Ue(-36, -14, y);
  return 1;
 }
 return null;
}

/* ---------- small helpers ---------- */
var AXT = ii;
function axMat(color, rough = 0.7, metal = 0.1, extra = {}) {
 return new AXT.MeshStandardMaterial(Object.assign({ color, roughness: rough, metalness: metal }, extra));
}
function axGlow(r, g, b, k = 3) {
 const m = new AXT.MeshStandardMaterial({ color: 0x111111, emissive: new AXT.Color(r, g, b), emissiveIntensity: k });
 return m;
}
function axMesh(geo, mat, parent, x = 0, y = 0, z = 0, cast = true) {
 const m = new AXT.Mesh(geo, mat);
 m.position.set(x, y, z);
 m.castShadow = cast;
 m.receiveShadow = true;
 if (parent) parent.add(m);
 return m;
}
function axBox(parent, mat, sx, sy, sz, x, y, z, ry = 0) {
 const m = axMesh(new AXT.BoxGeometry(sx, sy, sz), mat, parent, x, y, z);
 m.rotation.y = ry;
 return m;
}
function axSign(parent, text, sub, wd, ht, x, y, z, ry = 0, bg = "#10294a", fg = "#f4f1e6") {
 const m = new AXT.Mesh(new AXT.PlaneGeometry(wd, ht), new AXT.MeshBasicMaterial({ map: on(text, sub, 1024, Math.round(1024 * ht / wd), bg, fg), toneMapped: false }));
 m.position.set(x, y, z);
 m.rotation.y = ry;
 if (parent) parent.add(m);
 return m;
}
var axRnd = Si(5150);

/* ---------- sliding doors with arbitrary orientation ---------- */
class AXDoor {
 constructor(mgr, o) {
  this.m = mgr;
  this.o = Object.assign({ ang: 0, th: 0.7, r: 12, time: 2.4, lv: 0, mat: null, kind: "blast", label: "" }, o);
  o = this.o;
  const g = (this.group = new kt());
  g.position.set(o.x, o.y, o.z);
  g.rotation.y = o.ang;
  mgr.root.add(g);
  const W = o.w, H = o.h, half = W / 2, th = o.th;
  const mat = o.mat || w.steelDark;
  this.leaves = [];
  for (const s of [-1, 1]) {
   const Lg = new kt();
   const body = axMesh(new AXT.BoxGeometry(half + 0.08, H, th), mat, Lg, s * (half / 2), H / 2, 0);
   if (o.kind === "blast") {
    for (const yy of [0.55, H - 0.55]) axMesh(new AXT.BoxGeometry(half + 0.1, 0.6, th + 0.06), w.hazard, Lg, s * (half / 2), yy, 0, false);
    axMesh(new AXT.BoxGeometry(0.22, H, th + 0.14), w.steel, Lg, s * 0.11, H / 2, 0, false);
    for (let k = 1; k <= 3; k++) axMesh(new AXT.BoxGeometry(half * 0.8, 0.14, th + 0.04), w.steel, Lg, s * (half / 2), (H * k) / 4, 0, false);
   } else {
    // corrugated hangar leaf: vertical ribs
    for (let k = 0; k < Math.floor(half / 1.4); k++) axMesh(new AXT.BoxGeometry(0.16, H - 0.4, th + 0.08), w.metalOutDark, Lg, s * (0.7 + k * 1.4), H / 2, 0, false);
    axMesh(new AXT.BoxGeometry(half + 0.1, 0.5, th + 0.1), w.hazardOut, Lg, s * (half / 2), 0.4, 0, false);
   }
   g.add(Lg);
   this.leaves.push({ g: Lg, s });
  }
  // frame + header
  const fm = o.kind === "blast" ? w.steel : w.metalOutDark;
  axMesh(new AXT.BoxGeometry(W + 1.6, 0.9, th + 0.7), fm, g, 0, H + 0.45, 0, false);
  for (const s of [-1, 1]) axMesh(new AXT.BoxGeometry(0.8, H + 0.9, th + 0.7), fm, g, s * (half + 0.4), (H + 0.9) / 2, 0, false);
  // status lamp
  this.lampMat = new AXT.MeshStandardMaterial({ color: 0x111111, emissive: new AXT.Color(1, 0.1, 0.05), emissiveIntensity: 3 });
  for (const s of [-1, 1]) axMesh(new AXT.SphereGeometry(0.2, 8, 6), this.lampMat, g, s * (half + 0.4), H + 1.2, 0, false).position.z = s * 0;
  if (o.label) {
   for (const s of [-1, 1]) {
    const sg = axSign(g, o.label, "", Math.min(W * 0.8, 6), 1.2, 0, H + 1.55, s * (th / 2 + 0.4), s > 0 ? 0 : Math.PI, "#7a1d14");
   }
  }
  // collision slab (axis aligned)
  const sw = Math.abs(Math.sin(o.ang)) > 0.5;
  const ex = sw ? th / 2 + 0.25 : W / 2 + 0.4, ez = sw ? W / 2 + 0.4 : th / 2 + 0.25;
  this.solid = mgr.world.solid(o.x - ex, o.x + ex, o.z - ez, o.z + ez, "axdoor");
  this.solid.lv = o.lv;
  this.t = 0;
  this.want = 0;
  this.hold = 0;
  this.snd = 0;
  this.apply();
 }
 apply() {
  const e = this.t * this.t * (3 - 2 * this.t), half = this.o.w / 2;
  for (const L of this.leaves) L.g.position.x = L.s * (half * 0.985) * e;
  this.solid.enabled = this.t < 0.55;
  const k = this.want ? (this.t > 0.95 ? 0 : 1) : 1;
  const on = this.t > 0.95;
  this.lampMat.emissive.setRGB(on ? 0.1 : 1, on ? 1 : (this.want !== (this.t > 0.5 ? 1 : 0) ? 0.55 : 0.1), on ? 0.2 : 0.05);
 }
 update(dt, bodies) {
  const o = this.o;
  let near = false;
  for (const b of bodies) {
   if (Math.abs(b.y - o.y) > 8) continue;
   const dx = b.x - o.x, dz = b.z - o.z;
   if (dx * dx + dz * dz < o.r * o.r) { near = true; break; }
  }
  if (near) this.hold = 1.6; else this.hold -= dt;
  const want = near || this.hold > 0 ? 1 : 0;
  if (want !== this.want) {
   this.want = want;
   this.m.sound("slide", this.group.position, want);
  }
  if (this.t !== want) {
   const step = dt / o.time;
   this.t = want > this.t ? Math.min(1, this.t + step) : Math.max(0, this.t - step);
   if (this.t === want) this.m.sound("clunk", this.group.position, 0.5);
  }
  this.apply();
 }
}

function axWatchList(mgr) {
 const g = mgr.game, L = [];
 for (const f of g.flights || []) if (!f.done) L.push({ k: "flight", o: f });
 return L;
}
function axCycleFlight(mgr, dir) {
 const g = mgr.game, list = axWatchList(mgr);
 if (!list.length) { g.ui.toast("پروازی در جریان نیست", "warn", 1800); return; }
 if (mgr.cctv && mgr.cctv.active) mgr.cctv.exit();
 let i = -1;
 if (g.camFlight) i = list.findIndex((e) => e.o === g.camFlight);
 i = i < 0 ? 0 : (i + dir + list.length) % list.length;
 const e = list[i];
 if (e.k === "flight") {
  g.cin = null;
  g.startCinematic(e.o);
  g.cin.watch = true;
  g.ui.toast("نمای پرواز " + ct(i + 1) + " از " + ct(list.length) + " — " + g.flightName(e.o) + " · N: بعدی · Shift+N: قبلی · Space: خروج", "", 3000);
 }
}

/* ================= v5 level-2 underground base: auto-generated caverns, doors, dressing ================= */
function axQuad(buf, p0, p1, p2, p3, n, uvf) {
 // winding fixed so that the face normal agrees with n
 const ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2], bx = p2[0] - p0[0], by = p2[1] - p0[1], bz = p2[2] - p0[2];
 const cx = ay * bz - az * by, cy = az * bx - ax * bz, cz = ax * by - ay * bx;
 if (cx * n[0] + cy * n[1] + cz * n[2] < 0) { const t = p1; p1 = p3; p3 = t; }
 const b = buf.p.length / 3;
 for (const p of [p0, p1, p2, p3]) {
  buf.p.push(p[0], p[1], p[2]);
  buf.n.push(n[0], n[1], n[2]);
  const uv = uvf(p);
  buf.u.push(uv[0], uv[1]);
 }
 buf.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
}
function axBuf() { return { p: [], n: [], u: [], i: [] }; }
function axBufMesh(buf, mat, parent) {
 if (!buf.p.length) return null;
 const g = new AXT.BufferGeometry();
 g.setAttribute("position", new AXT.Float32BufferAttribute(buf.p, 3));
 g.setAttribute("normal", new AXT.Float32BufferAttribute(buf.n, 3));
 g.setAttribute("uv", new AXT.Float32BufferAttribute(buf.u, 2));
 g.setIndex(buf.i);
 g.computeBoundingSphere();
 const m = new AXT.Mesh(g, mat);
 m.receiveShadow = false;
 m.castShadow = false;
 parent.add(m);
 return m;
}

class AXBase {
 constructor(mgr) {
  this.m = mgr;
  this.world = mgr.world;
  this.root = new kt();
  mgr.root.add(this.root);
  this.screens = [];
  this.doors = [];
  this.fans = [];
  this.beacons = [];
  this.lampN = 0;
  this.buildShell();
  this.buildDressing();
  this.buildDoors();
 }
 /* ---- shell: floor / ceiling / walls from the cell grid + collision ---- */
 buildShell() {
  const L = AXD.l2, cs = L.cs, F = L.floor, E = AXD.ev;
  const fb = axBuf(), cb = axBuf(), wb = axBuf();
  const fUV = (p) => [p[0] / 3, p[2] / 3];
  const wUV = (p) => [(p[0] + p[2]) / 3, p[1] / 3];
  const faces = [];
  const occAt = (i, j) => (i < 0 || j < 0 || i >= L.gw || j >= L.gh ? 0 : L.occ[j * L.gw + i]);
  const hAt = (i, j) => L.hh[j * L.gw + i];
  for (let j = 0; j < L.gh; j++)
   for (let i = 0; i < L.gw; i++) {
    if (!L.occ[j * L.gw + i]) continue;
    const x0 = L.gx0 + i * cs, x1 = x0 + cs, z0 = L.gz0 + j * cs, z1 = z0 + cs, h = hAt(i, j), top = F + h;
    axQuad(fb, [x0, F, z0], [x0, F, z1], [x1, F, z1], [x1, F, z0], [0, 1, 0], fUV);
    const inShaft = x0 >= E.x - E.hx - 0.01 && x1 <= E.x + E.hx + 0.01 && z0 >= E.z - E.hz - 0.01 && z1 <= E.z + E.hz + 0.01;
    if (!inShaft) axQuad(cb, [x0, top, z0], [x0, top, z1], [x1, top, z1], [x1, top, z0], [0, -1, 0], fUV);
    const dirs = [
     [1, 0, "xp"],
     [-1, 0, "xn"],
     [0, 1, "zp"],
     [0, -1, "zn"],
    ];
    for (const [dx, dz, name] of dirs) {
     const ni = i + dx, nj = j + dz;
     const no = occAt(ni, nj);
     const nh = no ? hAt(ni, nj) : 0;
     if (no && nh >= h) continue;
     const yb = no ? F + nh : F;
     let a, b2, n;
     if (dx !== 0) {
      const x = dx > 0 ? x1 : x0;
      axQuad(wb, [x, yb, z0], [x, yb, z1], [x, top, z1], [x, top, z0], [-dx, 0, 0], wUV);
      if (!no) faces.push({ d: name, f: x, a: z0, b: z1 });
     } else {
      const z = dz > 0 ? z1 : z0;
      axQuad(wb, [x0, yb, z], [x1, yb, z], [x1, top, z], [x0, top, z], [0, 0, -dz], wUV);
      if (!no) faces.push({ d: name, f: z, a: x0, b: x1 });
     }
    }
   }
  axBufMesh(fb, w.floor, this.root).receiveShadow = true;
  axBufMesh(cb, w.ceil, this.root);
  axBufMesh(wb, w.wall, this.root);
  // chimney above the elevator bay (walls from bay ceiling up to the surface)
  {
   const e = new xi(), bayTop = F + 10, hgt = 0 - bayTop + 0.3;
   const cy = (bayTop + 0.3) / 2;
   e.box(w.wall, E.hx * 2 + 1, hgt, 0.6, E.x, cy, E.z - E.hz - 0.3);
   e.box(w.wall, E.hx * 2 + 1, hgt, 0.6, E.x, cy, E.z + E.hz + 0.3);
   e.box(w.wall, 0.6, hgt, E.hz * 2, E.x - E.hx - 0.3, cy, E.z);
   e.box(w.wall, 0.6, hgt, E.hz * 2, E.x + E.hx + 0.3, cy, E.z);
   e.build(this.root, { cast: false, receive: true });
  }
  // collision (merged runs), tagged level-2
  faces.sort((p, q) => (p.d < q.d ? -1 : p.d > q.d ? 1 : p.f - q.f || p.a - q.a));
  const runs = [];
  for (const f of faces) {
   const last = runs[runs.length - 1];
   if (last && last.d === f.d && last.f === f.f && last.b === f.a) last.b = f.b;
   else runs.push({ d: f.d, f: f.f, a: f.a, b: f.b });
  }
  const T = 1.6;
  for (const r of runs) {
   let s;
   if (r.d === "xp") s = this.world.solid(r.f, r.f + T, r.a - 0.8, r.b + 0.8, "l2");
   else if (r.d === "xn") s = this.world.solid(r.f - T, r.f, r.a - 0.8, r.b + 0.8, "l2");
   else if (r.d === "zp") s = this.world.solid(r.a - 0.8, r.b + 0.8, r.f, r.f + T, "l2");
   else s = this.world.solid(r.a - 0.8, r.b + 0.8, r.f - T, r.f, "l2");
   s.lv = 2;
  }
 }
 lamp(x, y, z, light = true) {
  this.lampN++;
  if (light && this.lampN % 2 === 0) this.world.addLamp(x, y - 0.6, z);
 }
 /* ---- procedural dressing ---- */
 buildDressing() {
  const F = AXD.l2.floor, e = new xi(), R_ = (id) => AXRECTS.find((r) => r.id === id);
  const root = this.root;
  // tunnels: pipes, cable trays, lamps, hazard skirting
  for (const id of ["t1", "t2", "t3", "t4"]) {
   const r = R_(id), alongX = r.x1 - r.x0 > r.z1 - r.z0, len = alongX ? r.x1 - r.x0 : r.z1 - r.z0, mx = (r.x0 + r.x1) / 2, mz = (r.z0 + r.z1) / 2, top = F + r.h;
   const hw = (alongX ? r.z1 - r.z0 : r.x1 - r.x0) / 2;
   for (const s of [-1, 1]) {
    const off = s * (hw - 0.5);
    const px = alongX ? mx : mx + off, pz = alongX ? mz + off : mz;
    e.cyl(s > 0 ? w.pipeRed : w.pipeBlue, 0.14, 0.14, len, px, F + 3.1, pz, 10, alongX ? 0 : Math.PI / 2, 0, alongX ? Math.PI / 2 : 0);
    e.cyl(w.pipeGray, 0.1, 0.1, len, px, F + 2.6, pz, 8, alongX ? 0 : Math.PI / 2, 0, alongX ? Math.PI / 2 : 0);
    e.box(w.hazard, alongX ? len : 0.3, 0.5, alongX ? 0.3 : len, alongX ? mx : mx + s * (hw - 0.15), F + 0.25, alongX ? mz + s * (hw - 0.15) : mz, 0, 1);
   }
   e.box(w.steelDark, alongX ? len : 1.1, 0.12, alongX ? 1.1 : len, mx, top - 0.5, mz, 0, 2);
   for (let t = 5; t < len - 2; t += 8) {
    const lx = alongX ? r.x0 + t : mx, lz = alongX ? mz : r.z0 + t;
    e.box(w.lamp, alongX ? 2.4 : 0.35, 0.14, alongX ? 0.35 : 2.4, lx, top - 0.2, lz);
    this.lamp(lx, top, lz);
   }
  }
  // grid ceiling lamps for the big rooms
  const roomLamps = (r, step) => {
   const top = F + r.h;
   for (let x = r.x0 + step / 2; x < r.x1; x += step)
    for (let z = r.z0 + step / 2; z < r.z1; z += step) {
     e.box(w.lamp, 2.6, 0.16, 0.5, x, top - 0.18, z);
     e.box(w.steelDark, 3, 0.1, 0.8, x, top - 0.08, z);
     this.lamp(x, top, z);
    }
  };
  for (const id of ["bay", "h2", "cc", "mb", "pp"]) roomLamps(R_(id), id === "h2" ? 13 : 10);
  this.dressBay(e);
  this.dressH2(e);
  this.dressMB(e);
  this.dressPP(e);
  e.build(root, { cast: false, receive: true });
  this.dressCC();
  // area signs (all placed inside the caverns, facing the cavity)
  const sgn = (txt, sub, x, y, z, ry) => axSign(root, txt, sub, 5.2, 1.3, x, y, z, ry);
  sgn("آسانسور خودرو", "VEHICLE ELEVATOR", 215, F + 5.2, 368.12, 0);
  sgn("سالن اصلی", "MAIN HANGAR H2", 236, F + 4.2, 378.12, 0);
  sgn("مرکز فرماندهی", "COMMAND CENTER", 210.12, F + 4.4, 402, Math.PI / 2);
  sgn("کارگاه تعمیرات", "MAINTENANCE BAY", 210.12, F + 4.4, 360, Math.PI / 2);
  sgn("نیروگاه برق", "POWER PLANT", 190, F + 4.4, 378.12, 0);
 }
 dressBay(e) {
  const F = AXD.l2.floor, E = AXD.ev;
  // elevator pit frame, bollards, floor markings, wall console
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
   e.box(w.steelDark, 0.7, 10, 0.7, E.x + dx * (E.hx + 0.5), F + 5, E.z + dz * (E.hz + 0.5));
   e.box(w.hazard, 0.76, 1.6, 0.76, E.x + dx * (E.hx + 0.5), F + 0.8, E.z + dz * (E.hz + 0.5), 0, 1);
  }
  for (let t = -E.hz + 2; t < E.hz; t += 4) e.box(w.pipeYellow, 0.22, 0.03, 3, E.x - E.hx - 3, F + 0.04, E.z + t);
  e.box(w.hazard, 1, 0.04, E.hz * 2, E.x - E.hx - 1.2, F + 0.04, E.z, 0, 1);
  // pump room hint: tank + pipes at the south wall
  e.cyl(w.steelDark, 1.4, 1.4, 4, 203, F + 2, 372, 14);
  e.cyl(w.pipeRed, 0.2, 0.2, 6, 203, F + 3.5, 376.5, 8, Math.PI / 2);
  for (let k = 0; k < 4; k++) e.box(w.crate, 1.6, 1.2, 1.4, 226.4, F + 0.6 + (k % 2) * 1.2, 372 + (k >> 1) * 1.6);
 }
 dressH2(e) {
  const F = AXD.l2.floor, r = AXRECTS.find((q) => q.id === "h2");
  // gantry crane rails + beam
  for (const z of [r.z0 + 6, r.z1 - 6]) e.box(w.steelDark, r.x1 - r.x0 - 2, 0.6, 0.8, (r.x0 + r.x1) / 2, F + 11.2, z);
  e.box(w.steel, 1.4, 0.9, r.z1 - r.z0 - 12, 280, F + 10.6, (r.z0 + r.z1) / 2);
  e.box(w.pipeYellow, 3, 1.4, 2.2, 280, F + 9.5, (r.z0 + r.z1) / 2 + 5);
  e.cyl(w.black, 0.05, 0.05, 6.5, 280, F + 6.3, (r.z0 + r.z1) / 2 + 5, 6);
  // service bays: floor paint + low walls + equipment racks
  for (let k = 0; k < 4; k++) {
   const z = r.z0 + 12 + k * 17;
   e.box(w.hazard, 26, 0.04, 0.5, 262, F + 0.04, z - 6, 0, 1);
   e.box(w.hazard, 26, 0.04, 0.5, 262, F + 0.04, z + 6, 0, 1);
   e.box(w.pipeYellow, 22, 0.03, 0.25, 262, F + 0.04, z);
   e.box(w.steelDark, 3, 2.4, 1.6, 247, F + 1.2, z - 4.5);
   e.box(w.pipeYellow, 3.1, 0.3, 1.7, 247, F + 2.5, z - 4.5);
   this.world.solid(245.4, 248.6, z - 5.4, z - 3.6, "l2rack").lv = 2;
  }
  // stacked crates and barrels along the east wall
  for (let k = 0; k < 9; k++) {
   const z = r.z0 + 6 + k * 8.4;
   e.box(k % 2 ? w.crate : w.crateTan, 3, 2.2, 3, 316.4, F + 1.1, z, 0.05 * k);
   if (k % 3 === 0) e.box(w.crateTan, 2.6, 1.8, 2.6, 316.4, F + 3.1, z, 0.1);
   e.cyl(w.pipeRed, 0.55, 0.55, 1.5, 312, F + 0.75, z + 2.4, 12);
  }
  // ventilation ducts along the north wall
  e.box(w.steel, r.x1 - r.x0 - 4, 1.8, 1.8, (r.x0 + r.x1) / 2, F + 11.5, r.z1 - 2);
  for (let x = r.x0 + 6; x < r.x1; x += 14) e.cyl(w.steelDark, 0.5, 0.5, 2.6, x, F + 10.1, r.z1 - 2, 8);
  // two parked utility vehicles (static decoration)
  for (const [x, z, ry] of [[290, 417, 0.2], [304, 417, -0.1]]) {
   e.box(w.olive, 2.2, 1.2, 4.4, x, F + 1.1, z, ry);
   e.box(w.olive, 2.0, 1.0, 2.0, x, F + 2.1, z - 0.4, ry);
   e.box(w.glass, 1.7, 0.7, 0.1, x, F + 2.2, z + 0.65, ry);
   for (const sx of [-1, 1]) for (const sz of [-1.4, 1.4]) e.cyl(w.rubber, 0.45, 0.45, 0.35, x + sx * 1.1, F + 0.45, z + sz, 12, 0, 0, Math.PI / 2);
   this.world.solid(x - 1.3, x + 1.3, z - 2.4, z + 2.4, "l2veh").lv = 2;
  }
  this.world.solid(314.8, 318, r.z0 + 3, r.z1 - 3, "l2crates").lv = 2;
  // a decorative ring of warning beacons
  for (const [x, z] of [[243, 349], [317, 349], [243, 423], [317, 423]]) this.beacon(x, F + 12.2, z);
 }
 dressMB(e) {
  const F = AXD.l2.floor, r = AXRECTS.find((q) => q.id === "mb");
  for (let k = 0; k < 4; k++) {
   const x = r.x0 + 5 + k * 9;
   e.box(w.wood, 4.2, 0.18, 1.5, x, F + 1.05, r.z0 + 1.4);
   e.box(w.steelDark, 4.2, 1.0, 1.5, x, F + 0.5, r.z0 + 1.4);
   e.box(w.steel, 0.2, 1.5, 0.2, x - 1.9, F + 1.8, r.z0 + 0.8);
   e.box(w.black, 1.4, 0.9, 0.12, x, F + 2.5, r.z0 + 0.3);
  }
  e.box(w.steelDark, 2.2, 0.5, 9, 214, F + 0.25, 310); // lift pit rails
  e.box(w.pipeYellow, 2.4, 0.25, 9.2, 214, F + 0.45, 310);
  for (const dx of [-3.4, 3.4]) e.box(w.steel, 0.4, 3.4, 0.5, 214 + dx, F + 2.5, 310 + 3.2);
  e.box(w.steelDark, 8, 0.5, 0.5, 214, F + 4.4, 313.2);
  for (let k = 0; k < 6; k++) e.cyl(k % 2 ? w.pipeBlue : w.pipeRed, 0.5, 0.5, 1.2, r.x1 - 2.2, F + 0.6, r.z0 + 3 + k * 3.8, 12);
  this.world.solid(r.x1 - 3.2, r.x1, r.z0 + 1, r.z1 - 1, "l2barrels").lv = 2;
  this.world.solid(r.x0, r.x1, r.z0, r.z0 + 3, "l2bench").lv = 2;
 }
 dressPP(e) {
  const F = AXD.l2.floor, r = AXRECTS.find((q) => q.id === "pp");
  for (const z of [370, 382, 394]) {
   e.box(w.steelDark, 6, 3.2, 3.6, 139, F + 1.6, z);
   e.cyl(w.pipeYellow, 0.9, 0.9, 6.2, 139, F + 3.4, z, 14, 0, 0, Math.PI / 2);
   e.cyl(w.pipeRed, 0.2, 0.2, 4, 134, F + 4.5, z, 8);
   this.fans.push({ x: 145.6, y: F + 5.4, z });
  }
  this.world.solid(135.5, 142.6, 368, 396, "l2gens").lv = 2;
  e.box(w.hazard, 0.5, 0.04, 36, 150.6, F + 0.04, 382, 0, 1);
 }
 beacon(x, y, z) {
  const m = new AXT.MeshStandardMaterial({ color: 0x220000, emissive: new AXT.Color(1, 0.35, 0.05), emissiveIntensity: 2 });
  axMesh(new AXT.SphereGeometry(0.28, 8, 6), m, this.root, x, y, z, false);
  this.beacons.push({ m, ph: x * 0.1 });
 }
 /* command center: desks with animated screens + big wall display */
 dressCC() {
  const F = AXD.l2.floor, r = AXRECTS.find((q) => q.id === "cc"), root = this.root;
  const e = new xi();
  const cx = (r.x0 + r.x1) / 2;
  // big wall display on the north wall
  const big = new Kc(
   1024, 384,
   (c, W, H, t) => {
    c.fillStyle = "#04101a"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(70,200,255,.25)"; c.lineWidth = 1;
    for (let x = 0; x < W; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y < H; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    // stylised coast + tracks
    c.strokeStyle = "#2f86a8"; c.lineWidth = 3; c.beginPath();
    for (let x = 0; x <= W; x += 16) { const y = 180 + Math.sin(x * 0.012) * 50 + Math.sin(x * 0.037) * 18; x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
    const sw = t * 1.4; c.save(); c.translate(250, 190); c.strokeStyle = "rgba(70,255,150,.5)";
    for (let k = 1; k <= 3; k++) { c.beginPath(); c.arc(0, 0, k * 54, 0, 7); c.stroke(); }
    c.fillStyle = "rgba(70,255,150,.28)"; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 162, sw - 0.5, sw); c.closePath(); c.fill(); c.restore();
    for (let k = 0; k < 7; k++) { const a = k * 2.1 + t * 0.2, x = 600 + Math.cos(a) * (120 + k * 30), y = 190 + Math.sin(a * 1.3) * (60 + k * 8); c.fillStyle = k % 3 ? "#ffb84a" : "#ff5a4a"; c.fillRect(x - 4, y - 4, 8, 8); c.strokeStyle = c.fillStyle; c.strokeRect(x - 10, y - 10, 20, 20); }
    c.fillStyle = "#ffd36a"; c.font = "800 40px Vazirmatn, sans-serif"; c.direction = "rtl"; c.textAlign = "center";
    c.fillText(tx("مرکز فرماندهی طبقهٔ دوم — پایگاه زیرزمینی"), W / 2, 46);
    c.fillStyle = "#9fe8ff"; c.font = "600 26px Vazirmatn, sans-serif"; c.fillText(tx("وضعیت شبکه: برقرار · ارتباط ماهواره‌ای: فعال"), W / 2, H - 22);
    c.fillStyle = Math.floor(t * 2) % 2 ? "#ff4a3a" : "#5a1a14"; c.beginPath(); c.arc(W - 40, 40, 14, 0, 7); c.fill();
   },
   0.1,
  );
  this.screens.push(big);
  const bigM = new AXT.Mesh(new AXT.PlaneGeometry(26, 9.75), big.mat);
  bigM.position.set(cx, F + 5.6, r.z1 - 0.12);
  bigM.rotation.y = Math.PI;
  root.add(bigM);
  e.box(w.black, 27, 10.8, 0.3, cx, F + 5.6, r.z1 - 0.02);
  // console desks (3 rows x 4)
  const mk = (i) =>
   new Kc(256, 154, (c, W, H, t) => {
    c.fillStyle = "#041018"; c.fillRect(0, 0, W, H); c.strokeStyle = i % 3 === 1 ? "#ffb84a" : "#4af0ff"; c.lineWidth = 2;
    if (i % 3 === 0) { c.beginPath(); for (let x = 0; x < W; x += 4) { const y = H / 2 + Math.sin(x * 0.07 + t * 2 + i) * 36 * Math.sin(x * 0.013 + t); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    else if (i % 3 === 1) for (let k = 0; k < 8; k++) { c.fillStyle = "#ffb84a"; c.fillRect(14, 14 + k * 16, 18 + ((k * 53 + Math.floor(t * 3 + i)) % 140), 8); }
    else { c.beginPath(); c.arc(W / 2, H / 2, 56, 0, 7); c.stroke(); c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2 + Math.cos(t * 2 + i) * 56, H / 2 + Math.sin(t * 2 + i) * 56); c.stroke(); }
   }, 0.3);
  let si = 0;
  for (let row = 0; row < 3; row++)
   for (let col = 0; col < 4; col++) {
    const x = cx - 15 + col * 10, z = r.z0 + 10 + row * 8.5;
    e.box(w.steelDark, 7.4, 0.95, 1.9, x, F + 0.48, z);
    e.box(w.black, 7.6, 0.1, 2.1, x, F + 1.0, z);
    e.box(w.crate, 2.2, 1.0, 0.9, x, F + 0.5, z - 2.2);
    for (const dx of [-2.3, 0, 2.3]) {
     const m = mk(si++);
     this.screens.push(m);
     const pm = new AXT.Mesh(new AXT.PlaneGeometry(2.0, 1.2), m.mat);
     pm.position.set(x + dx, F + 1.95, z - 0.1);
     pm.rotation.set(0.35, Math.PI, 0);
     root.add(pm);
     e.box(w.black, 2.12, 1.3, 0.1, x + dx, F + 1.92, z - 0.02, 0, 1, 0.35);
    }
    this.world.solid(x - 3.8, x + 3.8, z - 1, z + 1, "l2desk").lv = 2;
   }
  // central holo-table
  e.cyl(w.steelDark, 3.2, 3.6, 0.9, cx, F + 0.45, r.z0 + 33, 24);
  e.cyl(w.black, 3, 3, 0.12, cx, F + 0.95, r.z0 + 33, 24);
  const ring = new AXT.Mesh(new AXT.TorusGeometry(2.4, 0.05, 8, 40), axGlow(0.2, 0.9, 1, 2.5));
  ring.rotation.x = Math.PI / 2; ring.position.set(cx, F + 1.8, r.z0 + 33); root.add(ring); this.ring = ring;
  this.world.solid(cx - 3.6, cx + 3.6, r.z0 + 29.4, r.z0 + 36.6, "l2holo").lv = 2;
  // wall maps + status board on the side walls
  e.box(w.steelDark, 0.4, 3.6, 18, r.x0 + 0.3, F + 4.2, (r.z0 + r.z1) / 2);
  e.build(root, { cast: false, receive: true });
 }
 buildDoors() {
  const F = AXD.l2.floor, M = this.m;
  const D = (x, z, ang, w2, h, label) => this.doors.push(new AXDoor(M, { x, y: F, z, ang, w: w2, h, lv: 2, r: 11, label, kind: "blast" }));
  D(234, 382, Math.PI / 2, 8, 5, "درِ ضدانفجار");
  D(214, 418, 0, 8, 5, "ورودی فرماندهی");
  D(214, 345, 0, 8, 5, "ورودی کارگاه");
  D(176, 382, Math.PI / 2, 8, 5, "درِ نیروگاه");
 }
 update(dt, time) {
  for (const s of this.screens) s.update(dt, time);
  const k = 2 + Math.sin(time * 6) * 1.6;
  for (const b of this.beacons) b.m.emissiveIntensity = 1.2 + 2.6 * Math.max(0, Math.sin(time * 5 + b.ph));
  if (this.ring) this.ring.rotation.z += dt * 0.6;
 }
}

/* ================= v5 vehicle elevator: surface <-> level 2 ================= */
class AXLift {
 constructor(mgr) {
  this.m = mgr;
  this.world = mgr.world;
  this.game = mgr.game;
  const E = AXD.ev;
  this.group = new kt();
  mgr.root.add(this.group);
  this.dir = 0;
  this.t = 0;
  E.y = 0; E.hatch = 0; E.moving = 0;
  this.x0 = E.x - E.hx; this.x1 = E.x + E.hx; this.z0 = E.z - E.hz; this.z1 = E.z + E.hz;
  this.buildSurface();
  this.buildPlatform();
  this.buildHatch();
  this.buildStations();
  this.fences = [
   this.world.solid(this.x0, this.x1, this.z0 - 1, this.z0, "axliftN"),
   this.world.solid(this.x0, this.x1, this.z1, this.z1 + 1, "axliftS"),
   this.world.solid(this.x1, this.x1 + 1, this.z0, this.z1, "axliftE"),
  ];
  this.gate = this.world.solid(this.x0 - 3.2, this.x0, this.z0, this.z1, "axliftW");
  this.apply();
 }
 buildSurface() {
  const E = AXD.ev, e = new xi(), ni = 3.6, g = this.group;
  const cy = -0.13;
  e.box(w.concreteOut, E.hx * 2 + 2 * ni, 0.3, ni, E.x, cy, this.z0 - ni / 2, 0, 4);
  e.box(w.concreteOut, E.hx * 2 + 2 * ni, 0.3, ni, E.x, cy, this.z1 + ni / 2, 0, 4);
  e.box(w.concreteOut, ni, 0.3, E.hz * 2, this.x0 - ni / 2, cy, E.z, 0, 4);
  e.box(w.concreteOut, ni, 0.3, E.hz * 2, this.x1 + ni / 2, cy, E.z, 0, 4);
  for (const [sx, sz, x, z] of [
   [E.hx * 2, 0.5, E.x, this.z0 - 0.25],
   [E.hx * 2, 0.5, E.x, this.z1 + 0.25],
   [0.5, E.hz * 2 + 1, this.x1 + 0.25, E.z],
   [0.5, E.hz * 2 + 1, this.x0 - 0.25, E.z],
  ]) e.box(w.hazardOut, sx, 0.04, sz, x, 0.05, z, 0, 1);
  // guard posts + rails (visual)
  for (const [x, z] of [[this.x0 - 1, this.z0 - 1], [this.x1 + 1, this.z0 - 1], [this.x0 - 1, this.z1 + 1], [this.x1 + 1, this.z1 + 1], [E.x, this.z0 - 1], [E.x, this.z1 + 1], [this.x1 + 1, E.z]]) {
   e.box(w.metalOutDark, 0.18, 1.2, 0.18, x, 0.6, z);
  }
  e.box(w.pipeYellow, E.hx * 2 + 2, 0.1, 0.1, E.x, 1.15, this.z0 - 1);
  e.box(w.pipeYellow, E.hx * 2 + 2, 0.1, 0.1, E.x, 1.15, this.z1 + 1);
  e.box(w.pipeYellow, 0.1, 0.1, E.hz * 2 + 2, this.x1 + 1, 1.15, E.z);
  // gate frame (west side, vehicles drive in from here)
  for (const z of [this.z0 - 0.6, this.z1 + 0.6]) {
   e.box(w.metalOutDark, 0.5, 5, 0.5, this.x0 - 1.6, 2.5, z);
   e.box(w.hazardOut, 0.54, 1.2, 0.54, this.x0 - 1.6, 0.6, z, 0, 1);
  }
  e.box(w.metalOutDark, 0.5, 0.5, E.hz * 2 + 1.7, this.x0 - 1.6, 5.2, E.z);
  e.box(w.lampRed, 0.4, 0.4, 0.4, this.x0 - 1.6, 5.7, E.z);
  e.build(g, { cast: true, receive: true });
  axSign(g, "آسانسور خودرو ◄ پایگاه زیرزمینی", "VEHICLE ELEVATOR · LEVEL 2", 9, 1.7, this.x0 - 1.75, 6.6, E.z, -Math.PI / 2, "#10294a");
  axSign(g, "آسانسور خودرو ◄ پایگاه زیرزمینی", "VEHICLE ELEVATOR · LEVEL 2", 9, 1.7, this.x0 - 1.45, 6.6, E.z, Math.PI / 2, "#10294a");
 }
 buildPlatform() {
  const E = AXD.ev, g = this.group;
  const p = (this.plat = new kt());
  g.add(p);
  const e = new xi(), hx = E.hx, hz = E.hz;
  e.box(w.steelDark, hx * 2, 0.8, hz * 2, 0, -0.4, 0, 0, 3);
  e.box(w.floor, hx * 2 - 1.4, 0.04, hz * 2 - 1.4, 0, 0.02, 0, 0, 5);
  e.box(w.hazard, hx * 2, 0.05, 0.7, 0, 0.03, -hz + 0.35, 0, 1);
  e.box(w.hazard, hx * 2, 0.05, 0.7, 0, 0.03, hz - 0.35, 0, 1);
  e.box(w.hazard, 0.7, 0.05, hz * 2, -hx + 0.35, 0.03, 0, 0, 1);
  e.box(w.hazard, 0.7, 0.05, hz * 2, hx - 0.35, 0.03, 0, 0, 1);
  for (const c of [-2.5, 2.5]) e.box(w.pipeYellow, hx * 2 - 3.4, 0.02, 0.22, 0, 0.055, c);
  this.beaconMats = [];
  for (const c of [-1, 1])
   for (const h of [-1, 1]) {
    const x = c * (hx - 0.3), z = h * (hz - 0.3);
    e.box(w.steelDark, 0.5, 3.6, 0.5, x, 1.8, z);
    e.box(w.hazard, 0.54, 0.9, 0.54, x, 0.6, z, 0, 1);
    e.box(w.black, 0.55, 0.3, 0.55, x, 3.7, z);
    const m = w.lampWarm.clone();
    this.beaconMats.push(m);
    axMesh(new AXT.SphereGeometry(0.26, 10, 8), m, p, x, 3.98, z, false);
   }
  for (const c of [-1, 1]) {
   const z = c * (hz - 0.3);
   e.box(w.pipeYellow, hx * 2 - 1.2, 0.12, 0.12, 0, 1.1, z);
   e.box(w.pipeYellow, hx * 2 - 1.2, 0.1, 0.1, 0, 0.55, z);
  }
  for (const c of [-5, 0, 5]) e.box(w.steelDark, hx * 2 - 0.6, 0.5, 0.7, 0, -1.05, c);
  for (const c of [-7.6, 0, 7.6]) e.box(w.steelDark, 0.7, 0.5, hz * 2 - 0.6, c, -1.55, 0);
  e.build(p, { cast: true, receive: true });
  // console pedestal on the platform + animated status screen
  const cons = (this.consoleLocal = { x: -hx + 1.5, z: -hz + 1.6 });
  axBox(p, w.steelDark, 0.9, 1.1, 0.7, cons.x, 0.55, cons.z);
  this.status = new Kc(384, 192, (c, W, H, t) => {
   c.fillStyle = "#05120c"; c.fillRect(0, 0, W, H);
   const y = E.y, depth = Math.round(-y);
   c.direction = "rtl"; c.textAlign = "center"; c.fillStyle = "#6dffa8"; c.font = "800 34px Vazirmatn, sans-serif";
   c.fillText(tx("آسانسور خودرو"), W / 2, 34);
   c.font = "700 28px Vazirmatn, sans-serif"; c.fillStyle = "#ffd36a";
   c.fillText(tx(E.moving ? (E.dir > 0 ? "در حال بالا رفتن" : "در حال پایین رفتن") : y > -1 ? "توقف: سطح زمین" : y < -43 ? "توقف: طبقهٔ دوم" : "توقف"), W / 2, 80);
   c.fillStyle = "#9fe8ff"; c.font = "800 44px Vazirmatn, sans-serif";
   c.fillText(tx(`عمق ${ct(depth)} متر`), W / 2, 130);
   c.fillStyle = Math.floor(t * 2) % 2 && E.moving ? "#ff4a3a" : "#3a1a14"; c.beginPath(); c.arc(30, 30, 12, 0, 7); c.fill();
   c.fillStyle = "#2a6"; c.fillRect(20, H - 22, ((44 + y) / 44) * (W - 40) + 0, 10);
  }, 0.15);
  const sc = new AXT.Mesh(new AXT.PlaneGeometry(0.8, 0.4), this.status.mat);
  sc.position.set(cons.x, 1.3, cons.z + 0.1);
  sc.rotation.x = -0.5;
  p.add(sc);
  axBox(p, w.black, 0.86, 0.46, 0.06, cons.x, 1.28, cons.z).rotation.x = -0.5;
  // hydraulic rams under the platform
  this.rams = [];
  const geo = new AXT.CylinderGeometry(1, 1, 1, 14), mats = [w.steelDark, w.pipeGray, w.steel];
  for (const c of [-1, 1])
   for (const h of [-1, 1]) {
    const d = { x: E.x + c * (hx - 1.8), z: E.z + h * (hz - 1.5), st: [], col: [] };
    for (let q = 0; q < 3; q++) { const m = new AXT.Mesh(geo, mats[q]); m.castShadow = true; g.add(m); d.st.push(m); }
    for (let q = 0; q < 2; q++) { const m = new AXT.Mesh(geo, w.pipeYellow); g.add(m); d.col.push(m); }
    this.rams.push(d);
   }
 }
 buildHatch() {
  const E = AXD.ev, g = this.group;
  this.leaves = [];
  for (const [sg, z] of [[1, this.z0], [-1, this.z1]]) {
   const piv = new kt();
   piv.position.set(E.x, 0, z);
   g.add(piv);
   const m = axMesh(new AXT.BoxGeometry(E.hx * 2, 0.5, E.hz - 0.05), w.metalOutDark, piv, 0, -0.25, (sg * (E.hz - 0.05)) / 2);
   const s = axMesh(new AXT.BoxGeometry(E.hx * 2 - 1.4, 0.05, E.hz - 1.5), w.hazardOut, piv, 0, 0.01, (sg * (E.hz - 0.05)) / 2, false);
   const t = new AXT.Mesh(new AXT.PlaneGeometry(6, 1.5), new AXT.MeshBasicMaterial({ map: on("دریچهٔ آسانسور خودرو", "VEHICLE LIFT HATCH", 512, 128), toneMapped: false }));
   t.rotation.x = -Math.PI / 2; t.rotation.z = sg > 0 ? 0 : Math.PI; t.position.set(0, 0.07, (sg * (E.hz - 0.05)) / 2);
   piv.add(t);
   this.leaves.push({ piv, sgn: sg });
  }
 }
 buildStations() {
  const E = AXD.ev, F = AXD.l2.floor;
  const mk = (x, y, z, ry) => {
   const g = new kt();
   g.position.set(x, y, z);
   g.rotation.y = ry;
   this.group.add(g);
   axBox(g, w.steelDark, 0.9, 1.1, 0.7, 0, 0.55, 0);
   axBox(g, w.hazard, 0.96, 0.25, 0.76, 0, 0.2, 0);
   const sg = new AXT.Mesh(new AXT.PlaneGeometry(0.8, 0.4), new AXT.MeshBasicMaterial({ map: on("آسانسور", "LIFT CONTROL", 384, 192, "#10331f", "#d6ffe0"), toneMapped: false }));
   sg.position.set(0, 1.3, 0.1); sg.rotation.x = -0.5; g.add(sg);
   return g;
  };
  this.stations = [
   { id: "top", x: this.x0 - 4.2, z: this.z0 + 2, y: 0, label: "سطح زمین" },
   { id: "bot", x: this.x0 - 4.2, z: this.z0 + 2, y: F, label: "طبقهٔ دوم" },
  ];
  for (const s of this.stations) mk(s.x, s.y, s.z, -Math.PI / 2);
 }
 get atBottom() { return AXD.ev.y <= AXD.ev.bot + 0.2; }
 get atTop() { return AXD.ev.y >= AXD.ev.top - 0.2; }
 depth() { return -AXD.ev.y; }
 statusText() { return `آسانسور خودرو ${AXD.ev.moving > 0 ? "در حال بالا رفتن" : "در حال پایین آمدن"} — عمق ${ct(Math.round(this.depth()))} متر`; }
 inRect(b, m = 0) { return b.x > this.x0 - m && b.x < this.x1 + m && b.z > this.z0 - m && b.z < this.z1 + m; }
 onPlatform(x, z, y) { return x > this.x0 && x < this.x1 && z > this.z0 && z < this.z1 && Math.abs(y - AXD.ev.y) < 3.5; }
 bodies() {
  const t = this.game, out = [];
  t.driving || out.push({ x: t.player.pos.x, z: t.player.pos.z, y: t.player.y, r: 0.5, who: "player", v: null });
  for (const v of t.vehicles) for (const c of v.circles()) out.push({ x: c.x, z: c.z, y: v.y, r: c.r, who: v.kind, v });
  return out;
 }
 request(dir = 0) {
  const g = this.game, ui = g.ui, E = AXD.ev;
  if (this.dir !== 0) { ui.toast("آسانسور در حال حرکت است", "warn"); return false; }
  let n = dir || (this.atTop ? -1 : 1);
  if (n < 0 && this.atBottom) { ui.toast("آسانسور همین حالا در طبقهٔ دوم است", ""); return false; }
  if (n > 0 && this.atTop) { ui.toast("آسانسور همین حالا در سطح زمین است", ""); return false; }
  const bodies = this.bodies();
  for (const b of bodies)
   if (b.v && this.inRect(b, 2.2) && Math.abs(b.v.y - E.y) < 3.5) {
    if (b.v.deployed) { ui.toast("جک‌های لانچر باید جمع باشد", "warn"); return false; }
    if (b.x - b.r < this.x0 + 0.15 || b.x + b.r > this.x1 - 0.15 || b.z - b.r < this.z0 + 0.15 || b.z + b.r > this.z1 - 0.15) { ui.toast("خودرو را کامل داخل سکوی آسانسور بگذار", "warn"); return false; }
   }
  for (const b of bodies) if (this.inRect(b, 0)) {
   if (n < 0 && b.y < E.y - 3.5) { ui.toast("زیر سکوی آسانسور مانع هست", "warn"); return false; }
   if (n > 0 && b.y > E.top + 3.5) { ui.toast("روی دریچه مانع هست", "warn"); return false; }
  }
  this.dir = n; E.dir = n; E.moving = n; this.t = 0;
  g.audio.hydraulic(true, 0.2);
  g.audio.click();
  this.m.sound("liftStart", null, n);
  ui.toast(n < 0 ? "آسانسور خودرو — پایین رفتن به طبقهٔ دوم (۴۴ متر)" : "آسانسور خودرو — بالا رفتن به سطح زمین", "good");
  this.apply();
  return true;
 }
 update(dt) {
  const g = this.game, E = AXD.ev;
  this.t += dt;
  if (this.dir !== 0) {
   const target = this.dir > 0 ? E.top : E.bot, from = this.dir > 0 ? E.bot : E.top;
   const s = Math.abs(target - E.y), o = Math.abs(E.y - from);
   const a = Dt(1.4 + Math.min(s, o) * 0.95, 0.9, E.speed);
   E.y += this.dir * a * dt;
   g.audio.hydraulic(true, a / E.speed);
   this.m.sound("liftLoop", null, a / E.speed);
   if (g.cam && g.cam.shake !== void 0 && !g.cin) g.cam.shake = Math.max(g.cam.shake, 0.03 * (a / E.speed));
   if ((target - E.y) * this.dir <= 0) {
    E.y = target; this.dir = 0; E.dir = 0; E.moving = 0;
    g.audio.hydraulic(false);
    g.audio.thud(0.4);
    this.m.sound("liftStop", null, 0);
    g.ui.toast(target === E.top ? "به سطح زمین رسیدی" : "به طبقهٔ دوم رسیدی", "good");
   }
  }
  E.hatch = Ue(E.top - 19, E.top - 8, E.y);
  this.status.update(dt, this.m.time);
  this.apply();
 }
 apply() {
  const E = AXD.ev, y = E.y;
  this.plat.position.set(E.x, y, E.z);
  const open = y < -0.5;
  for (const f of this.fences) f.enabled = open;
  this.gate.enabled = y < -0.4;
  const F = AXD.l2.floor;
  for (const d of this.rams) {
   const a = y - 0.85, l = Math.max(0.5, a - F);
   const c = [[0, 0.42, 0.62], [0.34, 0.74, 0.5], [0.66, 1, 0.38]];
   for (let h = 0; h < 3; h++) {
    const [d0, p1, f] = c[h], u = (p1 - d0) * l;
    d.st[h].scale.set(f, u, f);
    d.st[h].position.set(d.x, F + d0 * l + u / 2, d.z);
   }
   for (let h = 0; h < 2; h++) {
    d.col[h].scale.set(h === 0 ? 0.78 : 0.62, 0.35, h === 0 ? 0.78 : 0.62);
    d.col[h].position.set(d.x, F + (h === 0 ? 0.4 : 0.72) * l, d.z);
   }
  }
  const n = E.hatch * 1.5;
  for (const l of this.leaves) l.piv.rotation.x = -l.sgn * n;
  const bl = this.dir !== 0 ? (Math.sin(this.t * 9) > 0 ? 4.5 : 0.15) : 0.5;
  for (const m of this.beaconMats) m.emissiveIntensity = bl;
 }
 interact() {
  const g = this.game, e = g.player.pos, y = g.player.y, E = AXD.ev;
  if (g.driving) {
   const v = g.driving;
   if (this.onPlatform(v.pos.x, v.pos.z, v.y)) {
    const a = "<kbd>E</kbd> پیاده شدن";
    return this.dir !== 0
     ? { text: `${this.statusText()} · ${a}`, fn: () => { Math.abs(v.speed) < 2.5 && g.exitVehicle(); } }
     : { text: `<kbd>L</kbd> ${this.atTop ? "پایین رفتن به طبقهٔ دوم" : "بالا رفتن به سطح زمین"} (آسانسور خودرو) · ${a}`, fn: () => (Math.abs(v.speed) < 2.5 ? g.exitVehicle() : g.ui.toast("اول توقف کن", "warn")) };
   }
   return null;
  }
  const pts = [{ x: E.x + this.consoleLocal.x, z: E.z + this.consoleLocal.z, y: E.y, id: "plat" }, ...this.stations];
  for (const o of pts) {
   if (Math.hypot(e.x - o.x, e.z - o.z) > 3.3 || Math.abs(y - o.y) > 3.5) continue;
   if (this.dir !== 0) return { text: this.statusText(), fn: null };
   if (o.id === "plat") return { text: `<kbd>E</kbd> آسانسور خودرو: ${this.atTop ? "پایین رفتن به طبقهٔ دوم" : this.atBottom ? "بالا رفتن به سطح زمین" : "ادامه"}`, fn: () => this.request(0) };
   const here = (o.id === "top" && this.atTop) || (o.id === "bot" && this.atBottom);
   return here
    ? { text: `<kbd>E</kbd> آسانسور خودرو: ${this.atTop ? "پایین رفتن به طبقهٔ دوم" : "بالا رفتن به سطح زمین"}`, fn: () => this.request(0) }
    : { text: `<kbd>E</kbd> فراخوانی آسانسور به ${o.label}`, fn: () => this.request(o.id === "top" ? 1 : -1) };
  }
  return null;
 }
 onPlatformNow() {
  const g = this.game, b = g.driving ? { x: g.driving.pos.x, z: g.driving.pos.z, y: g.driving.y } : { x: g.player.pos.x, z: g.player.pos.z, y: g.player.y };
  return this.onPlatform(b.x, b.z, b.y);
 }
 keyPress() { return this.request(0); }
 locks(v) { return this.dir !== 0 && this.onPlatform(v.pos.x, v.pos.z, v.y); }
 reset() {
  this.dir = 0; AXD.ev.moving = 0; AXD.ev.dir = 0; AXD.ev.y = 0; AXD.ev.hatch = 0;
  this.game.audio && this.game.audio.hydraulic(false);
  this.apply();
 }
}

/* ================= v5 cab: hollow cab with door, interior, animated displays, seated driver ================= */
var AXSPEC = {
 tel: { hw: 1.45, zMin: 3.65, zMax: 6.25, floorY: 1.5, belt: 2.45, roofY: 3.6, dz0: 4.4, dz1: 5.62, doorTop: 3.3, seatX: 0.62, seatZ: 4.82, wheelZ: 5.323, dashZ: 5.92, dashD: 0.45, stepZ: 4.957, stepD: 0.74, step: [[1.76, 0.425], [1.622, 0.948]], ground: { x: 2.134, z: 4.689 }, exitG: { x: 2.95, z: 4.775 }, closed: true },
 jeep: { hw: 0.96, zMin: -0.4, zMax: 1.5, floorY: 1.35, belt: 1.72, roofY: 1.72, dz0: -0.3, dz1: 0.85, doorTop: 1.72, seatX: 0.44, seatZ: -0.05, wheelZ: .457, dashZ: 1.12, dashD: 0.35, stepZ: .22, stepD: 0.89, step: [[1.165, .549]], ground: { x: 1.627, z: -.019 }, exitG: { x: 2.265, z: .06 }, closed: false },
};
function axGlassMat() {
 return new AXT.MeshStandardMaterial({ color: 0x1d2c34, roughness: 0.08, metalness: 0.85, transparent: true, opacity: 0.34, side: AXT.DoubleSide, depthWrite: false });
}
function axBuildCab(v) {
 const S = AXSPEC[v.kind], hw = S.hw, F = S.floorY, cab = new kt();
 const camo = (v.kind === "tel" ? w.camo : w.olive).clone();
 camo.side = AXT.DoubleSide;
 const dark = w.metalOutDark.clone();
 dark.side = AXT.DoubleSide;
 const glass = axGlassMat();
 const inter = axMat(0x2b2f2a, 0.9, 0.05, { side: AXT.DoubleSide });
 const seatM = axMat(0x3a3c33, 0.95, 0.02);
 const B = (m, sx, sy, sz, x, y, z, p = cab, cast = true) => axMesh(new AXT.BoxGeometry(sx, sy, sz), m, p, x, y, z, cast);
 const zc = (S.zMin + S.zMax) / 2, zl = S.zMax - S.zMin;
 let dome = null;
 // ---- floor
 B(inter, hw * 2 - 0.1, 0.1, zl - 0.1, 0, F - 0.05, zc, cab, false);
 const bodyTop = S.belt;
 if (S.closed) {
  const lowH = bodyTop - (F - 0.35), lowY = (bodyTop + (F - 0.35)) / 2;
  B(camo, hw * 2, lowH, 0.12, 0, lowY, S.zMax - 0.06);
  B(camo, hw * 2, lowH, 0.12, 0, lowY, S.zMin + 0.06);
  B(camo, 0.12, lowH, zl, -hw + 0.06, lowY, zc);
  B(camo, 0.12, lowH, S.zMax - S.dz1, hw - 0.06, lowY, (S.zMax + S.dz1) / 2);
  B(camo, 0.12, lowH, S.dz0 - S.zMin, hw - 0.06, lowY, (S.zMin + S.dz0) / 2);
  B(camo, 0.12, 0.3, S.dz1 - S.dz0, hw - 0.06, F - 0.2, (S.dz0 + S.dz1) / 2); // sill
  // greenhouse
  B(camo, hw * 2 + 0.1, 0.14, zl + 0.1, 0, S.roofY, zc);
  const gh = S.roofY - bodyTop;
  for (const sx of [-1, 1]) for (const z of [S.zMin + 0.1, S.zMax - 0.14]) B(dark, 0.1, gh, 0.1, sx * (hw - 0.05), (S.roofY + bodyTop) / 2, z);
  B(glass, 0.04, gh - 0.1, zl - 0.3, -hw + 0.05, (S.roofY + bodyTop) / 2, zc, cab, false);
  B(glass, 0.04, gh - 0.1, S.zMax - S.dz1 - 0.1, hw - 0.05, (S.roofY + bodyTop) / 2, (S.zMax + S.dz1) / 2, cab, false);
  B(glass, 0.04, gh - 0.1, S.dz0 - S.zMin - 0.2, hw - 0.05, (S.roofY + bodyTop) / 2, (S.zMin + S.dz0) / 2, cab, false);
  B(camo, 0.12, S.roofY - S.doorTop, S.dz1 - S.dz0, hw - 0.06, (S.roofY + S.doorTop) / 2, (S.dz0 + S.dz1) / 2);
  B(glass, hw * 2 - 0.3, gh - 0.1, 0.04, 0, (S.roofY + bodyTop) / 2, S.zMin + 0.12, cab, false);
  const ws = B(glass, hw * 2 - 0.2, gh + 0.1, 0.05, 0, (S.roofY + bodyTop) / 2, S.zMax - 0.1, cab, false);
  ws.rotation.x = -0.1;
  for (const x of [-0.5, 0.45]) { const wp = B(w.black, 0.9, 0.03, 0.03, x, bodyTop + 0.12, S.zMax - 0.02, cab, false); wp.rotation.z = 0.3; }
  dome = B(axGlow(1, 0.85, 0.55, 0.3), 0.5, 0.05, 0.25, 0, S.roofY - 0.1, zc, cab, false);
  // storage cabinet behind the seats
  B(inter, 1.3, 0.9, 0.4, -0.3, F + 0.45, S.zMin + 0.38);
  B(seatM, 0.5, 0.25, 0.4, 0.78, F + 0.13, S.zMin + 0.38);
 } else {
  const lowH = 0.42, lowY = F + 0.1;
  B(camo, 0.12, lowH, zl - 0.2, -hw + 0.06, lowY, zc - 0.1);
  B(camo, 0.12, lowH, S.zMax - S.dz1, hw - 0.06, lowY, (S.zMax + S.dz1) / 2);
  B(camo, 0.12, lowH, S.dz0 - S.zMin, hw - 0.06, lowY, (S.zMin + S.dz0) / 2);
  B(camo, hw * 2, lowH, 0.12, 0, lowY, S.zMin + 0.06);
  for (const sx of [-1, 1]) {
   const p = B(dark, 0.07, 0.75, 0.07, sx * (hw - 0.08), F + 0.7, S.zMax - 0.25);
   p.rotation.x = -0.25;
  }
  const ws = B(glass, hw * 2 - 0.22, 0.62, 0.04, 0, F + 0.68, S.zMax - 0.24, cab, false);
  ws.rotation.x = -0.25;
  B(dark, hw * 2 - 0.1, 0.06, 0.06, 0, F + 1.02, S.zMax - 0.33);
  for (const sx of [-1, 1]) B(dark, 0.07, 1.0, 0.07, sx * (hw - 0.1), F + 0.9, S.zMin + 0.1);
  B(dark, hw * 2 - 0.1, 0.07, 0.07, 0, F + 1.4, S.zMin + 0.1);
 }
 // ---- steps
 for (const [x, y] of S.step) B(dark, 0.45, 0.07, S.stepD, x, y, S.stepZ);
 // ---- seats
 for (const sx of [-1, 1]) {
  const x = sx * S.seatX;
  B(seatM, 0.52, 0.16, 0.55, x, F + 0.38, S.seatZ);
  B(seatM, 0.52, 0.7, 0.12, x, F + 0.8, S.seatZ - 0.3);
  B(seatM, 0.34, 0.2, 0.1, x, F + 1.22, S.seatZ - 0.3);
  B(dark, 0.3, 0.3, 0.3, x, F + 0.15, S.seatZ);
 }
 if (!S.closed) B(seatM, 1.6, 0.3, 0.5, 0, F + 0.3, S.zMin - 0.45);
 // ---- dashboard
 const dz = S.dashZ, dd = S.dashD;
 B(inter, hw * 2 - 0.1, 0.34, dd, 0, F + 0.88, dz);
 B(w.black, hw * 2 - 0.2, 0.05, dd - 0.08, 0, F + 1.06, dz, cab, false);
 // steering wheel
 const wheelG = new kt();
 wheelG.position.set(S.seatX, F + 0.98, S.wheelZ);
 wheelG.rotation.x = 0.95;
 cab.add(wheelG);
 axMesh(new AXT.TorusGeometry(0.2, 0.028, 8, 22), w.black, wheelG, 0, 0, 0, false);
 axMesh(new AXT.CylinderGeometry(0.03, 0.03, 0.4, 6).rotateX(Math.PI / 2), w.black, wheelG, 0, 0, 0.2, false);
 for (let a = 0; a < 3; a++) { const sp = axMesh(new AXT.BoxGeometry(0.4, 0.03, 0.03), w.black, wheelG, 0, 0, 0, false); sp.rotation.z = (a * Math.PI) / 3; }
 // gear lever / handbrake
 B(w.black, 0.06, 0.22, 0.06, 0, F + 0.22, S.seatZ + 0.35);
 B(w.black, 0.08, 0.06, 0.4, 0.3, F + 0.18, S.seatZ + 0.2);
 // ---- instrument screens
 const clusterDraw = (c, W, H, t) => {
  const sp = Math.abs(v.speed) * 3.6, mx = v.p.maxSpeed * 3.6;
  c.fillStyle = "#03090c"; c.fillRect(0, 0, W, H);
  c.strokeStyle = "#1c3a44"; c.lineWidth = 2; c.strokeRect(2, 2, W - 4, H - 4);
  const cx = 74, cy = 78, r = 54;
  c.lineWidth = 7; c.strokeStyle = "#0e2a33"; c.beginPath(); c.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 2.25); c.stroke();
  const k = Math.min(1, sp / mx);
  c.strokeStyle = k > 0.85 ? "#ff5a3a" : "#3affb0"; c.beginPath(); c.arc(cx, cy, r, Math.PI * 0.75, Math.PI * (0.75 + 1.5 * Math.max(0.02, k))); c.stroke();
  c.fillStyle = "#d8fff0"; c.font = "800 34px sans-serif"; c.textAlign = "center"; c.fillText(String(Math.round(sp)), cx, cy + 8);
  c.font = "600 13px sans-serif"; c.fillStyle = "#7fb"; c.fillText("km/h", cx, cy + 28);
  const gear = v.speed < -0.3 ? "R" : v.input && v.input.hand ? "P" : Math.abs(v.speed) < 0.2 ? "N" : "D";
  c.font = "800 30px sans-serif"; c.fillStyle = gear === "R" ? "#ffb84a" : "#9fe8ff"; c.fillText(gear, 176, 40);
  const bar = (y, val, col, lab) => { c.fillStyle = "#0e2a33"; c.fillRect(140, y, 100, 9); c.fillStyle = col; c.fillRect(140, y, 100 * Math.max(0, Math.min(1, val)), 9); c.fillStyle = "#8ab"; c.font = "600 11px sans-serif"; c.textAlign = "left"; c.fillText(lab, 140, y - 3); };
  bar(66, (Math.abs(v.speed) / v.p.maxSpeed) * 0.7 + 0.18 + Math.sin(t * 9) * 0.02, "#ffd36a", "RPM");
  bar(88, v.deployed ? Math.min(1, v.jackT) : 0.08 + 0.02 * Math.sin(t * 2), "#4af0ff", "HYD");
  bar(110, 0.78 - (t % 600) * 0.0001, "#6dff9a", "FUEL");
  c.textAlign = "right"; c.font = "700 13px sans-serif"; c.fillStyle = "#9fe8ff"; c.fillText(v.kind === "tel" ? "TEL-" + (v.id + 1) : "JEEP", W - 8, H - 8);
 };
 const mapDraw = (c, W, H, t) => {
  c.fillStyle = "#04120c"; c.fillRect(0, 0, W, H);
  c.strokeStyle = "rgba(60,255,150,.55)"; c.lineWidth = 1.5;
  const cx = W / 2, cy = H / 2 + 6;
  for (let k = 1; k <= 3; k++) { c.beginPath(); c.arc(cx, cy, k * 26, 0, 7); c.stroke(); }
  c.beginPath(); c.moveTo(cx - 80, cy); c.lineTo(cx + 80, cy); c.moveTo(cx, cy - 80); c.lineTo(cx, cy + 80); c.stroke();
  const a = t * 2.0;
  c.fillStyle = "rgba(60,255,150,.22)"; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, 78, a - 0.5, a); c.closePath(); c.fill();
  c.save(); c.translate(cx, cy); c.rotate(-v.heading); c.fillStyle = "#ffd36a"; c.beginPath(); c.moveTo(0, -9); c.lineTo(6, 7); c.lineTo(-6, 7); c.closePath(); c.fill(); c.restore();
  c.fillStyle = "#9fe8ff"; c.font = "700 12px monospace"; c.textAlign = "left";
  c.fillText("X " + Math.round(v.pos.x) + "  Z " + Math.round(v.pos.z), 6, 14);
  c.fillText("ALT " + Math.round(v.y), 6, H - 6);
  c.fillStyle = Math.floor(t * 2) % 2 ? "#ff4a3a" : "#4a1a14"; c.beginPath(); c.arc(W - 12, 12, 5, 0, 7); c.fill();
 };
 const scr1 = new Kc(256, 128, clusterDraw, 0.1), scr2 = new Kc(192, 128, mapDraw, 0.12);
 const tiltScreen = (scr, wd, hd, x, y, z) => {
  const m = new AXT.Mesh(new AXT.PlaneGeometry(wd, hd), scr.mat);
  m.position.set(x, y, z);
  m.rotation.set(0.62, Math.PI, 0);
  cab.add(m);
  return m;
 };
 const sy = F + 1.07;
 tiltScreen(scr1, 0.42, 0.21, S.seatX, sy, dz - dd / 2 + 0.06);
 tiltScreen(scr2, 0.34, 0.23, S.seatX - 0.5 > -0.2 ? 0.0 : S.seatX - 0.55, sy, dz - dd / 2 + 0.06);
 // warning lights (6)
 const wl = [];
 const cols = [[1, 0.1, 0.05], [1, 0.6, 0.05], [1, 0.6, 0.05], [1, 0.1, 0.05], [0.15, 0.4, 1], [0.1, 1, 0.3]];
 cols.forEach((c, i) => {
  const m = new AXT.MeshStandardMaterial({ color: 0x050505, emissive: new AXT.Color(c[0], c[1], c[2]), emissiveIntensity: 0 });
  axMesh(new AXT.BoxGeometry(0.06, 0.03, 0.05), m, cab, -0.95 + i * 0.09 + (S.closed ? 0 : 0.3), F + 1.075, dz - dd / 2 + 0.02, false);
  wl.push({ m, c });
 });
 // Handholds at the outer edge of each jamb.
 for(const z of [S.dz0-.043,S.dz1+.043]){
   const reach=S.closed?.718:.469
   B(dark,.052,reach,.054,hw+.082,F+reach*.5+.043,z,cab)
   for(const y of [F+.061,F+reach+.017])B(dark,.19,.045,.054,hw+.016,y,z,cab)
 }
 // Front hinge, with a low latch for reaching from the running board.
 const door = new kt();
 door.position.set(hw - 0.04, F, S.dz1);
 cab.add(door);
 const dl = S.dz1 - S.dz0, dH = S.doorTop - F;
 if (S.closed) {
  B(camo, 0.1, 0.95, dl, 0, 0.475, dl / 2, door);
  B(glass, 0.05, dH - 0.95, dl - 0.1, 0, 0.95 + (dH - 0.95) / 2, dl / 2, door, false);
  B(dark, 0.14, dH, 0.06, 0, dH / 2, 0.03, door);
  B(dark, 0.14, dH, 0.06, 0, dH / 2, dl - 0.03, door);
  B(dark, 0.14, 0.06, dl, 0, dH - 0.03, dl / 2, door);
  B(dark, 0.14, 0.06, dl, 0, 0.95, dl / 2, door);
  B(w.black, 0.08, 0.05, 0.22, 0.084, 0.205, 0.215, door, false);
 } else {
  B(camo, 0.1, 0.4, dl, 0, 0.2, dl / 2, door);
  B(dark, 0.14, 0.05, dl, 0, 0.42, dl / 2, door);
  B(w.black, 0.08, 0.05, 0.2, 0.069, 0.302, 0.215, door, false);
 }
 for(const child of door.children)child.position.z-=dl;
 B(dark,.071,.067,.29,-.102,S.closed?.66:.31,-.74*dl,door);
 for(const side of [-1,1]){
  const z=side<0?S.dz0-.051:S.dz1+.048
  const hh=S.closed?.72:.42
  B(dark,.06,hh,.064,hw+.085,F+hh*.6,z)
  for(const f of [.16,1.04])B(dark,.21,.056,.061,hw+.024,F+hh*f,z)
 }
 for(const [x,y] of S.step){
  for(let j=-3;j<=3;j++)B(w.metalOut,.412,.018,.031,x,y+.04,S.stepZ+j*.086)
  B(dark,.43,.125,.084,x-.181,y-.062,S.stepZ)
 }
 // ---- seated driver
 const drv = new sh("soldier", 7);
 drv.group.visible = false;
 cab.add(drv.group);
 v.group.add(cab);
 return { cab, door, doorOpen: 0, doorTarget: 0, wheel: wheelG, wl, drv, scr: [scr1, scr2], S, dome };
}
class AXDriver {
 constructor(mgr){this.m=mgr;this.game=mgr.game;this.busy=false;this.mode=null;this.v=null;this.t=0}
 locks(v){return this.busy&&this.v===v}
 start(v,entering){
  if(this.busy)return true
  if(!v?.ax)return false
  const a=v.ax,S=a.S,g=this.game,p=g.player
  this.v=v;this.t=this.age=0;this.entering=entering;this.busy=true
  this.mode=entering?'walk':'exitDoor'
  this.amount=entering?0:1
  this.target=v.worldPoint(S.ground.x,S.ground.z)
  this.ground={...S.ground,y:this.groundAt(S.ground)}
  a.exitSurface=this.groundAt(S.exitG)
  boardingPath(v,this.ground)
  this.dur=(S.closed?2.08:1.56)*(entering?1:.91)
  this.latch=false;this.stride=0;this.prev=0;this.ticks=0
  if(!entering){a.drv.group.visible=true;v.input.hand=true}
  p.speed=p.vx=p.vy=p.vz=0
  return true
 }
 groundAt(c){
  const v=this.v,pt=v.worldPoint(c.x,c.z)
  const q=new R(pt.x,ji(pt.x,pt.z,v.y+1.5),pt.z)
  return Dt(v.group.worldToLocal(q).y,-.51,.38)
 }
 beginEnter(v){return this.start(v,true)}
 beginExit(){return this.start(this.game.driving,false)}
 step(mode){this.t=0;this.mode=mode;this.latch=false}
 sound(n,k=1){this.m.sound(n,this.v.group.position,k)}
 finish(){
  const g=this.game,v=this.v,a=v.ax,enter=this.entering
  this.busy=false;this.mode=null;a.doorTarget=a.doorOpen=a.door.rotation.y=0
  if(enter)g.board0(v)
  else{a.drv.group.visible=false;g.exitVehicle0()}
  g.cam.manual=null;g.cam.yaw=v.heading+Math.PI;g.cam.pitch=enter?.187:.194
  g.cam.snap()
 }
 update(dt){
  if(!this.busy)return
  const g=this.game,v=this.v,a=v.ax,S=a.S
  this.t+=dt;this.age+=dt
  const T=this.t
  if(this.mode==='walk'){
   const p=g.player,dx=this.target.x-p.pos.x,dz=this.target.z-p.pos.z,d=Math.hypot(dx,dz)
   const travel=Math.min(d,(1.44+1.53*Ue(.1,1.25,d))*dt)
   if(d>.003){p.pos.x+=dx/d*travel;p.pos.z+=dz/d*travel}
   const desired=d>.5?Math.atan2(dx,dz):v.heading-1.39
   p.heading=E0(p.heading,desired,11,dt)
   p.y=ji(p.pos.x,p.pos.z,p.y+1)
   p.soldier.animate(dt,d>.13?travel/dt:0,0,p.heading)
   this.stride+=travel
   if(this.stride>.82){this.stride-=.82;g.audio.footstep(false)}
   p.sync()
   if(d<.035){
    this.step('open');this.age=0;this.ground.y=this.groundAt(S.ground);boardingPath(v,this.ground)
    p.setVisible(false);a.drv.group.visible=true
    driverPose(v,0,0,0,this.m.time)
   }
   return
  }
  const seated=this.mode==='exitDoor'||this.mode==='close'
  if(this.mode==='open'||this.mode==='exitDoor'){
   const reach=Ue(0,.25,T)*(1-Ue(.57,.882,T))
   if(T>.214&&!this.latch){this.latch=true;this.sound('doorOpen');a.doorTarget=1}
   driverPose(v,this.amount,reach,0,this.m.time)
   if(T>.845&&a.doorOpen>.98)this.step(this.entering?'climb':'descend')
  }else if(this.mode==='climb'||this.mode==='descend'){
   const x=Dt(T/this.dur,0,1),u=this.entering?x:1-x
   this.amount=u
   driverPose(v,u,0,0,this.m.time)
   const contacts=this.entering?[.277,.545,.936]:[.431,.714,.939]
   if(this.ticks<contacts.length&&x>=contacts[this.ticks]){
    if(this.ticks===2){if(this.entering)this.sound('seat');else g.audio.footstep(false)}
    else this.sound('tread',this.ticks)
    this.ticks++
   }
   if(x===1)this.step(this.entering?'close':'exitClose')
  }else{
   const reach=Ue(0,.205,T)*(1-Ue(.58,.828,T))
   if(T>.172)a.doorTarget=0
   if(T>.452&&!this.latch){this.sound('doorClose');this.latch=true}
   const away=!seated?Ue(.588,1.156,T):0
   driverPose(v,this.amount,reach,0,this.m.time,away)
   if(away>.55&&this.ticks===3){g.audio.footstep(false);this.ticks++}
   if(T>(seated?.824:1.158)&&a.doorOpen<.02)this.finish()
  }
 }
}

/* ---------- per-vehicle update ---------- */
function axVehicleUpdate(m, v, dt, time, near) {
 const a = v.ax;
 if (!a) return;
 const D = m.driver, busyHere = D.busy && D.v === v;
 if (a.doorOpen !== a.doorTarget) a.doorOpen += Math.sign(a.doorTarget - a.doorOpen) * Math.min(Math.abs(a.doorTarget - a.doorOpen), dt * 1.9);
 const e = a.doorOpen * a.doorOpen * (3 - 2 * a.doorOpen);
 a.door.rotation.y = -e * 1.382;
 if (!busyHere) {
  const show = v.occupied || v.auto;
  a.drv.group.visible = show;
  if (show) {
   const st=(v.steer||0)/(v.p.maxSteer||.5)
   if(near||!a.kinematics)driverPose(v,1,0,st,time)

  }
 }
 if (!near) return;
 a.wheel.rotation.z = -((v.steer || 0) / (v.p.maxSteer || 0.5)) * 3.2;
 const hand = v.input && v.input.hand, blink = Math.sin(time * 8) > 0 ? 1 : 0.1;
 const lift = m.lift && m.lift.onPlatform(v.pos.x, v.pos.z, v.y);
 const on = [
  hand || v.deployed ? 3 : 0,
  Math.abs(v.speed) > v.p.maxSpeed * 0.8 ? 3 * blink : 0,
  v.deployed ? (v.jackT < 1 ? 3 * blink : 1) : 0,
  a.doorOpen > 0.04 ? 3 * blink : 0,
  lift ? 3 : 0,
  v.occupied || v.auto ? 2 : 0,
 ];
 a.wl.forEach((l, i) => (l.m.emissiveIntensity = on[i]));
 if (a.dome) a.dome.material.emissiveIntensity = a.doorOpen > 0.04 || busyHere ? 3 : 0.3;
 for (const s of a.scr) s.update(dt, time);
}
function axAttachVehicle(m, v) {
 if (v.ax || v.axTried) return;
 v.axTried = true;
 try {
  v.ax = axBuildCab(v);
 } catch (err) {
  console.error("AX cab", (err && err.stack) || err);
  v.ax = null;
 }
}

/* ================= v5 sound: doors, chain/track rattle, air brakes, beeper, servo, equipment ================= */
class AXSound {
 constructor(a) {
  this.a = a;
  const c = (this.c = a.ctx);
  this.out = c.createGain();
  this.out.gain.value = 0.85;
  this.out.connect(a.master);
  this.loops = {};
  this.lastLoop = {};
  const mkLoop = (name, build) => {
   const g = c.createGain();
   g.gain.value = 0;
   g.connect(this.out);
   const o = build(g);
   this.loops[name] = Object.assign({ g }, o);
  };
  // track / chain rattle: noise through a band-pass with a fast tremolo
  mkLoop("rattle", (g) => {
   const n = a.noise(), bp = c.createBiquadFilter();
   bp.type = "bandpass"; bp.frequency.value = 1400; bp.Q.value = 1.2;
   const hp = c.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 500;
   const trem = c.createGain(); trem.gain.value = 0.5;
   const lfo = c.createOscillator(); lfo.type = "square"; lfo.frequency.value = 11;
   const lg = c.createGain(); lg.gain.value = 0.5;
   lfo.connect(lg); lg.connect(trem.gain);
   n.connect(hp); hp.connect(bp); bp.connect(trem); trem.connect(g);
   n.start(); lfo.start();
   return { lfo, bp };
  });
  // low suspension rumble
  mkLoop("rumble", (g) => {
   const n = a.noise(), lp = c.createBiquadFilter();
   lp.type = "lowpass"; lp.frequency.value = 180;
   n.connect(lp); lp.connect(g); n.start();
   return { lp };
  });
  // servo / electric motor whine (launcher preparation)
  mkLoop("servo", (g) => {
   const o = c.createOscillator(); o.type = "sawtooth"; o.frequency.value = 220;
   const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900;
   const o2 = c.createOscillator(); o2.type = "square"; o2.frequency.value = 110;
   const g2 = c.createGain(); g2.gain.value = 0.4;
   o.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g);
   o.start(); o2.start();
   return { o, o2 };
  });
  // lift motor
  mkLoop("lift", (g) => {
   const o = c.createOscillator(); o.type = "sawtooth"; o.frequency.value = 48;
   const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 260;
   const n = a.noise(), nb = c.createBiquadFilter(); nb.type = "bandpass"; nb.frequency.value = 700; nb.Q.value = 0.7;
   const ng = c.createGain(); ng.gain.value = 0.3;
   o.connect(lp); lp.connect(g); n.connect(nb); nb.connect(ng); ng.connect(g);
   o.start(); n.start();
   return { o };
  });
  // base equipment: pump / ventilation hum with slow pulses
  mkLoop("equip", (g) => {
   const o = c.createOscillator(); o.type = "triangle"; o.frequency.value = 58;
   const o2 = c.createOscillator(); o2.type = "sine"; o2.frequency.value = 116.5;
   const g2 = c.createGain(); g2.gain.value = 0.5;
   const n = a.noise(), lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 420;
   const ng = c.createGain(); ng.gain.value = 0.35;
   const lfo = c.createOscillator(); lfo.frequency.value = 0.37;
   const lg = c.createGain(); lg.gain.value = 0.25;
   const mod = c.createGain(); mod.gain.value = 0.75;
   lfo.connect(lg); lg.connect(mod.gain);
   o.connect(mod); o2.connect(g2); g2.connect(mod); n.connect(lp); lp.connect(ng); ng.connect(mod); mod.connect(g);
   o.start(); o2.start(); n.start(); lfo.start();
   return {};
  });
  // reverse beeper
  this.beepG = c.createGain();
  this.beepG.gain.value = 0;
  this.beepG.connect(this.out);
  const bo = c.createOscillator(); bo.type = "square"; bo.frequency.value = 1050;
  const bf = c.createBiquadFilter(); bf.type = "bandpass"; bf.frequency.value = 1050; bf.Q.value = 3;
  bo.connect(bf); bf.connect(this.beepG); bo.start();
  this.beepOn = false; this.beepT = 0;
  this.clangT = 6;
 }
 set(name, level, pitch) {
  const L = this.loops[name];
  if (!L) return;
  const t = this.c.currentTime;
  L.g.gain.setTargetAtTime(Math.max(0, level), t, 0.12);
  if (pitch !== void 0) {
   if (name === "servo") { L.o.frequency.setTargetAtTime(160 + pitch * 380, t, 0.08); L.o2.frequency.setTargetAtTime(80 + pitch * 190, t, 0.08); }
   else if (name === "lift") L.o.frequency.setTargetAtTime(40 + pitch * 30, t, 0.2);
   else if (name === "rattle") { L.bp.frequency.setTargetAtTime(900 + pitch * 1500, t, 0.1); L.lfo.frequency.setTargetAtTime(5 + pitch * 16, t, 0.1); }
   else if (name === "rumble") L.lp.frequency.setTargetAtTime(120 + pitch * 180, t, 0.1);
  }
 }
 /* one-shot helpers */
 tone(f0, f1, dur, type, vol, delay = 0) {
  const c = this.c, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.02, dur * 0.2)); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g); g.connect(this.out); o.start(t); o.stop(t + dur + 0.05);
 }
 puff(f, q, dur, vol, delay = 0, type = "bandpass", f1) {
  const c = this.c, t = c.currentTime + delay, n = this.a.noise(false), b = c.createBiquadFilter(), g = c.createGain();
  b.type = type; b.frequency.setValueAtTime(f, t); if (f1) b.frequency.exponentialRampToValueAtTime(f1, t + dur); b.Q.value = q;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.03, dur * 0.25)); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  n.connect(b); b.connect(g); g.connect(this.out); n.start(t, Math.random() * 2); n.stop(t + dur + 0.05);
 }
 play(kind, arg) {
  switch (kind) {
   case "slide": // sliding door: motor start, rail rumble, latch
    this.tone(90, 140, 0.5, "sawtooth", 0.07);
    this.puff(600, 0.6, 1.4, 0.18, 0.05, "lowpass", 300);
    this.puff(2600, 4, 0.15, 0.06, 0.02);
    if (arg) this.puff(1800, 2, 0.5, 0.1, 0.5);
    break;
   case "clunk":
    this.tone(120, 45, 0.28, "sine", 0.5);
    this.puff(900, 1, 0.12, 0.35);
    this.puff(3200, 6, 0.06, 0.12, 0.02);
    break;
   case "tread":
    this.puff(395,.8,.113,.25)
    this.tone(arg?413:331,103,.19,"sine",.11,.007)
    this.puff(3410,2,.063,.074,.013)
    break
   case "kindle":
    this.tone(88,34,.73,"sine",.28)
    this.puff(1130,.67,.87,.28,0,"lowpass",227)
    this.puff(3700,.93,.39,.18,.053,"bandpass",780)
    this.puff(384,.71,.65,.113,.437,"lowpass",93)
    break
   case "release":
    this.puff(455,.82,1.74,.47,0,"lowpass",178)
    this.tone(102,29,.94,"sine",.34)
    this.puff(2100,2,.16,.1,.046)
    this.puff(300,.76,.66,.081,.748,"lowpass",99)
    break
   case "seat":
    this.puff(380,.8,.238,.14,0,"lowpass",184)
    this.puff(2170,.4,.225,.055,.037)
    break
   case "doorOpen":
    this.puff(1100, 2, 0.12, 0.28);
    this.tone(220, 120, 0.22, "square", 0.05, 0.03);
    this.puff(700, 1.5, 0.4, 0.09, 0.1, "bandpass", 420);
    break;
   case "doorClose":
    this.puff(700, 1.2, 0.09, 0.4, 0.15);
    this.tone(160, 55, 0.2, "sine", 0.45, 0.15);
    this.puff(2800, 5, 0.05, 0.12, 0.17);
    break;
   case "starter": // starter motor, cough, idle settles
    this.tone(70, 130, 0.9, "sawtooth", 0.1);
    this.puff(240, 1, 0.9, 0.22, 0, "lowpass", 400);
    for (let i = 0; i < 4; i++) this.tone(55 + i * 5, 40, 0.14, "square", 0.18, 0.5 + i * 0.14);
    this.tone(40, 60, 0.7, "sawtooth", 0.16, 1.1);
    break;
   case "engineOff":
    this.tone(60, 22, 0.8, "sawtooth", 0.2);
    this.puff(200, 1, 0.5, 0.15, 0, "lowpass", 90);
    break;
   case "airbrake":
    this.puff(5200, 0.8, 0.55, 0.3, 0, "highpass");
    this.puff(3800, 1.5, 0.35, 0.12, 0.05);
    break;
   case "airrelease":
    this.puff(4800, 0.8, 0.9, 0.3, 0, "highpass");
    this.tone(90, 60, 0.3, "sine", 0.25, 0.8);
    break;
   case "hiss":
    this.puff(4200, 0.9, 0.4 + (arg || 0) * 0.4, 0.22, 0, "highpass");
    break;
   case "clang": {
    const f = 300 + (arg || Math.random()) * 500;
    this.tone(f, f * 0.96, 1.6, "triangle", 0.12);
    this.tone(f * 2.76, f * 2.7, 1.0, "sine", 0.07);
    this.puff(2500, 3, 0.05, 0.14);
    break;
   }
   case "chain": // short run of clinks
    for (let i = 0; i < 5; i++) this.puff(2200 + i * 160, 5, 0.04, 0.12, i * 0.07);
    break;
   case "liftStart":
    this.puff(4600, 0.9, 0.9, 0.22, 0, "highpass");
    this.tone(70, 55, 0.5, "sawtooth", 0.12);
    this.tone(150, 90, 0.2, "sine", 0.3, 0.1);
    break;
   case "liftStop":
    this.puff(4400, 0.9, 0.8, 0.22, 0, "highpass");
    this.tone(100, 40, 0.5, "sine", 0.5);
    this.puff(800, 1, 0.2, 0.3);
    this.liftLevel = 0;
    break;
   case "liftLoop":
    this.liftLevel = arg === void 0 ? 0.5 : arg;
    this.lastLoop.lift = this.a.ctx.currentTime;
    this.set("lift", 0.22 + 0.2 * this.liftLevel, this.liftLevel);
    break;
   case "jackThud":
    this.tone(95, 35, 0.35, "sine", 0.55);
    this.puff(600, 1, 0.15, 0.3);
    break;
   case "latch":
    this.puff(3000, 6, 0.05, 0.2);
    this.tone(210, 120, 0.1, "square", 0.08, 0.02);
    break;
   case "blast": { // big explosion layered on top of the base explosion
    const k = arg === void 0 ? 1 : arg;
    this.tone(70, 18, 2.8, "sine", 0.9 * k);
    this.puff(300, 0.6, 3.2, 0.8 * k, 0, "lowpass", 60);
    this.puff(1200, 0.5, 1.4, 0.4 * k, 0.05, "bandpass", 300);
    this.puff(60, 0.5, 4, 0.5 * k, 0.4, "lowpass");
    break;
   }
   case "debris":
    this.puff(2000 + Math.random() * 2000, 4, 0.08, 0.14, Math.random() * 0.4);
    break;
  }
 }
 /* per-frame: called from the manager */
 update(dt, ctxState) {
  const t = this.c.currentTime;
  // lift loop auto fade
  if (this.lastLoop.lift !== void 0 && t - this.lastLoop.lift > 0.25) { this.set("lift", 0); this.lastLoop.lift = void 0; }
  // reverse beeper pulse
  if (ctxState.reverse) {
   this.beepT += dt;
   if (this.beepT > 0.45) { this.beepT = 0; this.beepOn = !this.beepOn; this.beepG.gain.setTargetAtTime(this.beepOn ? 0.05 : 0, t, 0.004); }
  } else if (this.beepOn || this.beepT) { this.beepOn = false; this.beepT = 0; this.beepG.gain.setTargetAtTime(0, t, 0.01); }
  // equipment ambience inside the underground base
  this.set("equip", ctxState.equip * 0.14, 0);
  if (ctxState.equip > 0.3) {
   this.clangT -= dt;
   if (this.clangT <= 0) { this.clangT = 5 + Math.random() * 9; this.play(Math.random() < 0.5 ? "clang" : "hiss", Math.random()); }
  }
 }
}
function axSoundCreate(a) {
 try { return new AXSound(a); } catch (err) { console.error("AX sound", (err && err.stack) || err); return null; }
}

/* ---------- driven from the manager each frame ---------- */
function axAudioUpdate(mgr, dt) {
 const g = mgr.game, a = g.audio;
 if (!a || !a.ok || !a.ax) return;
 const s = a.ax, v = g.driving;
 let reverse = false, rattle = 0, rumble = 0, rp = 0;
 const act = (u) => u && (u === v || u.auto);
 let hs = mgr._hs || (mgr._hs = new Map());
 for (const u of g.vehicles || []) {
  const prev = hs.get(u) || { hand: false, dep: false, jack: 0 };
  const hand = !!(u.input && u.input.hand && (u.occupied || u.auto));
  if (hand !== prev.hand && Math.abs(u.speed) < 3 && (u === v || u.auto)) s.play(hand ? "airbrake" : "airrelease");
  if (u.deployed && !prev.dep && u.kind === "tel") s.play("hiss", 0.6);
  if (u.deployed && prev.jack < 1 && u.jackT >= 1) s.play("jackThud");
  hs.set(u, { hand, dep: u.deployed, jack: u.jackT });
 }
 if (v && !mgr.driver.busy) {
  const k = Math.min(1, Math.abs(v.speed) / v.p.maxSpeed);
  reverse = v.speed < -0.3;
  const moving = Math.abs(v.speed) > 0.4;
  rattle = moving ? (v.kind === "tel" ? 0.16 : 0.1) * (0.4 + k) : 0;
  rumble = moving ? (0.18 + k * 0.25) * (v.kind === "tel" ? 1 : 0.6) : 0;
  rp = k;
  if (moving && (mgr._rt = (mgr._rt || 0) - dt) < 0) { mgr._rt = 0.9 + Math.random() * 1.2; if (v.kind === "tel" && k > 0.15) s.play("chain"); }
 }
 s.set("rattle", rattle, rp);
 s.set("rumble", rumble, rp);
 // base equipment is audible underground
 const py = g.player ? g.player.y : 0, eq = py < -20 ? 1 : py < -5 ? 0.4 : 0;
 s.update(dt, { reverse, equip: eq });
}

/* ================= v5 fx: dust, tire tracks, launcher prep effects, rough ground, bigger explosions ================= */
function axPaved(x, z, y) {
 if (y < -5 || fromRoad(x,z)<5.6 || (Math.abs(x)<6 && z<0 && z>=-86)) return true;
 if (Math.abs(x) < 7.5 && z > -4 && z < 700) return true; // main road
 if (z > 640 && Math.abs(x) < 130) return true; // concrete apron
 if (typeof _n !== "undefined") for (const p of _n) if (Math.abs(x - p.x) <= p.w / 2 + 1 && Math.abs(z - p.z) <= p.l / 2 + 1) return true;
 return false;
}

class AXDust {
 constructor(scene, n = 300) {
  this.n = n;
  this.head = 0;
  this.pos = new Float32Array(n * 3);
  this.vel = new Float32Array(n * 3);
  this.life = new Float32Array(n);
  this.max = new Float32Array(n).fill(1);
  this.s0 = new Float32Array(n);
  this.s1 = new Float32Array(n);
  this.a0 = new Float32Array(n);
  this.drag = new Float32Array(n);
  this.grav = new Float32Array(n);
  this.aSize = new Float32Array(n);
  this.aAlpha = new Float32Array(n);
  this.aColor = new Float32Array(n * 3);
  const g = new AXT.BufferGeometry();
  g.setAttribute("position", new AXT.BufferAttribute(this.pos, 3).setUsage(AXT.DynamicDrawUsage));
  g.setAttribute("aSize", new AXT.BufferAttribute(this.aSize, 1).setUsage(AXT.DynamicDrawUsage));
  g.setAttribute("aAlpha", new AXT.BufferAttribute(this.aAlpha, 1).setUsage(AXT.DynamicDrawUsage));
  g.setAttribute("aColor", new AXT.BufferAttribute(this.aColor, 3).setUsage(AXT.DynamicDrawUsage));
  this.mat = new AXT.ShaderMaterial({
   transparent: true,
   depthWrite: false,
   uniforms: { uScale: { value: 600 }, uLight: { value: 1 } },
   vertexShader: "attribute float aSize; attribute float aAlpha; attribute vec3 aColor; uniform float uScale; varying float vA; varying vec3 vC; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(0.5, -mv.z), 0.0, 420.0); vA = aAlpha; vC = aColor; }",
   fragmentShader: "uniform float uLight; varying float vA; varying vec3 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); float a = smoothstep(0.5, 0.05, r) * vA; if (a < 0.004) discard; gl_FragColor = vec4(vC * uLight, a); }",
  });
  this.mesh = new AXT.Points(g, this.mat);
  this.mesh.frustumCulled = false;
  this.mesh.renderOrder = 12;
  scene.add(this.mesh);
  this.g = g;
  for (let i = 0; i < n; i++) this.pos[i * 3 + 1] = -9999;
 }
 spawn(x, y, z, vx, vy, vz, life, s0, s1, a0, col, drag = 1.2, grav = 0) {
  const i = this.head;
  this.head = (this.head + 1) % this.n;
  const p = i * 3;
  this.pos[p] = x; this.pos[p + 1] = y; this.pos[p + 2] = z;
  this.vel[p] = vx; this.vel[p + 1] = vy; this.vel[p + 2] = vz;
  this.life[i] = life; this.max[i] = life; this.s0[i] = s0; this.s1[i] = s1; this.a0[i] = a0;
  this.drag[i] = drag; this.grav[i] = grav;
  this.aColor[p] = col[0]; this.aColor[p + 1] = col[1]; this.aColor[p + 2] = col[2];
  this.aSize[i] = s0; this.aAlpha[i] = a0;
 }
 update(dt, cam, light, h) {
  this.mat.uniforms.uScale.value = h / (2 * Math.tan((cam.fov * Math.PI) / 360));
  this.mat.uniforms.uLight.value = light;
  for (let i = 0; i < this.n; i++) {
   if (this.life[i] <= 0) { if (this.aAlpha[i] !== 0) { this.aAlpha[i] = 0; this.pos[i * 3 + 1] = -9999; } continue; }
   const p = i * 3, k = 1 - this.life[i] / this.max[i];
   this.life[i] -= dt;
   const dr = Math.exp(-this.drag[i] * dt);
   this.vel[p] *= dr; this.vel[p + 2] *= dr; this.vel[p + 1] = this.vel[p + 1] * dr - this.grav[i] * dt;
   this.pos[p] += this.vel[p] * dt; this.pos[p + 1] += this.vel[p + 1] * dt; this.pos[p + 2] += this.vel[p + 2] * dt;
   this.aSize[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * Math.sqrt(k);
   this.aAlpha[i] = this.a0[i] * (1 - k) * Math.min(1, k * 8 + 0.2);
  }
  this.g.attributes.position.needsUpdate = true;
  this.g.attributes.aSize.needsUpdate = true;
  this.g.attributes.aAlpha.needsUpdate = true;
  this.g.attributes.aColor.needsUpdate = true;
 }
}

class AXTracks {
 constructor(scene, nQuads = 2400) {
  this.n = nQuads;
  this.head = 0;
  this.filled = 0;
  this.pos = new Float32Array(nQuads * 4 * 3);
  this.aT = new Float32Array(nQuads * 4).fill(-1e5);
  const idx = new Uint32Array(nQuads * 6);
  for (let q = 0; q < nQuads; q++) { const b = q * 4, o = q * 6; idx.set([b, b + 1, b + 2, b + 2, b + 1, b + 3], o); }
  const g = new AXT.BufferGeometry();
  g.setAttribute("position", new AXT.BufferAttribute(this.pos, 3).setUsage(AXT.DynamicDrawUsage));
  g.setAttribute("aT", new AXT.BufferAttribute(this.aT, 1).setUsage(AXT.DynamicDrawUsage));
  g.setIndex(new AXT.BufferAttribute(idx, 1));
  this.mat = new AXT.ShaderMaterial({
   transparent: true, depthWrite: false, side: AXT.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
   uniforms: { uTime: { value: 0 }, uLight: { value: 1 } },
   vertexShader: "attribute float aT; uniform float uTime; varying float vA; void main(){ vA = clamp(1.0 - (uTime - aT) / 260.0, 0.0, 1.0) * 0.62; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
   fragmentShader: "uniform float uLight; varying float vA; void main(){ if (vA < 0.01) discard; gl_FragColor = vec4(vec3(0.16, 0.12, 0.08) * uLight, vA); }",
  });
  this.mesh = new AXT.Mesh(g, this.mat);
  this.mesh.frustumCulled = false;
  this.mesh.renderOrder = 3;
  scene.add(this.mesh);
  this.g = g;
  this.dirty = false;
 }
 add(x0, y0, z0, x1, y1, z1, hw, time) {
  let dx = x1 - x0, dz = z1 - z0;
  const l = Math.hypot(dx, dz);
  if (l < 1e-4) return;
  const nx = (-dz / l) * hw, nz = (dx / l) * hw;
  if (!this.prevEdge) return;
  const q = this.head;
  this.head = (this.head + 1) % this.n;
  const b = q * 12;
  const P = this.pos;
  const e = this.prevEdge;
  P[b] = e[0]; P[b + 1] = e[1]; P[b + 2] = e[2];
  P[b + 3] = e[3]; P[b + 4] = e[4]; P[b + 5] = e[5];
  P[b + 6] = x1 + nx; P[b + 7] = y1; P[b + 8] = z1 + nz;
  P[b + 9] = x1 - nx; P[b + 10] = y1; P[b + 11] = z1 - nz;
  for (let k = 0; k < 4; k++) this.aT[q * 4 + k] = time;
  this.dirty = true;
 }
 update(time, light) {
  this.mat.uniforms.uTime.value = time;
  this.mat.uniforms.uLight.value = light;
  if (this.dirty) { this.g.attributes.position.needsUpdate = true; this.g.attributes.aT.needsUpdate = true; this.dirty = false; }
 }
}

class AXFx {
 constructor(mgr) {
  this.m = mgr;
  const g = (this.g = mgr.game);
  this.dust = new AXDust(g.scene, 320);
  this.tracks = new AXTracks(g.scene, 2200);
  this.t = 0;
  this.timers = [];
  this.blasts = [];
  this.chunks = [];
  this.trk = new Map();
  this.beacons = [];
  this.prep = new Map();
  this.sandCol = [0.78, 0.66, 0.48];
  this.vTmp = new AXT.Vector3();
  // shared blast meshes
  this.ballGeo = new AXT.SphereGeometry(1, 20, 14);
  this.chunkGeo = new AXT.BoxGeometry(0.34, 0.24, 0.28);
  this.chunkMat = new AXT.MeshStandardMaterial({ color: 0x2a2724, roughness: 0.9, metalness: 0.3 });
  this.chunkIM = new AXT.InstancedMesh(this.chunkGeo, this.chunkMat, 140);
  this.chunkIM.frustumCulled = false;
  this.chunkIM.castShadow = false;
  this.chunkIM.count = 0;
  g.scene.add(this.chunkIM);
  this.dummy = new AXT.Object3D();
  this.rate = new Map();
 }
 later(t, fn) { this.timers.push({ t, fn }); }
 surfaceSand(x, z, y) { return !axPaved(x, z, y); }
 puffAt(x, y, z, n, k = 1, up = 1.5, spread = 2.2, col) {
  for (let i = 0; i < n; i++) {
   const a = Math.random() * 6.283, s = (0.4 + Math.random()) * spread * k;
   this.dust.spawn(x + Math.cos(a) * 0.3, y + 0.1, z + Math.sin(a) * 0.3, Math.cos(a) * s, up * (0.3 + Math.random()), Math.sin(a) * s, 1.4 + Math.random() * 1.6, 0.8 * k, 3.4 * k + Math.random() * 1.2, 0.34, col || this.sandCol, 1.6, -0.15);
  }
 }
 /* ---- vehicles: dust and tracks ---- */
 vehicleFx(v, dt) {
  const sp = Math.abs(v.speed);
  const key = v;
  let T = this.trk.get(key);
  if (!T) { T = { L: null, R: null, acc: 0, dist: 0 }; this.trk.set(key, T); }
  const moving = sp > 0.8 && !v.deployed;
  const c = Math.cos(v.heading), s = Math.sin(v.heading);
  const wz = v.p.ax[0], hx = v.p.track / 2;
  const wp = (lx, lz) => ({ x: v.pos.x + lx * c + lz * s, z: v.pos.z - lx * s + lz * c });
  if (!moving || v.y < -5) { T.L = T.R = null; T.hasPrev = false; return; }
  const sand = this.surfaceSand(v.pos.x, v.pos.z, v.y);
  if (!sand) { T.hasPrev = false; return; }
  const hw = v.kind === "tel" ? 0.26 : 0.15;
  // tire tracks
  for (const [side, nm] of [[1, "L"], [-1, "R"]]) {
   const q = wp(side * hx, wz), y = ji(q.x, q.z, v.y + 1.5) + 0.06;
   const last = T[nm];
   if (!last) { T[nm] = { x: q.x, y, z: q.z }; continue; }
   const dx = q.x - last.x, dz = q.z - last.z, d = Math.hypot(dx, dz);
   if (d > 0.55) {
    const nx = (-dz / d) * hw, nz = (dx / d) * hw;
    const tr = this.tracks;
    const prevKey = nm + "e";
    if (!T[prevKey]) T[prevKey] = [last.x + nx, last.y, last.z + nz, last.x - nx, last.y, last.z - nz];
    tr.prevEdge = T[prevKey];
    tr.add(last.x, last.y, last.z, q.x, y, q.z, hw, this.t);
    T[prevKey] = [q.x + nx, y, q.z + nz, q.x - nx, y, q.z - nz];
    T[nm] = { x: q.x, y, z: q.z };
   }
  }
  // dust plume from rear wheels
  T.acc += dt * Math.min(1, sp / 8) * (v.kind === "tel" ? 16 : 22);
  const wc = v.kind === "tel" ? [this.sandCol[0], this.sandCol[1], this.sandCol[2]] : this.sandCol;
  while (T.acc >= 1) {
   T.acc -= 1;
   const side = Math.random() < 0.5 ? 1 : -1, q = wp(side * hx, wz - 0.4), y = ji(q.x, q.z, v.y + 1.5);
   const k = 0.7 + Math.min(1.2, sp / 14);
   const bx = -Math.sin(v.heading) * sp * 0.2, bz = -Math.cos(v.heading) * sp * 0.2;
   this.dust.spawn(q.x, y + 0.2, q.z, bx + (Math.random() - 0.5) * 2, 0.8 + Math.random() * 1.4, bz + (Math.random() - 0.5) * 2, 1.6 + Math.random() * 1.8, 0.7 * k, (2.4 + Math.random() * 2.2) * k, 0.3, wc, 1.5, -0.12);
  }
 }
 /* ---- launcher preparation ---- */
 prepFx(v, dt, time) {
  if (v.kind !== "tel") return;
  let P = this.prep.get(v);
  if (!P) { P = { el: v.elevation, tl: v.tilt, hiss: 0, d: false, beacon: null, ang: 0, servo: 0 }; this.prep.set(v, P); this.attachBeacon(v, P); }
  const dEl = Math.abs(v.elevation - P.el) / Math.max(dt, 1e-3), dTl = Math.abs(v.tilt - P.tl) / Math.max(dt, 1e-3);
  P.el = v.elevation; P.tl = v.tilt;
  const mv = Math.min(1, (dEl + dTl) / 40);
  const jacksMoving = v.deployed && v.jackT < 1;
  P.servo += ((mv > 0.02 ? 1 : 0) - P.servo) * Math.min(1, dt * 6);
  // foot dust while jacks hit the ground
  if (jacksMoving && v.jackT > 0.5 && v.y > -5) {
   P.hiss -= dt;
   if (P.hiss <= 0) {
    P.hiss = 0.09;
    for (const j of v.parts.jacks) {
     j.foot.getWorldPosition(this.vTmp);
     this.dust.spawn(this.vTmp.x, this.vTmp.y + 0.1, this.vTmp.z, (Math.random() - 0.5) * 3, 0.5 + Math.random(), (Math.random() - 0.5) * 3, 1.2 + Math.random(), 0.5, 2.4, 0.3, this.sandCol, 1.8, -0.1);
    }
   }
  }
  if (v.deployed && !P.d) { P.d = true; this.m.sound("hiss", v.group.position, 0.7); this.m.sound("latch", v.group.position); }
  if (!v.deployed && P.d) { P.d = false; this.m.sound("hiss", v.group.position, 0.4); }
  // hydraulic steam from the rams while the cradle moves
  if (mv > 0.15 && Math.random() < dt * 12) {
   const r = v.parts.rams[Math.random() < 0.5 ? 0 : 1];
   r.cyl.getWorldPosition(this.vTmp);
   this.dust.spawn(this.vTmp.x, this.vTmp.y, this.vTmp.z, (Math.random() - 0.5) * 0.8, 1 + Math.random(), (Math.random() - 0.5) * 0.8, 0.9 + Math.random() * 0.6, 0.25, 1.1, 0.22, [0.92, 0.94, 0.96], 1.4, -0.4);
  }
  // beacon
  const on = v.deployed || jacksMoving || P.servo > 0.1;
  const B = P.beacon;
  if (B) {
   B.grp.visible = on || B.k > 0.02;
   B.k += ((on ? 1 : 0) - B.k) * Math.min(1, dt * 5);
   P.ang += dt * 7;
   B.beam.rotation.y = P.ang;
   B.mat.emissiveIntensity = 0.3 + 3 * B.k * (0.5 + 0.5 * Math.sin(P.ang * 2));
   B.beamMat.opacity = 0.5 * B.k;
  }
  // servo whine
  const a = this.g.audio;
  if (a && a.ok && a.ax) {
   const dx = this.g.camera.position.x - v.pos.x, dz = this.g.camera.position.z - v.pos.z, near = dx * dx + dz * dz < 2500;
   a.ax.set("servo", near ? 0.06 * P.servo : 0, Math.min(1, mv + 0.2));
  }
 }
 attachBeacon(v, P) {
  if (!v.ax) return;
  const grp = new kt();
  grp.position.set(-1.0, 3.72, 5.2);
  const mat = new AXT.MeshStandardMaterial({ color: 0x331a00, emissive: new AXT.Color(1, 0.55, 0.05), emissiveIntensity: 0.3 });
  axMesh(new AXT.CylinderGeometry(0.1, 0.13, 0.16, 12), mat, grp, 0, 0.08, 0, false);
  axMesh(new AXT.CylinderGeometry(0.14, 0.14, 0.04, 12), w.black, grp, 0, 0.0, 0, false);
  const beamMat = new AXT.MeshBasicMaterial({ color: 0xffa020, transparent: true, opacity: 0, blending: AXT.AdditiveBlending, depthWrite: false, side: AXT.DoubleSide, toneMapped: false });
  const beam = new kt();
  const cone = new AXT.Mesh(new AXT.ConeGeometry(0.9, 3.5, 12, 1, true).rotateZ(Math.PI / 2).translate(1.75, 0, 0), beamMat);
  cone.scale.set(1, 0.5, 0.5);
  beam.add(cone);
  const cone2 = cone.clone(); cone2.rotation.y = Math.PI; beam.add(cone2);
  beam.position.y = 0.12;
  grp.add(beam);
  grp.visible = false;
  v.ax.cab.add(grp);
  P.beacon = { grp, beam, mat, beamMat, k: 0 };
}
 /* ---- terrain roughness: body motion + camera shake ---- */
 roughness(v, dt, time) {
  const sp = Math.abs(v.speed), k = Math.min(1, sp / v.p.maxSpeed);
  v.axDist = (v.axDist || 0) + sp * dt;
  if (sp < 0.3 || v.y < -5) { v.axBob = (v.axBob || 0) * 0.85; v.axPitch = (v.axPitch || 0) * 0.85; v.axRoll = (v.axRoll || 0) * 0.85; return 0; }
  const sand = this.surfaceSand(v.pos.x, v.pos.z, v.y);
  const d = v.axDist, big = v.kind === "tel" ? 1 : 1.6;
  const r = (sand ? 1 : 0.12) * k * (0.6 + 0.4 * Math.sin(d * 0.21));
  v.axBob = (Math.sin(d * 3.1) + 0.7 * Math.sin(d * 5.7 + 1.3) + 0.4 * Math.sin(d * 9.3)) * 0.022 * r * big;
  v.axPitch = Math.sin(d * 2.3 + 0.4) * 0.007 * r * big;
  v.axRoll = Math.sin(d * 2.9 + 2.0) * 0.009 * r * big;
  return r;
 }
 /* ---- explosion enhancement ---- */
 explosion(x, y, z, o) {
  const rad = o.radius || 50;
  if (rad < 12) return;
  const g = this.g, k = Math.max(0.3, Math.min(2.2, rad / 50));
  const cam = g.camera.position, dist = Math.hypot(cam.x - x, cam.z - z);
  const gy = o.groundY !== void 0 ? o.groundY : y;
  const fire = o.fire || [1, 0.62, 0.22];
  // fireball: two additive shells that swell and cool
  const mk = (col, R, dur, hold) => {
   const m = new AXT.Mesh(this.ballGeo, new AXT.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9, blending: AXT.AdditiveBlending, depthWrite: false, toneMapped: false }));
   m.position.set(x, gy + R * 0.35, z);
   m.scale.setScalar(0.5);
   m.frustumCulled = false;
   m.renderOrder = 14;
   g.scene.add(m);
   this.blasts.push({ m, t: 0, dur, R, hold, col: new AXT.Color(col) });
  };
  mk(new AXT.Color(fire[0], fire[1] * 0.85, fire[2] * 0.5), 20 * k, 1.9, 0.25);
  mk(new AXT.Color(1, 0.96, 0.8), 11 * k, 0.55, 0.0);
  // ground dust ring and rising column
  const n1 = Math.round(70 * Math.min(1.4, k + 0.3));
  for (let i = 0; i < n1; i++) {
   const a = (i / n1) * 6.283 + Math.random() * 0.1, sp = (14 + Math.random() * 30) * k;
   this.dust.spawn(x + Math.cos(a) * 2, gy + 0.6, z + Math.sin(a) * 2, Math.cos(a) * sp, 0.5 + Math.random() * 2, Math.sin(a) * sp, 3 + Math.random() * 3.5, 4 * k, (14 + Math.random() * 12) * k, 0.4, [0.62, 0.52, 0.4], 0.9, -0.05);
  }
  for (let i = 0; i < 36; i++) {
   const a = Math.random() * 6.283, sp = Math.random() * 5 * k;
   this.dust.spawn(x + Math.cos(a) * 3, gy + 1 + Math.random() * 3, z + Math.sin(a) * 3, Math.cos(a) * sp, (8 + Math.random() * 22) * k, Math.sin(a) * sp, 4 + Math.random() * 3, 3 * k, (12 + Math.random() * 10) * k, 0.38, [0.3, 0.27, 0.24], 0.5, -0.1);
  }
  // debris with ballistic arcs
  const nc = Math.round(34 * k);
  for (let i = 0; i < nc && this.chunks.length < 140; i++) {
   const a = Math.random() * 6.283, e = 0.6 + Math.random() * 0.9, sp = (12 + Math.random() * 34) * Math.min(1.5, k);
   this.chunks.push({ x, y: gy + 1.5, z, vx: Math.cos(a) * Math.cos(e) * sp, vy: Math.sin(e) * sp, vz: Math.sin(a) * Math.cos(e) * sp, rx: Math.random() * 6, ry: Math.random() * 6, sx: (Math.random() - 0.5) * 9, sy: (Math.random() - 0.5) * 9, life: 5 + Math.random() * 3, sc: 0.6 + Math.random() * 1.6, bounce: 0 });
  }
  // secondary blasts
  const ns = 2 + Math.round(k * 3);
  for (let i = 0; i < ns; i++) {
   const a = Math.random() * 6.283, r = Math.random() * rad * 0.45, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
   this.later(0.35 + Math.random() * 2.1, () => {
    const py = ji(px, pz, gy + 20);
    g.fx.explode(px, py, pz, { radius: rad * (0.12 + Math.random() * 0.12), fire, groundY: py, noDecal: true, ax: true });
    this.m.sound("blast", null, 0.25 / (1 + dist / 300));
    this.dust.spawn(px, py + 1, pz, 0, 6, 0, 2.5, 3, 10, 0.3, [0.25, 0.22, 0.2], 0.6, -0.1);
   });
  }
  // shock: camera, CCTV and delayed thunder
  const sk = Math.min(1.3, (k * 1.15) / (1 + dist / 220));
  if (sk > 0.02 && g.cam) g.cam.addShake(sk);
  if (this.m.cctv) this.m.cctv.shock(x, z, k);
  this.later(Math.min(2.5, dist / 700), () => this.m.sound("blast", null, Math.min(1.3, k / (1 + dist / 450))));
  this.flashes = (this.flashes || 0) + 1;
 }
 update(dt, time) {
  this.t = time;
  const g = this.g, inside = g.inside || 0, light = 1 - 0.55 * inside;
  for (let i = this.timers.length - 1; i >= 0; i--) { const T = this.timers[i]; T.t -= dt; if (T.t <= 0) { this.timers.splice(i, 1); try { T.fn(); } catch (e) { console.error("AX fx timer", e); } } }
  for (const v of g.vehicles || []) {
   if (!v.ax) continue;
   this.vehicleFx(v, dt);
   this.prepFx(v, dt, time);
   const r = this.roughness(v, dt, time);
   if (v === g.driving && r > 0.01 && g.cam && !g.cin && !g.cam.manual) g.cam.shake = Math.max(g.cam.shake, 0.09 * r * (v.kind === "tel" ? 1 : 1.3));
  }
  // fireballs
  for (let i = this.blasts.length - 1; i >= 0; i--) {
   const b = this.blasts[i];
   b.t += dt;
   const u = b.t / b.dur;
   if (u >= 1) { g.scene.remove(b.m); b.m.material.dispose(); this.blasts.splice(i, 1); continue; }
   const grow = 1 - Math.pow(1 - Math.min(1, u * 2.4), 2.4);
   b.m.scale.setScalar(Math.max(0.5, b.R * (0.15 + 0.85 * grow) * (1 + 0.15 * u)));
   b.m.position.y += dt * (3 + b.R * 0.35 * (1 - u));
   const heat = Math.max(0, 1 - u * 1.2);
   b.m.material.color.setRGB(b.col.r * (0.35 + 0.65 * heat), b.col.g * (0.12 + 0.88 * heat * heat), b.col.b * (0.05 + 0.95 * heat * heat * heat));
   b.m.material.opacity = Math.max(0, 0.9 * (u < 0.15 ? 1 : 1 - (u - 0.15) / 0.85));
  }
  // debris
  const D = this.dummy;
  let n = 0;
  for (let i = this.chunks.length - 1; i >= 0; i--) {
   const c = this.chunks[i];
   c.life -= dt;
   if (c.life <= 0) { this.chunks.splice(i, 1); continue; }
   if (!c.rest) {
    c.vy -= 24 * dt;
    c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt;
    c.rx += c.sx * dt; c.ry += c.sy * dt;
    const gy = ji(c.x, c.z, c.y + 8);
    if (c.y < gy + 0.15) {
     c.y = gy + 0.15;
     if (c.bounce < 2 && c.vy < -3) { c.vy *= -0.32; c.vx *= 0.55; c.vz *= 0.55; c.bounce++; this.dust.spawn(c.x, gy + 0.2, c.z, 0, 0.8, 0, 1.2, 0.6, 2.2, 0.25, this.sandCol, 1.4, 0); }
     else { c.rest = true; c.sx = c.sy = 0; }
    } else if (Math.random() < dt * 5) this.dust.spawn(c.x, c.y, c.z, 0, 0.3, 0, 1.1, 0.5, 1.8, 0.2, [0.35, 0.32, 0.3], 1.5, 0);
   }
  }
  for (const c of this.chunks) {
   if (n >= 140) break;
   D.position.set(c.x, c.y, c.z); D.rotation.set(c.rx, c.ry, 0); D.scale.setScalar(c.sc * Math.min(1, c.life));
   D.updateMatrix();
   this.chunkIM.setMatrixAt(n++, D.matrix);
  }
  this.chunkIM.count = n;
  this.chunkIM.instanceMatrix.needsUpdate = true;
  this.dust.update(dt, g.camera, light, g.renderer ? g.renderer.domElement.height : 720);
  this.tracks.update(time, light);
 }
}

/* ================= v5 extras wiring: driver, vehicle cabs, fx, cctv, input ================= */
function axExtras(mgr, tryBuild) {
 mgr.cockpit = false;
 mgr.driver = new AXDriver(mgr);
 const mk = (n, f) => { try { return f(); } catch (e) { console.error("AX " + n, (e && e.stack) || e); return null; } };
 mgr.fx = mk("fx", () => new AXFx(mgr));
 mgr.cctv = mk("cctv", () => new AXCctv(mgr));
 const g = mgr.game;
 mgr.cycleFlight = (d) => axCycleFlight(mgr, d);
 mgr.extraUpdate = (dt) => {
  mgr.driver.update(dt);
  const cp = g.camera.position;
  for (const v of g.vehicles || []) {
   if (!v.ax && !v.axTried) axAttachVehicle(mgr, v);
   if (!v.ax) continue;
   const dx = cp.x - v.pos.x, dz = cp.z - v.pos.z;
   axVehicleUpdate(mgr, v, dt, mgr.time, dx * dx + dz * dz < 2500 || v === g.driving);
  }
  if (mgr.fx) mgr.fx.update(dt, mgr.time);
  axAudioUpdate(mgr, dt);
  const i = g.input;
  if (i && !g.uiMode) {
   const sh = i.down("ShiftLeft") || i.down("ShiftRight");
   if (i.pressed("KeyK") && mgr.cctv) mgr.cctv.key(sh);
   if (i.pressed("KeyN")) mgr.cycleFlight(sh ? -1 : 1);
   if (mgr.cctv && mgr.cctv.active && i.pressed("Space")) mgr.cctv.exit();
  }
 };
}

/* ================= v5 enemy-base CCTV camera + flight switcher ================= */
class AXCctv {
 constructor(mgr) {
  this.m = mgr;
  this.g = mgr.game;
  this.active = false;
  this.baseKey = null;
  this.list = [];
  this.angle = 0;
  this.view = { pos: new AXT.Vector3(), look: new AXT.Vector3(), fov: 32 };
  this.wantLook = new AXT.Vector3();
  this.curTarget = null;
  this.t = 0;
  this.shk = 0;
  this.glitch = 0;
  this.noiseT = 0;
  this.buildOverlay();
 }
 buildOverlay() {
  const st = document.createElement("style");
  st.textContent = `
#axcctv{position:fixed;inset:0;pointer-events:none;z-index:4;display:none;font-family:Vazirmatn,Tahoma,sans-serif;color:#cfffd8;text-shadow:0 0 6px rgba(80,255,140,.6)}
#axcctv .tint{position:absolute;inset:0;backdrop-filter:grayscale(.85) contrast(1.18) brightness(1.04);background:rgba(30,255,110,.07);mix-blend-mode:screen}
#axcctv .scan{position:absolute;inset:0;background:repeating-linear-gradient(to bottom,rgba(0,0,0,.22) 0 1px,transparent 1px 3px)}
#axcctv .vig{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.65) 100%)}
#axcctv canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;opacity:.05;mix-blend-mode:screen}
#axcctv.gl canvas{opacity:.28}
#axcctv .tx{position:absolute;font:700 16px/1.4 Vazirmatn,monospace;letter-spacing:.5px}
#axcctv .tl{left:28px;top:26px}#axcctv .tr{right:28px;top:26px;text-align:right;direction:ltr}
#axcctv .bl{left:28px;bottom:70px;direction:rtl}#axcctv .br{right:28px;bottom:70px;font-size:13px;opacity:.85;direction:rtl}
#axcctv .rec{display:inline-block;width:10px;height:10px;border-radius:50%;background:#ff3b30;margin-right:8px;box-shadow:0 0 8px #ff3b30}
#axcctv .frame{position:absolute;inset:18px;border:1px solid rgba(160,255,190,.35)}
#axcctv .cross{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border:1px solid rgba(160,255,190,.4);border-radius:50%}
`;
  document.head.appendChild(st);
  const d = document.createElement("div");
  d.id = "axcctv";
  d.innerHTML = '<div class="tint"></div><canvas width="192" height="108"></canvas><div class="scan"></div><div class="vig"></div><div class="frame"></div><div class="cross"></div><div class="tx tl"><span class="rec"></span><span id="axcName">CAM</span></div><div class="tx tr" id="axcTime"></div><div class="tx bl" id="axcBase"></div><div class="tx br"><b>K</b> دوربین بعدی · <b>Shift+K</b> زاویهٔ دیگر · <b>Space</b> خروج</div>';
  document.body.appendChild(d);
  this.el = d;
  this.cv = d.querySelector("canvas");
  this.cx = this.cv.getContext("2d");
  this.nameEl = d.querySelector("#axcName");
  this.timeEl = d.querySelector("#axcTime");
  this.baseEl = d.querySelector("#axcBase");
 }
 /* bases that the current mission is aimed at, otherwise every known base */
 collect() {
  const g = this.g, keys = Object.keys(gi);
  const near = (x, z) => { let b = null, bd = 1e18; for (const k of keys) { const d = (gi[k].x - x) ** 2 + (gi[k].z - z) ** 2; if (d < bd) { bd = d; b = k; } } return b; };
  const set = new Set();
  for (const s of g.slots || []) {
   if (!s.def || s.def.free) continue;
   const t = g.targets.byId.get(s.def.target);
   if (t) set.add(near(t.x, t.z));
  }
  for (const f of g.flights || []) if (!f.done && f.target) set.add(near(f.target.x, f.target.z));
  return set.size ? [...set] : keys;
 }
 baseOf(t) {
  let b = null, bd = 1e18;
  for (const k of Object.keys(gi)) { const d = (gi[k].x - t.x) ** 2 + (gi[k].z - t.z) ** 2; if (d < bd) { bd = d; b = k; } }
  return b;
 }
 pickTarget() {
  const g = this.g, B = gi[this.baseKey];
  let best = null, bd = 1e18;
  const cand = (g.targets.list || []).filter((t) => !t.destroyed && this.baseOf(t) === this.baseKey);
  for (const t of cand) { const d = (t.x - B.x) ** 2 + (t.z - B.z) ** 2; if (d < bd) { bd = d; best = t; } }
  return best;
 }
 place() {
  const B = gi[this.baseKey], g = this.g;
  const tg = this.curTarget || null;
  const cx = tg ? tg.x : B.x, cz = tg ? tg.z : B.z;
  const cy = tg && tg.y !== void 0 ? tg.y : ji(cx, cz, 1e9);
  const a = this.angle * 2.094 + 0.7;
  const R = 130 + (tg && tg.size ? tg.size * 1.2 : 20);
  const px = cx + Math.cos(a) * R, pz = cz + Math.sin(a) * R;
  const gy = ji(px, pz, 1e9);
  this.view.pos.set(px, Math.max(gy + 26, cy + 30), pz);
  this.wantLook.set(cx, cy + 4, cz);
  this.view.look.copy(this.wantLook);
 }
 key(shift) {
  const g = this.g;
  if (g.cin && !g.cin.skip) { g.cin.skip = true; g.cam.manual = null; g.timeScale = 1; }
  if (shift && this.active) { this.angle = (this.angle + 1) % 3; this.place(); this.gl(400); this.m.sound("latch"); return; }
  if (!this.active) {
   this.list = this.collect();
   this.idx = 0;
   this.enter(this.list[0]);
   return;
  }
  this.idx++;
  if (this.idx >= this.list.length) { this.exit(); return; }
  this.enter(this.list[this.idx]);
 }
 enter(key) {
  const g = this.g;
  this.active = true;
  this.baseKey = key;
  this.curTarget = this.pickTarget();
  this.angle = 0;
  this.place();
  this.gl(600);
  this.el.style.display = "block";
  const hud = document.getElementById("hud");
  if (hud) hud.style.opacity = "0.35";
  this.nameEl.textContent = "CAM-0" + (1 + this.list.indexOf(key)) + " · LIVE";
  this.baseEl.textContent = "پایگاه دشمن: " + gi[key].name;
  g.ui.toast("دوربین مداربستهٔ پایگاه دشمن — " + gi[key].name, "", 2600);
 }
 exit() {
  const g = this.g;
  if (!this.active) return;
  this.active = false;
  this.el.style.display = "none";
  const hud = document.getElementById("hud");
  if (hud) hud.style.opacity = "";
  if (!(g.cin && !g.cin.skip)) { g.cam.manual = null; g.cam.snap(); }
 }
 gl(ms) { this.glitchUntil = Math.max(this.glitchUntil || 0, performance.now() + ms); }
 shock(x, z, k) {
  if (!this.active) return;
  const d = Math.hypot(this.view.pos.x - x, this.view.pos.z - z);
  if (d > 2500) return;
  this.shk = Math.max(this.shk, Math.min(1.2, (k * 1.2) / (1 + d / 250)));
  this.gl(d < 900 ? 700 : 250);
 }
 /* camera control, called from updateCamera while active */
 camera(dt) {
  const g = this.g, v = this.view;
  this.t += dt;
  // retarget when the watched target is destroyed
  if (this.curTarget && this.curTarget.destroyed) { this.retarget = (this.retarget || 0) + dt; if (this.retarget > 2.2) { this.curTarget = this.pickTarget(); this.retarget = 0; this.place(); this.gl(500); } }
  const pan = Math.sin(this.t * 0.17) * 10, tilt = Math.sin(this.t * 0.11 + 1) * 3;
  const lx = this.wantLook.x + pan, ly = this.wantLook.y + tilt, lz = this.wantLook.z + Math.cos(this.t * 0.13) * 8;
  const k = 1 - Math.exp(-1.5 * dt);
  const cam = g.camera.position;
  const out = this.out || (this.out = { pos: new AXT.Vector3(), look: new AXT.Vector3(), fov: 32 });
  const sk = this.shk;
  this.shk = Math.max(0, this.shk - dt * 0.9);
  v.look.x += (lx - v.look.x) * k; v.look.y += (ly - v.look.y) * k; v.look.z += (lz - v.look.z) * k;
  out.pos.copy(v.pos);
  out.look.copy(v.look);
  if (sk > 0.01) {
   const s = this.t * 38;
   out.look.x += Math.sin(s * 1.3) * 5 * sk; out.look.y += Math.sin(s * 1.7) * 3.5 * sk; out.look.z += Math.cos(s * 1.1) * 5 * sk;
   out.pos.y += Math.sin(s * 2.1) * 0.25 * sk;
  }
  const zoom = 1 + 0.15 * Math.sin(this.t * 0.2);
  out.fov = 30 * zoom + (performance.now() < (this.glitchUntil || 0) ? Math.sin(this.t * 60) * 1.5 : 0);
  g.cam.manual = out;
  g.cam.update(dt, g.input, g.player.pos, {});
  // overlay
  this.noiseT += dt;
  if (this.noiseT > 0.08) {
   this.noiseT = 0;
   const c = this.cx, W = 192, H = 108;
   const im = c.createImageData(W, H), d = im.data;
   for (let i = 0; i < d.length; i += 4) { const n = (Math.random() * 255) | 0; d[i] = d[i + 1] = d[i + 2] = n; d[i + 3] = 255; }
   c.putImageData(im, 0, 0);
  }
  this.el.classList.toggle("gl", performance.now() < (this.glitchUntil || 0));
  const T = Math.floor(g.st || g.t || 0);
  const hh = String(Math.floor(T / 3600) % 24).padStart(2, "0"), mm = String(Math.floor(T / 60) % 60).padStart(2, "0"), ss = String(T % 60).padStart(2, "0");
  this.timeEl.textContent = "T+" + hh + ":" + mm + ":" + ss + "  ·  " + (Math.hypot(out.pos.x - cam.x, 0) >= 0 ? "ZOOM ×" + (32 / out.fov).toFixed(1) : "");
 }
}

/* ================= v5 manager ================= */
class AXMgr {
 constructor(game) {
  this.game = game;
  this.world = game.world;
  this.time = 0;
  this.root = new kt();
  game.scene.add(this.root);
  this.parts = [];
  const tryBuild = (name, fn) => {
   try { const p = fn(); if (p) this.parts.push(p); return p; } catch (err) { console.error("AX build " + name, (err && err.stack) || err); return null; }
  };
  this.base = tryBuild("base", () => new AXBase(this));
  this.lift = tryBuild("lift", () => new AXLift(this));
  this.extra = [];
  if (typeof axExtras === "function") axExtras(this, tryBuild);
 }
 allDoors() {
  const d = [];
  if (this.base) d.push(...this.base.doors);
  return d;
 }
 bodies() {
  const g = this.game, out = [];
  if (g.player && !g.driving) out.push({ x: g.player.pos.x, z: g.player.pos.z, y: g.player.y });
  if (g.vehicles)
   for (const v of g.vehicles) {
    const act = v === g.driving || v.auto || Math.abs(v.speed) > 0.3;
    if (!act) continue;
    for (const c of v.circles()) out.push({ x: c.x, z: c.z, y: v.y });
   }
  return out;
 }
 sound(kind, pos, arg) {
  const a = this.game.audio;
  if (!a || !a.ax) return;
  if (pos) {
   const c = this.game.camera.position, dx = c.x - pos.x, dz = c.z - pos.z;
   if (dx * dx + dz * dz > 3600) return;
  }
  a.ax.play(kind, arg);
 }
 update(dt) {
  this.time += dt;
  const B = this.bodies();
  for (const d of this.allDoors()) d.update(dt, B);
  for (const p of this.parts) p.update && p.update(dt, this.time);
  if (this.extraUpdate) this.extraUpdate(dt);
 }
 interact() { return this.lift ? this.lift.interact() : null; }
 keyPress() { return this.lift ? this.lift.keyPress() : false; }
 onPlatformNow() { return this.lift ? this.lift.onPlatformNow() : false; }
 locks(v) { return (this.lift ? this.lift.locks(v) : false) || (this.driver ? this.driver.locks(v) : false); }
 get busy() { return !!(this.driver && this.driver.busy); }
 beginEnter(v) { return this.driver ? this.driver.beginEnter(v) : false; }
 beginExit() { return this.driver ? this.driver.beginExit() : false; }
 reset() {
  if (this.lift) this.lift.reset();
  if (this.cctv) this.cctv.exit();
  if (this.driver) { this.driver.busy = false; this.driver.mode = null; this.driver._done = null; }
  for (const v of this.game.vehicles || []) if (v.ax) { v.ax.doorOpen = 0; v.ax.doorTarget = 0; v.ax.drv.group.visible = false; }
 }
}
function axCreate(game) {
 try { return new AXMgr(game); } catch (err) { console.error("AX init failed", (err && err.stack) || err); return null; }
}

function AXDesk(t){return ct(t.slots.length)+" لانچر — "+t.place}
function AXStartRadio(t){return "مأموریت «"+t.title+"» ابلاغ شد. "+ct(t.slots.length)+" لانچر در سالن آمادهٔ حرکت‌اند."}
 var VE = ot.topY,
  de = R,
  WE = {
   bay: "در سالن",
   driven: "در حال رانندگی",
   parked: "پارک‌شده",
   deployed: "مستقر شد",
   ready: "عمود — منتظر مختصات",
   armed: "آماده شلیک",
   fired: "شلیک شد",
  },
  XE = { bay: "", driven: "mid", parked: "mid", deployed: "mid", ready: "mid", armed: "go", fired: "fired" },
  ah = 8,
  gf = class {
   constructor(t, e, i, n, s, o, a = {}) {
    ((this.renderer = t),
     (this.scene = e),
     (this.camera = i),
     (this.q = n),
     (this.env = s),
     (this.ui = o),
     (this.auto = !!a.auto),
     (this.pr = t.getPixelRatio()),
     (this.prMax = this.pr),
     (this.post = new af(t, e, i, n.post || 0, n.aa)),
     (this.post.bloomI = .185),
     (this.postGood = 0),
     (this.mode = "boot"),
     (this.t = 0),
     (this.timeScale = 1),
     (this.uiMode = null),
     (this.mission = null),
     (this.slots = []),
     (this.driving = null),
     (this.flights = []),
     (this.timers = []),
     (this.st = 0),
     (this.launchQ = []),
     (this.dQ = []),
     (this.ai = new of(this)),
     (this.countdown = null),
     (this.cin = null),
     (this.camFlight = null),
     (this.result = null),
     (this.alert = this.loadAlert()),
     (this.launchTracked = !1),
     (this.inside = 0),
     (this.missionFull = !0),
     (this.frameAcc = 0),
     (this.frameN = 0),
     (this.adaptT = 0),
     (this.focusA = new de()),
     (this.focusB = new de()),
     (this.focusC = new de()),
     (this.npcs = []),
     (this.stepT = 0),
     (this.mapT = 0),
     (this.missionHtml = ""),
     (this.shake = 0));
   }
   async build(t) {
    let e = () => new Promise((s) => setTimeout(s, 0)),
     i = this.scene;
    ((this.audio ??= new lf()),
     (this.fx = new Zu(this)),
     (this.terrain = new Gu(i, my(oi.sand), this.q.terrainK)), mountain(this.terrain.material,layers),
     t(
      0.1,
      "ساخت پایگاه زیرزمینی و سطح زمین…",
     ),
     await e(),
     (this.lamps = new Yu(this)),
     (this.bigmap = new Ju(this, this.ui.el.bigmap)),
     (this.world = new ef(this)),
     this.world.build(),
     t(0.4, "ساخت پایگاه‌های دشمن…"),
     await e(),
     (this.targets = new sf(this)),
     (this.defense = new ju(this, this.targets)),
     (this.ax = axCreate(this)),
     this.lamps.build(),
     t(0.65, "ساخت لانچرها و نیروها…"),
     await e(),
     (this.input = new cf(this.renderer.domElement)),
     (this.input.onKey = (s, o) => this.onKey(s, o)),
     (this.input.onLockChange = (s) => this.onLockChange(s)),
     (this.input.onLockError = () => {
      this.input.dragMode=true;
     }),
     (this.player = new hf(this)),
     (this.cam = new df(this.camera, this)),
     (this.tels = Ra.map((s, o) => {
      let a = new rh(this, "tel", o);
      return (a.attachMissile("he"), a);
     })),
     (this.jeep = new rh(this, "jeep", 0)),
     (this.vehicles = [...this.tels, this.jeep]));
    this.grounding=grounding(this);
    for (let s of this.world.decoMissiles) {
     let o = rf("he");
     (o.group.position.set(s.x, s.y, s.z), (o.group.rotation.y = s.ry), i.add(o.group));
    }
    let n = (s, o, a, l, c) => {
     let h = new sh(s, c);
     (h.group.position.set(o, Sa(o, a), a),
      (h.group.rotation.y = l),
      i.add(h.group),
      this.world.solid(o - 0.45, o + 0.45, a - 0.45, a + 0.45, "low"),
      this.npcs.push(h));
    };
    (n("officer", 3.1, -408.46, -.54, 1),n("tech",-7.73,-409.52,3.72,7),n("tech",9.2,-416.61,3.22,8),
     n("tech", -13.5, -281, Math.PI / 2, 2),
     n("tech", 12.5, -304, -Math.PI / 2, 3),
     n("tech", -3.2, -330, 2.6, 4),
     n("tech", -70, 505, 0.4, 5),
     n("officer", 71, 500, -0.5, 6),
     this.resetWorld(),
     t(0.85, "آماده‌سازی زمین…"),
     await e(),
     this.terrain.update([new de(0, 5, 100), new de(0, 5, 500)], 999, !0),
     t(1, "آماده"),
     await e(),
     (this.mode = "ready"));
   }
   resetWorld() {
    for (let t of this.flights) t.dispose();
    ((this.flights = []),
     (this.timers = []),
     (this.launchQ = []),
     (this.dQ = []),
     (this.st = 0),
     this.ai && this.ai.reset(),
     (this.countdown = null),
     (this.cin = null),
     (this.camFlight = null),
     (this.result = null),
     (this.todRate = 1 / 100),
     (this.timeScale = 1),
     (this.timeWarp = 1),
     (this.tod = this.tod === void 0 ? 13 : this.tod),
     (this.driving = null),
     (this.slots = []),
     (this.mission = null),
     this.audio && this.audio.siren(!1),
     this.fx.reset(),
     this.targets.reset(),
     this.defense.reset(),
     this.clearCraterField(),
     this.world.lift && this.world.lift.reset(),
     this.ax && this.ax.reset(),
     (this.threatMsg = null),
     (this.lastCoords = this.lastCoords || {}),
     this.tels.forEach((t, e) => {
      (t.consoleObj && (t.consoleObj.dispose(), (t.consoleObj = null)),
       this.swapMissile(t, "he"),
       (t.occupied = !1),
       (t.deployed = !1),
       (t.jackT = 0),
       (t.elevation = 0),
       (t.tilt = 0),
       (t.assigned = !1),
       (t.slot = null),
       (t.state = "bay"),
       t.place(Ra[e].x, Ra[e].z, 0),
       t.updateTEL && t.updateTEL(0));
     }),
     (this.jeep.occupied = !1),
     (this.jeep.auto = !1));
    for (let [t, e] of [
     [22, 30],
     [-22, 30],
     [24, -20],
     [30, 60],
    ])
     if ((this.jeep.place(t, e, 0.1), !this.jeep.circles().some((n) => this.world.collide({ x: n.x, z: n.z }, n.r)))) break;
    (this.player.setVisible(!0),
     this.player.place(Hc.x, Hc.z, Hc.yaw),
     (this.cam.yaw = Hc.yaw + Math.PI),
     (this.cam.pitch = 0.28),
     (this.cam.manual = null),
     this.cam.snap(),
     this.world.setMissionHolo([]),
     this.world.setDeskText([
      "ماموریتی دریافت نشده",
      "برای دریافت ماموریت [E] را بزن",
     ]),
     this.world.folder && (this.world.folder.visible = !0),
     this.ui && this.ui.setFlight(null));
   }
   swapMissile(t, e, i = 5) {
    (t.missile && (t.parts.cradle.remove(t.missile.group), (t.missile = null)), t.attachMissile(e, i));
   }
   makeReady(t) {
    let e = t.v;
    ((t.ready = !0), (t.stage = "ready"), (e.state = "ready"), (e.tilt = 0), (e.elevation = t.def.type === "drone" ? Z0 : 90));
   }
   setQuality(q){
    this.quality=q
    const settings=qualitySettings(q)
    Object.assign(this.q,settings)
    this.terrain.k=settings.terrainK;this.env.shadeOn=settings.shadow
    this.auto=q==='auto';this.adaptT=this.frameAcc=this.frameN=0
    this.pr=this.prMax=settings.pr
    const sun=this.env.sun,shadow=sun.shadow
    if(shadow.mapSize.width!==settings.shadowSize){
     shadow.map?.dispose();shadow.map=null
     shadow.mapSize.set(settings.shadowSize,settings.shadowSize)
    }
    this.renderer.shadowMap.enabled=sun.castShadow=settings.shadow
    shadow.needsUpdate=true
    this.post.aa=settings.aa
    this.renderer.setPixelRatio(this.pr)
    this.post.setLevel(settings.post)
    this.resize()
   }
   resetSession(){
    this.uiMode=null;this.sandbox=false
    this.resetWorld()
    this.parts=makeParts();placePlayer(this,this.entry)
   }
   start(entry) {
    this.mode="play";this.audio.init(); setVolume(this)
    this.ui.showHud(true); placePlayer(this,entry)
    if(!this.uiMode)this.input.lock()
    this.audio.radio()
   }
   pause() {
    if(this.mode!=="play")return
    this.mode="paused";this.ui.showPause(true)
    this.input.keys.clear();document.body.classList.add("paused")
    onPause(this)
   }
   resume(){
    if(this.mode!=="paused")return
    this.mode="play";this.ui.showPause(false);this.audio.init();setVolume(this)
    this.input.endFrame();document.body.classList.remove("paused")
   }
   onLockChange(t) {
    if (t) {
     if(this.mode==="paused"||this.uiMode)this.input.unlock();
     return;
    }
    this.mode === "play" && !this.uiMode && !this.input.dragMode && this.pause();
   }
   setUiMode(t) {
    ((this.uiMode = t), t ? this.input.unlock() : this.input.lock());
   }
   onKey(t, e) {
    if (this.mode !== "play") return (this.mode === "paused" && t.code === "Escape" && this.input.dragMode && this.resume(), !1);
    if (t.code === "KeyM" && e && (!this.uiMode || this.uiMode === "map")) return (this.toggleMap(), !0);
    if (this.uiMode === "sandbox") return t.code === "Escape" || t.code === "KeyB" ? (this.closeSandbox(), !0) : !1;
    if (this.sandbox && !this.uiMode && e) {
     if (t.code === "KeyB") return (this.openSandbox(), !0);
     if (t.code === "BracketRight" || t.code === "BracketLeft")
      return (
       (this.tod = (this.tod + (t.code === "BracketRight" ? 1 : -1) + 24) % 24),
       this.ui.toast(`ساعت ${ct(String(Math.floor(this.tod)).padStart(2, "0"))}:۰۰`, ""),
       !0
      );
    }
    if (this.uiMode === "map") return t.code === "Escape" ? (this.toggleMap(), !0) : t.code === "KeyT" && e ? (this.cycleWarp(), !0) : !1;
    if (t.code === "Escape")
     return this.uiMode === "board"
      ? (this.closeBoard(), !0)
      : this.uiMode === "console"
        ? (this.closeConsole(), !0)
        : this.input.dragMode && !this.uiMode
          ? (this.pause(), !0)
          : !1;
    if (this.uiMode === "console" && this.consoleSlot) {
     let i = this.consoleSlot;
     if (!i.ready) return !1;
     let n = t.key;
     if (/^[0-9۰-۹٠-٩]$/.test(n)) return (this.consoleKey(ay(n)), !0);
     if (t.code === "Backspace") return (this.consoleKey("back"), !0);
     if (t.code === "Tab") return ((i.field = 1 - i.field), this.audio.click(), !0);
     if (t.code === "KeyP" && !i.drone && !i.armed) {
      let s = Object.keys(Is);
      return (
       (i.profile = s[(s.indexOf(i.profile) + 1) % s.length]),
       (i.msg = `پروفایل پرواز: ${Is[i.profile].name}`),
       this.audio.click(),
       !0
      );
     }
     if (t.code === "Enter" || t.code === "NumpadEnter") return (this.consoleKey("enter"), !0);
    }
    return !1;
   }
   watchDrone() {
    let t = this.flights.filter((e) => e.kind === "drone" && !e.done);
    if (!t.length) {
     this.ui.toast(
      "پهپادی در پرواز نیست",
      "warn",
      1800,
     );
     return;
    }
    ((this._wi = ((this._wi || 0) + 1) % t.length),
     (this.cin = null),
     this.startCinematic(t[this._wi]),
     (this.cin.watch = !0),
     this.ui.toast(
      `نمای پهپاد — ${this.flightName(t[this._wi])} \xB7 X: پهپاد بعدی \xB7 Space: خروج`,
      "",
      3e3,
     ));
   }
   estimateEta(t) {
    if (!t.aim) return null;
    let e = t.v.pos,
     i = Math.hypot(t.aim.x - e.x, t.aim.z - e.z);
    return t.drone ? ih(i) : nh(i, t.profile || "normal");
   }
   cycleWarp() {
    if (!this.flights.some((t) => !t.done)) {
     this.ui.toast(
      "تسریع زمان فقط هنگام پرواز موشک/پهپاد ممکن است",
      "warn",
      2200,
     );
     return;
    }
    ((this.timeWarp = this.timeWarp >= 4 ? 1 : this.timeWarp * 2),
     (this.ai.manualWarp = !0),
     (this.ai.aw = !1),
     this.ui.toast(
      this.timeWarp > 1 ? `⏩ زمان \xD7${ct(this.timeWarp)}` : "زمان عادی",
      "",
      1800,
     ));
   }
   warpFactor() {
    let t = this.timeWarp || 1;
    if (t <= 1) return 1;
    let e = !1,
     i = !1;
    for (let n of this.flights)
     n.done ||
      ((e = !0), (n.phase === "ignite" || n.phase === "cluster" || (n.remaining || 1e9) < (n.kind === "drone" ? 1600 : 2600)) && (i = !0));
    return e
     ? i
       ? (this._warpCut ||
          ((this._warpCut = !0),
          this.ui.toast(
           "تسریع زمان نزدیک هدف خودکار قطع شد",
           "",
           2e3,
          )),
         1)
       : ((this._warpCut = !1), t)
     : ((this.timeWarp = 1), 1);
   }
   later(t, e, i = !1) {
    this.timers.push({ t, fn: e, launch: i });
   }
   loadBest(){return {...record.best}}
   saveBest(t, e) {
    if(e>0)reward("first");if(e>=3)reward("stars")
    let i = this.loadBest();
    if ((i[t] || 0) < e) {
     i[t] = e;book.write(i,this.alert);
     try {
      localStorage.setItem("mc_best", JSON.stringify(i));
     } catch {}
    }
   }
   loadAlert() {
    if(record.alert)return record.alert
    try {
     let t = parseInt(localStorage.getItem("mc_alert"), 10);
     return t >= 0 && t <= 4 ? t : 0;
    } catch {
     return 0;
    }
   }
   saveAlert() {
    book.write(this.loadBest(),this.alert)
    try {
     localStorage.setItem("mc_alert", String(this.alert));
    } catch {}
   }
   trackLaunch(t) {
    if (this.sandbox || this.launchTracked) return;
    let e = t.v.y > 60,
     i = this.defense.sites.some((s) => this.defense.siteAlive(s)),
     n = e ? 0.27 : 0.78;
    ((n += this.alert * 0.03),
     i || (n *= 0.3),
     this.rnd() < n &&
      ((this.launchTracked = !0),
      this.ui.toast(
       "⚠ رادار دشمن محل شلیک شما را ثبت کرد",
       "warn",
       5200,
      ),
      this.ui.radio(
       "هشدار",
       "رادار دشمن منشأ پرتاب را ردیابی کرد. در ماموریت بعدی پدافند رهگیر بیشتری مستقر می‌کند.",
       6e3,
      )));
   }
   openBoard() {
    let t = this.loadBest();
    (Pa.forEach((e) => {
     e.best = t[e.id] || 0;
    }),
     this.setUiMode("board"),
     this.ui.showBoard(
      Pa,
      (e, i) => this.takeMission(e, i),
      () => this.closeBoard(),
      this.alert,
      () => {
       (this.ui.hideBoard(), this.openSandbox());
      },
     ),
     this.audio.click());
   }
   toggleMap() {
    this.uiMode === "map"
     ? (this.bigmap.close(), this.setUiMode(null), this.audio.click())
     : !this.uiMode && this.mode === "play" && (this.setUiMode("map"), this.bigmap.open(), this.audio.click());
   }
   closeBoard() {
    (this.ui.hideBoard(), this.setUiMode(null));
   }
   takeMission(t, e = 0) {
    ((this.sandbox = !1), (this.todFrozen = !1), (this.defense.disabled = !1));
    let i = Pa[t];
    e = i.drone ? Math.max(0, Math.min(e | 0, 6 - i.slots.length)) : 0;
    let n = i;
    (e &&
     (n = {
      ...i,
      base: i,
      extra: e,
      slots: [...i.slots, ...Array.from({ length: e }, () => ({ target: i.drone.target, type: "drone", count: 5, aim: i.drone.aim }))],
     }),
     this.beginMission(n));
   }
   retryMission(t, e) {
    let i = t.base || t;
    this.takeMission(Pa.indexOf(i), t.extra || 0);
   }
   openSandbox() {
    ((this.sbxCfg = this.sbxCfg || { types: ["he", "bb", "cl", "drone"], tod: 13, freeze: !0, defense: !0, quick: !0, alert: 0 }),
     this.setUiMode("sandbox"),
     this.ui.showSandbox(
      this.sbxCfg,
      Hi,
      (t) => this.startSandbox(t),
      () => this.closeSandbox(),
     ),
     this.audio.click());
   }
   closeSandbox() {
    (this.ui.hideSandbox(), this.setUiMode(null));
   }
   startSandbox(t) {
    ((this.sbxCfg = t),
     this.ui.hideSandbox(),
     this.resetWorld(),
     (this.sandbox = !0),
     (this.todFrozen = !!t.freeze),
     (this.tod = t.tod),
     (this.defense.disabled = !t.defense));
    let e = {
     id: "sbx",
     title: "میدان تیر آزاد (تمرین)",
     diff: "تمرین",
     compound: "sam",
     par: 99999,
     brief: "",
     threat: "",
     place: "کل منطقه",
     holo: [],
     objectives: [],
     tod: t.tod,
     slots: t.types.filter((i) => i && i !== "none").map((i) => ({ type: i, count: 8, target: "sam_fcr", free: !0 })),
    };
    if ((this.beginMission(e), this.defense.setAlert(t.alert), t.quick)) {
     this.slots.forEach((n, s) => {
      let o = _n[s],
       a = n.v;
      (a.place(o.x, o.z, 0), this.deploy(n, o), (a.jackT = 1), this.makeReady(n));
     });
     let i = _n[0];
     (this.player.place(i.x + 14, i.z - 6, -Math.PI / 2),
      (this.cam.yaw = -Math.PI / 2 + Math.PI),
      this.cam.snap(),
      this.terrain.update([new de(0, 5, 100), new de(0, 5, 500)], 999, !0));
    }
    this.ui.radio(
     "تمرین",
     "حالت تمرین فعال است. کنترل‌گر لانچر را باز کن (E)، مختصات دلخواه را وارد کن و با F شلیک کن. B: تنظیمات و بازچینی.",
     9e3,
    );
   }
   beginMission(t) {
    (t.tod !== void 0 && !this.sandbox && (this.tod = t.tod),
     this.ui.hideBoard(),
     this.setUiMode(null),
     (this.mission = t),
     (this.missionT0 = this.t),
     (this.slots = t.slots.map((i, n) => {
      let s = this.tels[n];
      (this.swapMissile(s, i.type, i.count || 5), (s.assigned = !0), (s.state = "bay"));
      let o = {
       def: i,
       i: n,
       v: s,
       coords: sv(i, this.targets),
       truth: K0(i, this.targets),
       E: "",
       N: "",
       field: 0,
       ready: !1,
       armed: !1,
       fired: !1,
       flight: null,
       flights: [],
       aim: null,
       lock: 0,
       stage: "bay",
       msg: "",
       miss: null,
       profile: "normal",
       drone: i.type === "drone",
       count: i.count || 5,
      };
      return ((s.slot = o), o);
     })),
     (this.launchTracked = !1));
    let e = this.sandbox ? 0 : Math.min(this.alert, t.maxAlert == null ? 4 : t.maxAlert);
    (this.defense.setAlert(e),
     this.world.setMissionHolo(t.holo),
     this.world.setDeskText([t.title, AXDesk(t)]),
     this.world.folder && (this.world.folder.visible = !1),
     this.audio.confirm(),
     this.ui.toast(
      `ماموریت \xAB${t.title}\xBB دریافت شد`,
      "good",
     ),
     this.ui.radio(
      "فرماندهی",
      AXStartRadio(t),
      7e3,
     ),
     this.audio.radio(),
     e > 0 &&
      this.later(2.2, () => {
       this.mission === t &&
        this.ui.radio(
         "اطلاعات",
         `پدافند دشمن در هشدار سطح ${ct(e)} از ۴ است: رهگیر بیشتر، واکنش سریع‌تر و برد کشف بیشتر. از سکوی قله یا حمله به رادارها استفاده کن.`,
         9e3,
        );
      }),
     t.briefing &&
      this.later(7.6, () => {
       this.mission === t && (this.ui.radio("اطلاعات", t.briefing, 12e3), this.audio.radio());
      }));
   }
   activeSlot() {
    return this.mission
     ? this.driving && this.driving.slot
       ? this.driving.slot
       : this.slots.find((e) => !e.armed && !e.fired) || null
     : null;
   }
   stepOf(t) {
    switch (t.stage) {
     case "bay":
      return 1;
     case "driven":
      return t.v.pos.z > 380 || t.v.y > 60 ? 3 : 2;
     case "parked":
      return 3;
     case "deployed":
      return t.v.jackT < 1 ? 4 : 5;
     case "ready":
      return 6;
     default:
      return 7;
    }
   }
   padOf(t) {
    for (let e of _n) if (!!e.top == t.y > 60 && Math.abs(t.pos.x - e.x) <= e.w / 2 && Math.abs(t.pos.z - e.z) <= e.l / 2) return e;
    return null;
   }
   padOk(t) {
    let e = Math.abs(Bc(t.heading));
    return e < 0.32 || e > Math.PI - 0.32;
   }
   board(t) {
    if (this.ax && this.ax.beginEnter(t)) return;
    this.board0(t);
   }
   board0(t) {
    if(t.kind==="tel")reward("driver");
    ((this.driving = t),
     (t.occupied = !0),
     this.player.setVisible(!1),
     t.slot && ((t.slot.stage = "driven"), (t.state = "driven")),
     this.audio.click(),
     this.ui.toast(
      t.kind === "tel"
       ? "سوار لانچر شدی — از تونل به سطح زمین برو"
       : "سوار جیپ شدی",
      "",
     ));
   }
   exitVehicle() {
    if (this.ax && this.driving && this.ax.beginExit()) return;
    this.exitVehicle0();
   }
   exitVehicle0() {
    let t = this.driving;
    if (!t) return;
    ((t.occupied = !1), (t.input.throttle = 0), (t.input.steer = 0), (t.input.hand = !1), (this.driving = null));
    const exit=t.ax?.S?.exitG;let e=exit?t.worldPoint(exit.x,exit.z):t.exitPoint();
    (this.player.setVisible(!0),
     this.player.place(e.x, e.z, t.heading),
     (this.player.pos.x = e.x),
     (this.player.pos.z = e.z),
     this.world.collide(this.player.pos, 0.45, this.player.y),this.player.sync(),
     this.audio.engine(!1),
     (this.cam.yaw = t.heading + Math.PI),
     (this.cam.pitch = 0.3),
     this.cam.snap());
    let i = t.slot;
    if (i) {
     ((i.stage = "parked"), (t.state = "parked"));
     let n = this.padOf(t);
     n
      ? this.slots.find((o) => o !== i && o.v.deployed && this.padOf(o.v) === n)
        ? this.ui.toast(
           "این سکو اشغال است؛ سکوی دیگری انتخاب کن",
           "warn",
          )
        : this.padOk(t)
          ? this.deploy(i, n)
          : this.ui.toast(
             "لانچر باید رو به جلو (موازی محور سکو) پارک شود",
             "warn",
            )
      : (t.pos.z > 300 || t.y > 60) &&
        this.ui.toast(
         "برای استقرار، لانچر را داخل یکی از سکوهای شلیک پارک کن",
         "warn",
        );
    }
   }
   deploy(t, e) {
    let i = t.v;
    ((i.deployed = !0),
     (i.jackT = 0),
     (i.state = "deployed"),
     (t.stage = "deployed"),
     (i.padId = e.id),
     (i.speed = 0),
     (i.tilt = (this.rnd() < 0.5 ? -1 : 1) * (2.2 + this.rnd() * 2.8)),
     (i.elevation = t.drone ? Z0 : 0),
     t.drone &&
      ((i.tilt = 0),
      this.later(3.4, () => {
       !t.ready &&
        i.deployed &&
        (this.makeReady(t),
        this.ui.toast(
         `قفسهٔ پهپاد ${ct(t.i + 1)} آمادهٔ ثبت مختصات است`,
         "good",
        ));
      })));
    let n = i.worldPoint(11, -9),
     s = new ff(this, i),
     o = n.x - i.pos.x,
     a = n.z - i.pos.z;
    (s.place(n.x, n.z, Math.atan2(o, a)),
     (i.consoleObj = s),
     this.audio.hydraulic(!0, 0),
     this.later(2.8, () => this.audio.hydraulic(!1)),
     this.ui.toast(
      "جک‌های هیدرولیک مستقر می‌شوند",
      "",
     ),
     this.ui.radio(
      "فرماندهی",
      t.drone
       ? "قفسهٔ پهپاد مستقر شد؛ نیازی به عمودسازی نیست. کنترل‌گر را روی زمین ببین و مختصات را وارد کن."
       : "سکو را تأیید کردم. کنترل‌گر را روی زمین ببین؛ به آن نزدیک شو و [E] را بزن.",
      6e3,
     ));
   }
   rnd() {
    return (this._rf || (this._rf = Si(777)), this._rf());
   }
   openConsole(t) {
    ((this.consoleSlot = t),
     this.setUiMode("console"),
     this.ui.showConsole(
      t.drone
       ? `کنترل‌گر پهپاد ${ct(t.i + 1)} — شاهد ۱۳۶ \xD7 ${ct(t.count)}`
       : `کنترل‌گر لانچر ${ct(t.i + 1)} — ${Hi[t.def.type].name}`,
      t.coords,
      {
       key: (e) => this.consoleKey(e),
       field: (e) => {
        ((t.field = e), this.audio.click());
       },
      },
      { drone: t.drone, profile: t.profile, free: this.sandbox },
     ),
     this.audio.beep());
   }
   closeConsole() {
    (this.ui.hideConsole(),
     (this.consoleSlot = null),
     (this.cons = null),
     (this.cam.manual = null),
     this.cam.snap(),
     this.audio.hydraulic(!1),
     this.setUiMode(null));
   }
   consoleKey(t) {
    let e = this.consoleSlot;
    if (!e || !e.ready) {
     this.audio.error();
     return;
    }
    let i = e.field === 0 ? "E" : "N";
    if (t === "back") {
     ((e[i] = e[i].slice(0, -1)), this.audio.click());
     return;
    }
    if (t === "enter") {
     this.submitCoords(e);
     return;
    }
    if (/^[0-9]$/.test(t)) {
     if (e[i].length >= 5)
      if (e.field === 0) e.field = 1;
      else {
       this.audio.error();
       return;
      }
     (e[i].length < 5 && (e[i] += t),
      this.audio.click(),
      e[i].length === 5 && e.field === 0 && e.N.length < 5 && (e.field = 1),
      (e.msg = ""));
    }
   }
   submitCoords(t) {
    if (t.E.length < 5 || t.N.length < 5) {
     ((t.msg =
      '<span style="color:var(--amber)">هر دو مختصات باید ۵ رقم باشد.</span>'),
      this.audio.error());
     return;
    }
    let e = +t.E,
     i = +t.N,
     n = cy(e, i),
     s = t.v,
     o = Math.hypot(n.x - s.pos.x, n.z - s.pos.z),
     a = t.profile || "normal",
     l = a === "lofted" ? 4e3 : Ou,
     c = a === "flat" ? 2e4 : ba;
    if (o < l) {
     ((t.msg = `<span style="color:var(--red)">هدف خارج از برد است (حداقل ${ct(l.toLocaleString("en"))} متر برای پروفایل \xAB${Is[a].name}\xBB).</span>`),
      this.audio.error());
     return;
    }
    if (o > c) {
     ((t.msg = `<span style="color:var(--red)">هدف خارج از برد است (حداکثر ${ct(c.toLocaleString("en"))} متر برای پروفایل \xAB${Is[a].name}\xBB).</span>`),
      this.audio.error());
     return;
    }
    ((this.lastCoords[this.mission.id + ":" + t.i] = { E: t.E, N: t.N }),
     (t.aim = { x: n.x, z: n.z }),
     (t.armed = !0),
     (t.stage = "armed"),
     (s.state = "armed"),
     this.sandbox && (t.truth = { x: n.x, z: n.z }));
    let h = this.sandbox ? 0 : Math.hypot(e - t.coords.E, i - t.coords.N);
    (h > 60
     ? (t.msg = `<span style="color:var(--amber)">ثبت شد، اما ${ct(Math.round(h))} متر با مختصات ماموریت اختلاف دارد! احتمال خطا.</span>`)
     : (t.msg =
        '<span style="color:var(--green)">مختصات ثبت شد. موشک آمادهٔ شلیک است.</span>'),
     this.audio.confirm(),
     this.ui.toast(
      `لانچر ${ct(t.i + 1)} آماده شلیک شد`,
      "good",
     ));
    let d = this.slots.filter((p) => !p.armed && !p.fired).length;
    this.ui.radio(
     "فرماندهی",
     d
      ? `لانچر ${ct(t.i + 1)} آماده است. لانچر بعدی را بیاور، یا از لانچر دور شو و با F شلیک کن.`
      : "همهٔ لانچرها آماده‌اند. حداقل ۵۸ متر دور شو و F را بزن.",
     6500,
    );
   }
   sendCoords(t, e, i) {
    return !t || t.fired
     ? !1
     : this.sandbox
       ? t.ready
         ? ((t.E = String(e).padStart(5, "0")),
           (t.N = String(i).padStart(5, "0")),
           this.submitCoords(t),
           t.aim &&
            this.ui.toast(
             `مختصات E ${ct(e)} \xB7 N ${ct(i)} برای لانچر ${ct(t.i + 1)} ثبت شد`,
             "good",
             2400,
            ),
           !!t.aim)
         : (this.ui.toast(
            `لانچر ${ct(t.i + 1)} هنوز مستقر و عمودی نیست — اول آن را آماده کن`,
            "warn",
            2600,
           ),
           this.audio.error(),
           !1)
       : (this.ui.toast(
          "ارسال مستقیم مختصات فقط در حالت تمرین است",
          "warn",
         ),
         !1);
   }
   updateConsole(t) {
    let e = this.consoleSlot;
    if (!e) return;
    let i = e.v,
     n = this.input,
     s = 0;
    if ((e.drone && !e.ready && this.makeReady(e), !e.ready)) {
     let o = n.down("ShiftLeft") || n.down("ShiftRight"),
      a = (n.down("KeyW") ? 1 : 0) - (n.down("KeyS") ? 1 : 0),
      l = (n.down("KeyD") ? 1 : 0) - (n.down("KeyA") ? 1 : 0);
     (a && ((i.elevation = Dt(i.elevation + a * (o ? 1.2 : 6) * t, 0, 95)), (s = 1)),
      l && ((i.tilt = Dt(i.tilt + l * (o ? 0.3 : 0.9) * t, -9, 9)), (s = 1)));
     let c = Math.abs(i.elevation - 90) <= 1,
      h = Math.abs(i.tilt) <= 0.4;
     (c && h ? (e.lock = Math.min(1, e.lock + t / 1.5)) : (e.lock = Math.max(0, e.lock - t * 1.5)),
      e.lock >= 1 &&
       ((e.ready = !0),
       (e.stage = "ready"),
       (i.state = "ready"),
       (i.elevation = 90),
       (i.tilt = 0),
       this.audio.confirm(),
       this.ui.toast(
        "موشک عمود و قفل شد — مختصات را وارد کن",
        "good",
       )));
    }
    (this.audio.hydraulic(!!s, i.elevation / 90),
     this.ui.updateConsole({
      elev: i.elevation,
      tilt: i.tilt,
      okElev: Math.abs(i.elevation - 90) <= 1,
      okTilt: Math.abs(i.tilt) <= 0.4,
      lock: e.lock,
      ready: e.ready,
      armed: e.armed,
      profile: e.drone ? null : Is[e.profile].name,
      eta: e.aim ? this.estimateEta(e) : null,
      field: e.field,
      E: e.E,
      N: e.N,
      msg: e.msg,
     }),
     i.consoleObj &&
      i.consoleObj.update(
       i,
       e.ready
        ? e.armed
          ? "ثبت شد"
          : "عمود"
        : "عمودسازی",
      ));
   }
   tryFire(t) {
    if (this.countdown) {
     this.abortCountdown("لغو شد");
     return;
    }
    if (this.ai.busy && !t) {
     this.ai.cancel(
      "هوش مصنوعی لغو شد — موشک‌های باقی‌مانده دستی‌اند (F دوباره: شلیک)",
     );
     return;
    }
    if (!this.mission) {
     this.ui.toast("ماموریتی فعال نیست", "warn");
     return;
    }
    let e = this.slots.filter((i) => i.armed && !i.fired);
    if (t) {
     let i = t.map((n) => ct(n.i + 1)).join("، ");
     if (((e = e.filter((n) => t.includes(n))), !e.length)) {
      (this.ui.toast(
       `لانچر ${i} هنوز آماده شلیک نیست`,
       "warn",
      ),
       this.audio.error());
      return;
     }
    }
    if (!e.length) {
     (this.ui.toast(
      "هیچ لانچری آماده نیست",
      "warn",
     ),
      this.audio.error());
     return;
    }
    if (this.driving) {
     this.ui.toast(
      "ابتدا از خودرو پیاده شو",
      "warn",
     );
     return;
    }
    for (let i of this.slots.filter((n) => n.armed && !n.fired)) {
     let n = Math.hypot(this.player.pos.x - i.v.pos.x, this.player.pos.z - i.v.pos.z);
     if (n < Gc) {
      (this.ui.toast(
       `از لانچر ${ct(i.i + 1)} فقط ${ct(Math.round(n))} متر فاصله داری؛ حداقل ${ct(Gc)} متر دور شو`,
       "bad",
      ),
       this.audio.error());
      return;
     }
    }
    ((this.countdown = { t: this.flights.some((i) => !i.done) ? 3 : 5, last: 6, slots: e, manual: !!t }),
     this.audio.siren(!0),
     this.ui.radio(
      "فرماندهی",
      e.length === 1
       ? `شمارش معکوس لانچر ${ct(e[0].i + 1)} آغاز شد. منطقه را ترک نکن!`
       : "شمارش معکوس آغاز شد. منطقه را ترک نکن و نزدیک لانچرها نیا!",
      4e3,
     ));
   }
   toggleAI() {
    ((this.ai.on = !this.ai.on),
     this.ai.on || this.ai.cancel(),
     this.ui.toast(
      this.ai.on
       ? "\u{1F916} هوش مصنوعی زمان‌بندی شلیک: روشن"
       : "هوش مصنوعی زمان‌بندی: خاموش (شلیک هم‌زمان دستی)",
      this.ai.on ? "good" : "warn",
      2800,
     ),
     this.audio.click());
   }
   abortCountdown(t) {
    ((this.countdown = null),
     this.audio.siren(!1),
     this.ui.countdown(null),
     this.ui.setDanger(null),
     this.ui.toast(t, "bad"),
     this.audio.error());
   }
   fireList(t, e) {
    !e && this.ai.usable(t) ? this.ai.start(t) : this.launchSalvo(t);
   }
   launchSalvo(t) {
    [...t].sort((e, i) => e.i - i.i).forEach((e, i) => this.launchQ.push({ s: e, at: this.st + i * 1.7 }));
   }
   launch(t) {
    if (t.fired) return;
    let e = t.v;
    if (((t.fired = !0), (t.stage = "fired"), this.trackLaunch(t), t.drone)) {
     this.launchDrones(t);
     return;
    }
    this._launching = t;
    let i = new mf(this, e, t.aim, t.def.type, { profile: t.profile || "normal" });
    ((i.slot = t),
     (this._launching = null),
     (t.flight = i),
     t.flights.push(i),
     this.flights.push(i),
     (!this.cin || this.cin.skip || !this.camFlight || this.camFlight.done || this.camFlight.kind === "drone") &&
      ((this.cin = null), this.startCinematic(i)));
   }
   launchDrones(t) {
    let e = t.v;
    this.ui.toast(
     `پرتاب ${ct(t.count)} پهپاد شاهد از لانچر ${ct(t.i + 1)}`,
     "warn",
     3600,
    );
    for (let i = 0; i < t.count; i++) this.dQ.push({ s: t, k: i, at: this.st + i * 2 });
   }
   flightName(t) {
    return t.kind === "drone" ? `پهپاد ${ct(t.idx + 1)}` : `موشک ${this.flightNo(t)}`;
   }
   droneSound(t, e = 1) {
    let i = Math.hypot(this.camera.position.x - t.pos.x, this.camera.position.y - t.pos.y, this.camera.position.z - t.pos.z);
    (!this._droneNear || i < this._droneNear.d) && (this._droneNear = { d: i, k: e, v: t.v });
   }
   onDroneLaunch(t) {
    (this.cam.addShake(0.12), this.audio.whoosh(Math.hypot(this.camera.position.x - t.pos.x, this.camera.position.z - t.pos.z), 0.25));
   }
   onDroneDive(t) {}
   onDroneImpact(t, e, i, n) {
    (this.crater(e, n, 3.6, 1),
     this.fx.explode(e, i, n, { radius: t.wh.radius, fire: t.wh.fire, groundY: i, noDecal: !0 }),
     this.targets.damageArea(e, i, n, t.wh.radius, t.wh.dmg, null, "surf"),
     (t.impactT = this.t),
     this.later(3, () => this.checkMission()));
   }
   rocketSound(t, e) {
    this.audio.rocketLevel(
     t,
     Math.hypot(this.camera.position.x - e.pos.x, this.camera.position.y - e.pos.y, this.camera.position.z - e.pos.z),
    );
   }
   onLaunchStart(t) {
    this.audio.ax?.play("tread",1)
   }
   onLiftoff(t) {
    if(this.camFlight===t){this.audio.ax?.play("release");this.cam.addShake(.226)}
    (this.ui.radio(
     "فرماندهی",
     "موشک از سکو جدا شد. مسیر پرواز نرمال است.",
     4e3,
    ),
     this.audio.radio());
   }
   onSeparation(t) {
    ((t.sepTime = this.t),
     this.audio.separation(),
     this.ui.radio(
      "پرواز",
      "جدایش بوستر انجام شد. شیرجهٔ پایانی آغاز شد.",
      4e3,
     ));
   }
   onBoosterLanded() {}
   onImpact(t, e, i, n) {
    let s = t.wh;
    if ((t.slot && (t.slot.miss = Math.hypot(e - t.slot.truth.x, n - t.slot.truth.z)), (t.impactT = this.t), s.delay)) {
     (t.startBurrow(e, i, n),
      this.fx.burrowEntry(e, i, n),
      this.ui.toast(
       `کلاهک سنگرشکن وارد زمین شد — انفجار عمقی تا ${ct(s.delay)} ثانیه دیگر…`,
       "warn",
       2600,
      ),
      this.later(s.delay, () => this.detonate(t, e, i, n, !0), !0));
     return;
    }
    this.detonate(t, e, i, n, !1);
   }
   crater(t, e, i, n) {
    let s = fy(t, e, i, n);
    s &&
     (this.terrain.markDirty(t, e, i * 2.3),
     s.old && this.terrain.markDirty(s.old.x, s.old.z, s.old.R * 2.3),
     (this.craterN = (this.craterN || 0) + 1));
   }
   clearCraterField() {
    let t = py();
    for (let e of t) this.terrain.markDirty(e.x, e.z, e.R * 2.3);
    this.craterN = 0;
   }
   detonate(t, e, i, n, s) {
    let o = t.wh;
    {
     let a = { he: 14, arm: 10, pen: 11, tb: 9, bb: 22, cl: 8 }[t.type] || 12;
     this.crater(e, n, a, s ? a * 0.42 : a * 0.3);
    }
    (s
     ? (this.fx.camouflet(e, i, n, 1.15), this.targets.damageArea(e, i, n, o.radius * 1.7, o.dmg, null, "deep"))
     : (this.fx.explode(e, i, n, { radius: o.radius, fire: o.fire, groundY: i, noDecal: !0 }),
       this.targets.damageArea(e, i, n, o.radius, o.dmg, null, t.type === "pen" ? "pen" : "surf")),
     this.later(4, () => this.checkMission()));
   }
   onDispense(t) {
    (this.ui.toast(
     `کلاهک خوشه‌ای باز شد — ${ct(t.wh.cluster)} زیرمهمات`,
     "warn",
     3200,
    ),
     (t.landSum = { x: 0, z: 0, n: 0 }));
   }
   onBomblet(t, e, i, n) {
    (this.fx.miniBlast(e, i, n, 0.42),
     this.crater(e, n, 2.6, 0.7),
     this.targets.damageArea(e, i, n, t.wh.radius, t.wh.dmg, null, "surf"),
     (t.landSum.x += e),
     (t.landSum.z += n),
     t.landSum.n++);
   }
   onClusterDone(t) {
    let e = t.landSum;
    (t.slot && e && e.n && (t.slot.miss = Math.hypot(e.x / e.n - t.slot.truth.x, e.z / e.n - t.slot.truth.z)),
     (t.impactT = this.t),
     this.later(4, () => this.checkMission()));
   }
   onExplosion(t, e, i, n) {
    let s = this.camera.position,
     o = Math.hypot(s.x - t, s.y - e, s.z - i);
    this.audio.explosion(o, n);
    let a = Dt((n * 700) / (700 + o * 1.2), 0, 1.5);
    a > 0.03 && this.cam.addShake(a);
    let l = (n * 170) / (170 + o);
    (l > 0.05 && this.post.boostFlash(l * 0.85), n > 0.35 && this.post.addShock(t, e + 4, i, 150 * n, 1.5, 0.02 * Math.min(n, 1.6)));
   }
   onTargetDestroyed(t) {
    let e = this.mission && this.mission.objectives.includes(t.id);
    this.ui.toast(`${e ? "✔ " : ""}منهدم شد: ${t.name}`, e ? "good" : "", e ? 5200 : 3200);
   }
   flightNo(t) {
    return t.slot ? ct(t.slot.i + 1) : "";
   }
   setThreat(t, e, i = 4) {
    this.threatMsg = { text: t, kind: e, until: this.t + i };
   }
   onTrack(t, e) {
    ((this.trackedAny = !0),
     (this.trackedBy = t.id),
     !(e.kind === "drone" && this._trackToastT && this.t - this._trackToastT < 6) &&
      ((this._trackToastT = this.t),
      this.ui.toast(
       `⚠ ${t.name}: ${this.flightName(e)} را ردیابی کرد`,
       "warn",
       4800,
      ),
      this.audio.warn(),
      (!this._trackRadio || this.t - this._trackRadio > 8) &&
       ((this._trackRadio = this.t),
       this.ui.radio(
        "هشدار",
        "رادار کنترل آتش دشمن موشک را قفل کرد. رهگیر در راه است!",
        4200,
       ))));
   }
   onInterceptorLaunch(t, e, i) {
    (this.audio.whoosh(Math.hypot(this.camera.position.x - i.x, this.camera.position.y - i.y, this.camera.position.z - i.z)),
     (!e._ilToast || this.t - e._ilToast > 3) &&
      ((e._ilToast = this.t),
      this.ui.toast(
       `⚠ رهگیر به سمت ${this.flightName(e)} شلیک شد`,
       "bad",
       3600,
      ),
      this.audio.warn()));
   }
   onIntercepted(t, e) {
    (this.ui.toast(`✘ ${this.flightName(t)} رهگیری شد`, "bad", 6e3),
     this.ui.radio(
      "پرواز",
      `${this.flightName(t)} توسط ${e.name} رهگیری و منهدم شد.`,
      5e3,
     ),
     this.audio.error(),
     this.later(3.8, () => this.checkMission()));
   }
   onDefenseBlind(t, e) {
    (this.ui.toast(
     `✔ ${t.name} کور شد؛ دیگر موشکی را رهگیری نمی‌کند`,
     "good",
     6e3,
    ),
     this.setThreat(
      "✔ رادار کنترل آتش منهدم شد — پدافند کور است",
      "good",
      5,
     ),
     this.audio.confirm());
   }
   onInterceptorLost(t) {
    (this._lostT && this.t - this._lostT < 3) ||
     ((this._lostT = this.t),
     this.ui.toast(
      "رهگیرها هدایت‌شان را از دست دادند",
      "good",
      4e3,
     ));
   }
   onInterceptorMissed(t) {
    this.ui.toast("رهگیر خطا رفت!", "good", 3e3);
   }
   checkMission() {
    if (
     !this.mission ||
     this.result ||
     this.sandbox ||
     this.flights.some((n) => !n.done) ||
     this.countdown ||
     this.timers.some((n) => n.launch) ||
     this.launchQ.length ||
     this.dQ.length ||
     this.ai.busy
    )
     return;
    let t = this.mission,
     e = this.targets.objectivesDone(t.objectives),
     i = this.slots.every((n) => n.fired);
    (e || i) && this.finish(e);
   }
   finish(t) {
    let e = this.mission,
     i = this.t - this.missionT0,
     n = [];
    for (let f of e.objectives) {
     let u = this.targets.byId.get(f);
     n.push([u.name, u.destroyed ? "✔ منهدم" : "✘ سالم"]);
    }
    let s = this.slots.filter((f) => f.fired),
     o = s.filter((f) => !f.drone && f.flight && f.flight.fate === "intercepted");
    s.forEach((f) => {
     if (f.drone) {
      let u = f.flights.filter((m) => m.fate === "impact").length,
       x = f.flights.filter((m) => m.fate === "intercepted").length;
      n.push([
       `پهپادهای لانچر ${ct(f.i + 1)}`,
       `${ct(u)} اصابت \xB7 ${ct(x)} رهگیری‌شده از ${ct(f.count)}`,
      ]);
     } else
      n.push([
       `لانچر ${ct(f.i + 1)}`,
       f.flight && f.flight.fate === "intercepted"
        ? "✘ رهگیری شد"
        : f.miss == null
          ? "—"
          : `${ct(Math.round(f.miss))} متر خطا`,
      ]);
    });
    let a = s.filter((f) => !f.drone),
     l = this.slots.filter((f) => !f.drone);
    (l.length && n.push(["موشک مصرف‌شده", `${ct(a.length)} از ${ct(l.length)}`]),
     n.push([
      "زمان ماموریت",
      `${ct(Math.floor(i / 60))}:${ct(String(Math.floor(i % 60)).padStart(2, "0"))}`,
     ]));
    let c = s.filter((f) => !f.drone && f.miss != null),
     h = c.length ? c.reduce((f, u) => f + u.miss, 0) / c.length : 999,
     d = 0;
    if (
     (t && ((d = 1), !o.length && (c.length && h < 40) && (d = 2), d === 2 && i <= e.par && !this.cpUsed && (d = 3)),
     t &&
      (n.push(["میانگین خطا", `${ct(Math.round(h))} متر`]),
      this.saveBest(e.id, d)),
     !this.sandbox)
    ) {
     let f = this.alert,
      u = f;
     (t && (u = this.launchTracked ? Math.min(4, f + 1) : Math.max(0, f - 1)),
      (this.alert = u),
      this.saveAlert(),
      n.push([
       "ردیابی محل شلیک",
       this.launchTracked ? "⚠ ثبت شد" : "✔ ردیابی نشد",
      ]),
      n.push([
       "سطح هشدار پدافند",
       u === f ? `${ct(u)} (بدون تغییر)` : `${ct(f)} ← ${ct(u)}`,
      ]));
    }
    this.result = { win: t };
    let p = t
     ? `\xAB${e.title}\xBB با موفقیت انجام شد؛ فرماندهی از عملکرد تو راضی است.`
     : o.length
       ? this.slots.some((f) => f.drone)
         ? "پدافند دشمن موشک را رهگیری کرد. اول پهپادها را با دست شلیک کن (۱ تا ۴ دقیقه صبر کن تا نزدیک هدف شوند و پدافند را مشغول کنند) و بعد موشک سنگین را بفرست تا همزمان برسند؛ در نقشه (M) فاصلهٔ پهپادها از هدف را ببین."
         : "پدافند دشمن موشک را رهگیری کرد. ابتدا رادار کنترل آتش را با موشک ضدرادار بزن، صبر کن منهدم شود، بعد بقیهٔ موشک‌ها را بفرست."
       : "بخشی از اهداف باقی ماند. می‌توانی عملیات را دوباره شروع کنی.";
    this.later(t ? 1.5 : 1, () => {
     ((this.cam.manual = null), (this.cin = null), (this.camFlight = null), (this.timeScale = 1), this.setUiMode("result"));
     let f = () => {
      (this.ui.hideResult(), this.resetWorld(), this.setUiMode(null));
     };
     this.ui.showResult(
      { win: t, stars: d, text: p, rows: n },
      () => {
       (f(), (this.cpUsed = !1), this.retryMission(e));
      },
      () => {
       (f(), (this.cpUsed = !1), this.openBoard());
      },
      t
       ? null
       : () => {
          (f(), this.checkpointRetry(e));
         },
     );
    });
   }
   checkpointRetry(t) {
    (this.retryMission(t),
     (this.cpUsed = !0),
     this.slots.forEach((e, i) => {
      let n = e.v,
       s = _n[i];
      (n.place(s.x, s.z, 0), this.deploy(e, s), (n.jackT = 1), this.makeReady(e));
      let o = this.lastCoords[t.id + ":" + e.i];
      o && ((e.E = o.E), (e.N = o.N));
     }),
     this.player.place(0, 492, 0),
     (this.cam.yaw = Math.PI),
     (this.cam.pitch = 0.3),
     this.cam.snap(),
     this.ui.radio(
      "فرماندهی",
      "لانچرها دوباره روی سکو مستقر و عمودند. مختصات را بررسی و ثبت کن، سپس این‌بار با ترتیب درست شلیک کن.",
      8e3,
     ));
   }
   startCinematic(t) {
    this.camFlight = t;
    let e = this.camera.position;
    ((this.cin = {
     mode: this.camMode || "chase",
     skip: !1,
     postT: 0,
     idle: 99,
     oy: 0,
     op: 0,
     dist: 1,
     pos: new de().copy(e),
     look: new de().copy(t.pos),
     fov: 55,
     rel: new de().copy(e).sub(t.pos),
     lrel: new de(),
     hold: null,
     tpos: null,
     tel: 0,
     started: !1,
     launchPos: new de(this.player.pos.x, this.player.y + 1.9, this.player.pos.z),
     hdir: new de(0, 0, -1),
     lastCam: new de().copy(e),
    }),
     (this.cin.launchPos.y = Math.max(this.cin.launchPos.y, ji(this.cin.launchPos.x, this.cin.launchPos.z) + 1.9)),
     (this.cam.manual = { pos: this.cin.pos, look: this.cin.look, fov: 55 }),
     t.kind==="drone"&&this.ui.toast(
      "ماوس: چرخاندن دوربین \xB7 C: تغییر نما \xB7 Space: رد کردن",
      "",
      4500,
     ));
   }
   endCinematic() {
    ((this.camMode = this.cin ? this.cin.mode : this.camMode),
     (this.cam.manual = null),
     (this.cin = null),
     (this.timeScale = 1),
     (this.cam.yaw = this.player.heading + Math.PI),
     this.cam.snap());
   }
   updateCinematic(t) {
    let e = this.cin,
     i = this.camFlight;
    if (!e || !i) return;
    let n = this.input;
    if (
     (n.pressed("Space") &&
      !e.skip &&
      ((e.skip = !0),
      (this.cam.manual = null),
      this.cam.snap(),
      (this.timeScale = 1),
      this.ui.radio(
       "پرواز",
       "دوربین سینمایی کنار رفت؛ پرواز در پس‌زمینه ادامه دارد.",
       2500,
      )),
     e.skip)
    ) {
     this.flights.some((S) => !S.done) || this.endCinematic();
     return;
    }
    if (n.pressed("KeyC")) {
     e.direct=true
     let S = ["chase", "wing", "target"];
     ((e.mode = S[(S.indexOf(e.mode) + 1) % 3]),
      (e.tpos = null),
      (e.oy = 0),
      (e.op = 0),
      this.ui.toast(
       `نما: ${e.mode === "chase" ? "سوم‌شخص — پشت موشک" : e.mode === "wing" ? "سوم‌شخص — کنار موشک" : "دوربین ثابت نزدیک هدف"}`,
       "",
       2200,
      ));
    }
    if (
     (n.dx || n.dy ? ((e.oy -= n.dx * 0.0032), (e.op = Dt(e.op + n.dy * 0.003, -0.75, 1.1)), (e.idle = 0)) : (e.idle += t),
     e.idle > 2.6 && ((e.oy = Xe(e.oy, 0, 1.5, t)), (e.op = Xe(e.op, 0, 1.5, t))),
     n.wheel && (e.dist = Dt(e.dist * (1 + n.wheel * 0.1), 0.55, 2.4)),
     n.pressed("KeyV") && (e.dist = e.dist > 1.3 ? 0.75 : e.dist < 0.9 ? 1 : 1.7),
     n.pressed("KeyX"))
    ) {
     this.watchDrone();
     return;
    }
    let s = this._up || (this._up = new de(0, 1, 0)),
     o = i.dir,
     a = Math.hypot(o.x, o.z);
    a > 0.2 ? e.hdir.set(o.x / a, 0, o.z / a) : e.hdir.lengthSq() < 0.5 && e.hdir.set(0, 0, -1);
    let l = e.hdir,
     c = new de(-l.z, 0, l.x),
     h = (S, E, _) => {
      let b = Math.cos(E),
       P = Math.sin(E),
       C = new de().copy(o).multiplyScalar(-1),
       I = new de().crossVectors(s, o);
      return (
       I.lengthSq() < 0.05 && I.copy(c),
       I.normalize().multiplyScalar(-1),
       C.multiplyScalar(Math.cos(S))
        .addScaledVector(I, Math.sin(S))
        .multiplyScalar(b * _)
        .addScaledVector(s, P * _)
      );
     },
     d = 55,
     p = 6,
     f = 8,
     u = 1,
     x = new de(),
     m = new de(),
     g = new de(),
     y = e.dist;
    if (i.phase === "done") {
     e.postT += t;
     let S = i.fate === "intercepted";
     if (
      (e.hold ||
       ((e.hold = new de().copy(e.pos)),
       (e.lastTarget = new de(
        S && i.deathPos ? i.deathPos.x : i.target.x,
        S && i.deathPos ? i.deathPos.y : i.target.y + 8,
        S && i.deathPos ? i.deathPos.z : i.target.z,
       ))),
      S)
     ) {
      if ((x.copy(e.hold), m.copy(e.lastTarget), (p = 4), (d = 52), (u = e.postT < 1.5 ? 0.3 : 1), e.postT > 3.6))
       return this.afterFlightCam(e);
     } else if (
      (e.tpos || (e.tpos = this.targetCamPos(i, 300)),
      x.copy(e.tpos),
      m.set(i.target.x, i.target.y + 16, i.target.z),
      (p = 1.7),
      (d = 42),
      (f = 5),
      (u = e.postT < 1.8 ? 0.3 : Xe(this.timeScale, 1, 3, t)),
      e.postT > 5.8)
     )
      return this.afterFlightCam(e);
     ((this.timeScale = u), e.pos.lerp(x, 1 - Math.exp(-p * t)), e.look.lerp(m, 1 - Math.exp(-f * t)));
    } else {
     let S = i.sepTime ? this.t - i.sepTime : -1,
      E = i.phase === "ignite",
      _ = i.remaining || 1e5;
     if (i.kind === "drone") {
      let b = h((E ? 0.9 : 0.3) + e.oy, 0.2 + e.op, (E ? 16 : 17) * y);
      (e.rel.lerp(b, 1 - Math.exp(-(E ? 3 : 4.5) * t)),
       e.pos.copy(i.pos).add(e.rel),
       e.look.copy(i.pos).addScaledVector(i.dir, 5),
       (d = i.phase === "dive" ? 66 : 58),
       (u = i.phase === "dive" && _ < 160 ? Xe(this.timeScale, 0.4, 8, t) : 1),
       (this.timeScale = u));
     } else if (E || i.phase==="boost" && i.tBoost < 2.35 && !e.direct){
       d=launchShot(e,i)
       this.timeScale=1
     }else{
      let b = 0.32,
       P = 0.26,
       C = 40,
       I = 8;
      if (((d = 56), i.phase === "boost")) {
       let F = Dt(i.tBoost / 3.4, 0, 1);
       ((b = Yt(0.9, 0.32, F)), (P = Yt(0.12, 0.26, F)), (C = Yt(46, 40, F)), (p = i.tBoost < 3.2 ? 1.5 : 4.5), (d = Yt(48, 58, F)));
      } else if (S < 3.6) {
       let F = Dt(S / 3.6, 0, 1);
       ((b = Yt(1.35, 0.7, F)), (P = 0.16), (C = Yt(56, 46, F)), (p = 3.2), (d = 52));
      } else {
       let F = Dt(1 - _ / 2200, 0, 1);
       ((b = Yt(0.5, 0.05, F)),
        (P = Yt(0.22, 0.13, F)),
        (C = Yt(30, 20, F)),
        (I = 14),
        (p = 5.5),
        (d = Yt(58, 72, F * F)),
        _ < 300 ? (u = Xe(this.timeScale, 0.33, 8, t)) : (u = 1));
      }
      if ((e.mode === "wing" && ((b = 1.5), (P = 0.1), (C = Math.max(C, 54))), i.sepTime && e.mode === "target" && S >= 3.6))
       (e.tpos || (e.tpos = this.targetCamPos(i, 420)),
        x.copy(e.tpos),
        m.copy(i.pos),
        (p = 2.4),
        (f = 12),
        (d = Yt(26, 46, Dt(_ / 1500, 0, 1))),
        e.pos.lerp(x, 1 - Math.exp(-p * t)),
        e.rel.copy(e.pos).sub(i.pos),
        e.look.lerp(m, 1 - Math.exp(-f * t)));
      else {
       let F = h(b + e.oy, P + e.op, C * y);
       if (
        (e.rel.lerp(F, 1 - Math.exp(-p * t)),
        g.copy(i.pos).add(e.rel),
        e.pos.copy(g),
        m.copy(i.pos).addScaledVector(o, I),
        i.booster && !i.booster.dead && S >= 0 && S < 2.6)
       ) {
        let D = i.booster.obj.position,
         O = this._dv || (this._dv = new de());
        O.copy(D).sub(m);
        let G = Math.max(1, O.length());
        m.addScaledVector(O, Math.min(0.25 * (1 - S / 2.6), 14 / G));
       }
       (e.lrel.copy(m).sub(i.pos), e.look.copy(i.pos).add(e.lrel));
      }
      ((this.timeScale = u), i.phase === "boost" && (this.cam.shake = Math.max(this.cam.shake, 0.12 + 0.1 * Dt(i.v / 400, 0, 1))));
     }
    }
    let v = this.cam.shake;
    ((this.cam.shake = Math.max(0, v - t * 1.1)),
     (this.cam.shakeT += t * 38),
     (this.camTmp = this.camTmp || new de()),
     (e.shakePos = this.camTmp.copy(e.pos)),(v*=pref.shake/100),
     v > 0.01 &&
      ((e.shakePos.x += Math.sin(this.cam.shakeT * 1.3) * 0.5 * v),
      (e.shakePos.y += Math.sin(this.cam.shakeT * 1.7) * 0.4 * v),
      (e.shakePos.z += Math.cos(this.cam.shakeT * 1.1) * 0.5 * v)));
    let M = ji(e.shakePos.x, e.shakePos.z, e.shakePos.y + 5) + (i.phase==="ignite"||i.tBoost<1.33?.79:2.5);
    (e.shakePos.y < M && (e.shakePos.y = M),
     (e.fov = Xe(e.fov, d, 5, t)),
     e.lastCam.copy(e.shakePos),
     (this.cam.manual = { pos: e.shakePos, look: e.look, fov: e.fov }));
   }
   afterFlightCam(t) {
    let e = this.flights.find((i) => !i.done && (t.watch || i.kind !== "drone"));
    e
     ? ((this.camFlight = e),
       (t.postT = 0),
       (t.hold = null),
       (t.tpos = null),
       (t.started = !1),
       t.rel.copy(t.pos).sub(e.pos),
       t.launchPos.copy(t.pos),
       t.lrel.set(0, 0, 0))
     : this.endCinematic();
   }
   targetCamPos(t, e = 420) {
    let i = t.target,
     n = new de(t.dir.x, 0, t.dir.z);
    (n.lengthSq() < 1e-4 && n.set(0, 0, 1), n.normalize());
    let s = new de(-n.z, 0, n.x),
     o = new de(i.x, 0, i.z).addScaledVector(s, e).addScaledVector(n, -e * 0.38);
    return ((o.y = Math.max(ji(o.x, o.z) + 35, i.y + e * 0.14)), o);
   }
   callJeep() {
    if (this.driving) return;
    if (this.inside > 0.05 || this.player.y < -1) {
     this.ui.toast(
      "جیپ را فقط روی سطح زمین می‌توان صدا زد",
      "warn",
     );
     return;
    }
    let t = this.player.pos,
     e = this.jeep;
    if (e.occupied) return;
    let i = this.cam.yaw;
    for (let n = 0; n < 12; n++) {
     let s = i + Math.PI * 0.6 + n * 0.55,
      o = t.x + Math.sin(s) * 55,
      a = t.z + Math.cos(s) * 55;
     if (
      (e.place(o, a, Math.atan2(t.x - o, t.z - a)),
      !e.circles().some((c) => this.world.collide({ x: c.x, z: c.z }, c.r)) && Math.abs(ji(o, a) - ji(t.x, t.z)) < 8)
     ) {
      ((e.speed = 14),
       (e.auto = !0),
       (e.autoT = 0),
       this.ui.toast(
        "جیپ پشتیبانی در راه است",
        "",
       ),
       this.audio.radio());
      return;
     }
    }
    this.ui.toast(
     "جای مناسبی برای جیپ پیدا نشد؛ کمی جابه‌جا شو",
     "warn",
    );
   }
   driveAuto(t) {
    let e = this.jeep;
    if (!e.auto) return;
    e.autoT += t;
    let i = this.player.pos,
     n = e.heading,
     s = e.side(-1),
     o = i.x + s.x * 3.2 - Math.sin(n) * 0,
     a = i.z + s.z * 3.2,
     l = o - e.pos.x,
     c = a - e.pos.z,
     h = Math.hypot(l, c),
     d = S0(e.heading, Math.atan2(l, c));
    ((e.input.steer = Dt(d * 1.6, -1, 1)),
     (e.input.throttle = h > 22 ? 1 : Dt(h / 22, 0.15, 1) * (e.speed > Math.max(2, h * 0.55) ? -0.3 : 0.7)),
     (e.input.hand = !1),
     (h < 4.5 || e.autoT > 14) && ((e.auto = !1), (e.input.throttle = 0), (e.input.steer = 0)));
   }
   interaction() {
    if(this.patrol||this.ax?.busy)return null
    let t = this.world.lift.interact() || (this.ax && this.ax.interact());
    if (t) return t;
    if (this.driving)
     return {
      text: "<kbd>E</kbd> پیاده شدن",
      fn: () => {
       Math.abs(this.driving.speed) < 2.5
        ? this.exitVehicle()
        : this.ui.toast("اول توقف کن", "warn");
      },
     };
    let e = this.player.pos;
    if (!this.mission && Math.hypot(e.x - Ln.x, e.z - Ln.z) < 3.8 && e.z > Ln.z)
     return {
      text: "<kbd>E</kbd> دریافت ماموریت",
      fn: () => this.openBoard(),
     };
    let i = null,
     n = 1e9;
    for (let a of this.slots) {
     let l = a.v;
     if (l.deployed && l.consoleObj) {
      let c = l.consoleObj.pos,
       h = Math.hypot(e.x - c.x, e.z - c.z);
      h < 3.4 &&
       h < n &&
       ((n = h),
       (i = a.fired
        ? null
        : l.jackT >= 1
          ? {
             text: `<kbd>E</kbd> کنترل‌گر لانچر ${ct(a.i + 1)}`,
             fn: () => this.openConsole(a),
            }
          : {
             text: "جک‌ها در حال استقرار…",
             fn: null,
            }));
     } else if (!l.deployed && (a.stage === "bay" || a.stage === "parked")) {
      let c = l.doorPoint(),
       h = Math.hypot(e.x - c.x, e.z - c.z);
      h < 3.4 &&
       h < n &&
       ((n = h),
       (i = {
        text: `<kbd>E</kbd> سوار شدن به لانچر ${ct(a.i + 1)}`,
        fn: () => this.board(l),
       }));
     }
    }
    let s = this.tels.find((a) => !a.assigned && a.state === "bay" && Math.hypot(e.x - a.doorPoint().x, e.z - a.doorPoint().z) < 3.4);
    if (!i && s && this.mission)
     return {
      text:
       "این لانچر برای این ماموریت نیست",
      fn: null,
     };
    if (i) return i;
    let o = this.jeep.doorPoint();
    return !this.jeep.auto && Math.hypot(e.x - o.x, e.z - o.z) < 3.4
     ? { text: "<kbd>E</kbd> سوار شدن به جیپ", fn: () => this.board(this.jeep) }
     : null;
   }
   objective() {
    if(this.patrol)return {label:"گشت زمینی",text:"",step:0,pos:null}
    if(this.entry==='jeep'&&!this.mission){
     const p=this.driving?.pos||this.player.pos
     let n=this.tripLeg||0
     const last=route[legIndex(n)]
     if(Math.hypot(p.x-last[0],p.z-last[2])<25&&this.driving){
      this.tripLeg=++n
      this.audio.confirm()
      if(!(n%8))this.ui.radio('گشت دره','دور کامل شد، مسیر برگشت باز است.',3200)
     }
     const [x,y,z,name]=route[legIndex(n)]
     return {label:'گشت دره · '+ct(1+n%8)+' از ۸',text:name,step:0,pos:new de(x,y,z),mark:name}
    }
    if (!this.mission)
     return {
      label: "مرحلهٔ ۱ از ۸",
      text:
       "به میز ماموریت در مرکز فرماندهی برو و [E] را بزن",
      step: 0,
      pos: new de(Ln.x, -28 + 2.2, Ln.z),
      mark: "میز ماموریت",
     };
    let t = this.activeSlot();
    if (!t) {
     if (this.ai.busy)
      return {
       label: "\u{1F916} هوش مصنوعی شلیک",
       text:
        "موشک‌ها طبق زمان‌بندی خودکار شلیک می‌شوند — از لانچرها دور بمان \xB7 T: تسریع زمان \xB7 F: لغو",
       step: 7,
       pos: null,
      };
     if (this.slots.every((d) => d.fired))
      return this.sandbox && !this.flights.some((d) => !d.done)
       ? {
          label: "تمرین",
          text:
           "همه شلیک شد — [B] بازچینی لانچرها و تنظیمات",
          step: ah - 1,
          pos: null,
         }
       : {
          label: "در حال پرواز",
          text: "موشک‌ها در راه‌اند…",
          step: ah - 1,
          pos: null,
         };
     let h = this.slots.filter((d) => d.armed && !d.fired);
     return {
      label: `${ct(h.length)} لانچر آماده`,
      text: `حداقل ${ct(Gc)} متر از لانچرها دور شو و کلید F را بزن`,
      step: 7,
      pos: null,
     };
    }
    let e = t.v,
     i = ct(t.i + 1),
     n = t.drone ? `پهپاد شاهد \xD7${ct(t.count)}` : Hi[t.def.type].name,
     s = this.targets.byId.get(t.def.target).name,
     o = `لانچر ${i} \xB7 ${n} \xB7 هدف: ${s}`,
     a = this.stepOf(t),
     l = this.slots.some((h) => h.armed && !h.fired)
      ? " (یا همین حالا با F شلیک کن)"
      : "",
     c = `مرحلهٔ ${ct(a + 1)} از ${ct(ah)}`;
    switch (t.stage) {
     case "bay":
      return {
       label: o,
       text: `سوار لانچر ${i} شو${this.inside < 0.1 && this.player.pos.z > -60 ? " — برای رفتن به سالن، با J جیپ را صدا بزن" : " (کنار کابین، سمت چپ)"}${l}`,
       step: a,
       pos: new de(e.doorPoint().x, e.y + 2.6, e.doorPoint().z),
       mark: `لانچر ${i}`,
      };
     case "driven": {
      let h = this.nearestFreePad(e);
      return e.y > 60
       ? {
          label: o,
          text:
           "از لبهٔ غربی آسانسور به سکوی شلیک قله برو، رو به شمال یا جنوب پارک کن و [E] را بزن",
          step: a,
          pos: new de(as.x, VE + 4, as.z),
          mark: "سکوی قله",
         }
       : this.world.lift.dir !== 0
         ? { label: o, text: this.world.lift.statusText(), step: a, pos: null }
         : e.y < -8 && Math.hypot(e.pos.x - ot.x, e.pos.z - ot.z) < 14
           ? {
              label: o,
              text:
               "لانچر را کامل روی سکوی آسانسور بگذار و L را بزن تا به قلهٔ کوه برود",
              step: a,
              pos: new de(ot.x, e.y + 6, ot.z),
              mark: "آسانسور",
             }
           : e.pos.z < 0
             ? {
                label: o,
                text:
                 "لانچر را از تونل به سطح زمین ببر — یا با آسانسور (غرب سالن) به قلهٔ کوه",
                step: a,
                pos: new de(0, 6, -20),
                mark: "خروجی تونل",
               }
             : {
                label: o,
                text:
                 e.pos.z < 400
                  ? "در جاده به سمت جایگاه شلیک برو"
                  : "لانچر را داخل سکوی شلیک پارک کن، سپس [E] برای پیاده‌شدن",
                step: a,
                pos: new de(h.x, 4, h.z),
                mark: "سکوی شلیک",
               };
     }
     case "parked": {
      let h = this.nearestFreePad(e);
      return this.player.pos && Math.hypot(this.player.pos.x - e.pos.x, this.player.pos.z - e.pos.z) > 12
       ? {
          label: o,
          text: "برگرد و سوار لانچر شو",
          step: a,
          pos: new de(e.pos.x, e.y + 4, e.pos.z),
          mark: `لانچر ${i}`,
         }
       : {
          label: o,
          text:
           "لانچر را داخل سکو و رو به جلو پارک کن",
          step: a,
          pos: new de(h.x, 4, h.z),
          mark: "سکوی شلیک",
         };
     }
     case "deployed": {
      let h = e.consoleObj ? e.consoleObj.pos : e.pos;
      return {
       label: o,
       text:
        e.jackT < 1
         ? "جک‌ها در حال استقرار…"
         : t.drone
           ? "به کنترل‌گر نزدیک شو و مختصات هدف را وارد کن [E]"
           : "به کنترل‌گر نزدیک شو و موشک را عمود کن [E]",
       step: a,
       pos: new de(h.x, 2.4, h.z),
       mark: "کنترل‌گر",
      };
     }
     case "ready": {
      let h = e.consoleObj.pos;
      return {
       label: o,
       text:
        "در کنترل‌گر مختصات هدف را وارد کن [E]",
       step: a,
       pos: new de(h.x, 2.4, h.z),
       mark: "کنترل‌گر",
      };
     }
    }
    return { label: c, text: "", step: a, pos: null };
   }
   nearestFreePad(t) {
    let e = _n[0],
     i = 1e9,
     n = t.y > 60;
    for (let s of _n) {
     if (!!s.top !== n || this.slots.some((a) => a.v.deployed && this.padOf(a.v) === s)) continue;
     let o = Math.hypot(s.x - t.pos.x, s.z - t.pos.z);
     o < i && ((i = o), (e = s));
    }
    return e;
   }
   simulate(t) {
    let e = t * this.timeScale * this.warpFactor();
    this.ax && (this.ax.simDt = e);
    ((this.t += t), (this.st += e));
    for (let c = this.launchQ.length - 1; c >= 0; c--) {
     let h = this.launchQ[c];
     this.st >= h.at && (this.launchQ.splice(c, 1), this.launch(h.s));
    }
    for (let c = this.dQ.length - 1; c >= 0; c--) {
     let h = this.dQ[c];
     if (this.st < h.at) continue;
     this.dQ.splice(c, 1);
     let d = h.s,
      p = d.v;
     if (!p.rack || !p.rack.drones[h.k] || p.rack.drones[h.k].launched) continue;
     let f = new uf(this, p, h.k, d.aim);
     ((f.slot = d), d.flights.push(f), this.flights.push(f));
    }
    let i = this.input,
     n = this.cin && !this.cin.skip,
     s = !!this.uiMode;
    for (let c = this.timers.length - 1; c >= 0; c--) {
     let h = this.timers[c];
     ((h.t -= t), h.t <= 0 && (this.timers.splice(c, 1), h.fn()));
    }
    if(!s&&this.patrol){
     if(i.pressed("KeyP"))this.patrol.signal()
     if(i.pressed("KeyV"))this.cam.userDist=this.cam.userDist>1.3?.7:this.cam.userDist<.9?1:1.7
     if(i.pressed("Backspace"))this.patrol.form()
    }
    if (!s&&!this.patrol&&!this.ax?.busy) {
     (i.pressed("Tab") && (this.missionFull = !this.missionFull),
      i.pressed("KeyV") && (this.cam.userDist = this.cam.userDist > 1.3 ? 0.7 : this.cam.userDist < 0.9 ? 1 : 1.7),
      i.pressed("KeyF") && this.tryFire(),
      i.pressed("KeyT") && this.cycleWarp(),
      i.pressed("KeyG") && this.toggleAI(),
      i.pressed("KeyX") && !n && this.watchDrone(),
      i.pressed("KeyJ") && !n && this.callJeep(),
      i.pressed("KeyL") && !n && (this.ax && this.ax.onPlatformNow() ? this.ax.keyPress() : this.world.lift.keyPress()));
     for (let c = 1; c <= 6; c++)
      (i.pressed("Digit" + c) || i.pressed("Numpad" + c)) && this.mission && this.slots[c - 1] && this.tryFire([this.slots[c - 1]]);
    }
    let o = this.driving,
     a = !s && !n;
    if (
     (o && a
      ? ((o.input.throttle = (i.down("KeyW") ? 1 : 0) - (i.down("KeyS") ? 1 : 0)),
        (o.input.steer = (i.down("KeyA") ? 1 : 0) - (i.down("KeyD") ? 1 : 0)),
        (o.input.hand = i.down("Space")))
      : o && ((o.input.throttle = 0), (o.input.steer = 0)),
     o && (this.world.lift.locks(o) || (this.ax && this.ax.locks(o))) && ((o.input.throttle = 0), (o.input.steer = 0), (o.input.hand = !0)),
     this.driveAuto(t),
     !o)
    ) {
     let c = a
      ? { x: (i.down("KeyD") ? 1 : 0) - (i.down("KeyA") ? 1 : 0), z: (i.down("KeyW") ? 1 : 0) - (i.down("KeyS") ? 1 : 0) }
      : { x: 0, z: 0 };
     ((this.ax && this.ax.busy) || this.player.update(t, c, i.down("ShiftLeft") || i.down("ShiftRight"), this.cam.yaw, this.world, this.vehicles),
      this.player.speed > 1.2 &&
       ((this.stepT -= t),
       this.stepT <= 0 && ((this.stepT = this.player.speed > 5 ? 0.3 : 0.46), this.audio.footstep(this.player.speed > 5))));
    }
    this.world.lift.update(t);
    this.ax && this.ax.update(t);
    for (let c of this.vehicles) c.update(t, this.world);
    o=this.driving;
    o && ((this.player.pos.x = o.pos.x), (this.player.pos.z = o.pos.z), (this.player.y = o.y));
    for (let c of this.vehicles)
     if (!(!c.occupied && !c.auto)) {
      for (let h of this.vehicles)
       if (c !== h)
        for (let d of c.circles())
         for (let p of h.circles()) {
          let f = d.x - p.x,
           u = d.z - p.z,
           x = Math.hypot(f, u),
           m = d.r + p.r;
          if (x < m && x > 0.001) {
           let g = (m - x) * 0.5;
           ((c.pos.x += (f / x) * g), (c.pos.z += (u / x) * g), (c.speed *= 0.9));
          }
         }
     }
    for (let c of [this.player.pos, ...this.vehicles.map((h) => h.pos)])
     ((c.x = Dt(c.x, -(this.worldLimit || 11e3), this.worldLimit || 11e3)),
      (c.z = Dt(c.z, -(this.worldLimit || 11e3), this.worldLimit || 11e3)));
    if (
     (this.uiMode === "console" && (i.pressed("KeyE") ? this.closeConsole() : this.updateConsole(t)),
     (this.act = null),
     !s && !n && this.mode === "play" && ((this.act = this.interaction()), i.pressed("KeyE") && this.act && this.act.fn && this.act.fn()),
     this.countdown)
    ) {
     let c = this.countdown;
     c.t -= t;
     let h = null;
     for (let d of c.slots) Math.hypot(this.player.pos.x - d.v.pos.x, this.player.pos.z - d.v.pos.z) < T0 && (h = d);
     if (h)
      this.abortCountdown(
       "شلیک لغو شد: وارد منطقهٔ خطر شدی!",
      );
     else {
      let d = Math.ceil(c.t);
      if (
       (d !== c.last && ((c.last = d), d > 0 && this.audio.count(d)),
       this.ui.countdown(Math.max(0, d), "شلیک در…"),
       c.t <= 0)
      ) {
       let p = c.slots;
       ((this.countdown = null), this.audio.siren(!1), this.ui.countdown(null), this.audio.count(0), this.fireList(p, c.manual));
      }
     }
    }
    for (let c of this.flights) c.update(e);
    (this.defense.update(e, this.flights),
     this.ai.update(e),
     this.targets.update(e),
     this.updateCinematic(t),
     (this.inside = Xe(this.inside, this.world.insideFactor(this.camera.position), 8, t)));
    let l = [];
    o || l.push({ x: this.player.pos.x, z: this.player.pos.z, y: this.player.y });
    for (let c of this.vehicles) (c.occupied || c.auto) && l.push({ x: c.pos.x, z: c.pos.z, y: c.y });
    (this.world.update(t, l, this.camera.position, this.inside),
     this.fx.update(e, this.camera.position, this.inside),
     this.updateCamera(t),
     this.updateSound(t));
   }
   updateCamera(t) {
    if(boardingCamera(this,t))return
    if (this.ax && this.ax.cctv && this.ax.cctv.active) return this.ax.cctv.camera(t);
    let e = this.driving,
     i = this.cam;
    if (this.uiMode === "console" && this.consoleSlot) {
     let s = this.consoleSlot,
      o = s.v,
      a = o.consoleObj.pos,
      l = o.missileBase(),
      c = o.missileAxis(),
      h = l.clone().addScaledVector(c, 4.5),
      d = new de(a.x - o.pos.x, 0, a.z - o.pos.z).normalize(),
      p = new de(a.x, 0, a.z).addScaledVector(d, 5.5);
     ((p.x += -d.z * 2.5),
      (p.z += d.x * 2.5),
      (p.y = Math.max(ji(p.x, p.z) + 2.4, 2.4)),
      (this.cons = this.cons || { pos: new de(), look: new de(), fov: 52 }),
      this.cons.pos.lerp(p, 1 - Math.exp(-4 * t)),
      this.cons.look.lerp(h, 1 - Math.exp(-6 * t)),
      (i.manual = this.cons),
      (this.cons.fov = 52),
      i.update(t, this.input, this.player.pos, {}));
     return;
    }
    if (this.cin && !this.cin.skip) {
     i.update(t, this.input, this.player.pos, {});
     return;
    }
    ((this.cons = null), this.cam.manual && !this.cin && (i.manual = null));
    let n = this.player;
    if (e) {
     let s = e.kind === "tel";
     const tight=s&&Math.abs(e.pos.x)<7&&e.y<.1?Ue(-249,-211,e.pos.z)*(1-Ue(-75,-47,e.pos.z)):0
     i.update(
      t,
      this.input,
      { x: e.pos.x, y: e.y, z: e.pos.z },
      { followHeading: e.heading, followPitch: .2-.157*tight, dist: s ? 15.5-tight*2.5 : 7.5, height: s ? 3.4-.35*tight : 1.9, fov: 60 + Math.abs(e.speed) * 0.35 },
     );
    } else
     i.update(
      t,
      this.input,
      { x: n.pos.x, y: n.y, z: n.pos.z },
      {foot:true,fov:56+Dt(n.speed-3,0,5)*1.6},
     );
   }
   updateSound(t) {
    if (((this.audioT = (this.audioT || 0) + t), this.audioT < 0.12)) return;
    this.audioT = 0;
    let e = this._droneNear;
    ((this._droneNear = null), this.audio.droneLevel(e ? e.d : 1e9, e ? e.v : 0), this.audio.setAmbient(this.inside));
    let i = this.driving;
    i && this.audio.engine(!0, Dt(Math.abs(i.speed) / i.p.maxSpeed, 0, 1), i.kind === "tel");
   }
   updateUI(t) {
    document.body.classList.toggle("boarding",!!this.ax?.busy)
    document.body.classList.toggle("liftoff",!!this.cin&&!this.cin.skip&&this.camFlight?.kind==="missile"&&this.camFlight.t<4.67)
    document.body.classList.toggle("task",!!this.mission)
    document.body.classList.toggle("remote",!!(this.cin||this.ax?.cctv?.active))
    let e = this.ui,
     i = this.objective();
    if (
     (e.setObjective(i.label, i.text, (this.mission, ah), i.step),
     e.setPrompt(this.act ? this.act.text : null),
     e.setSpeed(this.driving ? this.driving.speed * 3.6 : null),
     e.setHint(
      this.driving
       ? '<span class="ltr"><kbd>W</kbd><kbd>S</kbd></span> گاز/ترمز \xB7 <span class="ltr"><kbd>A</kbd><kbd>D</kbd></span> فرمان \xB7 <kbd>Space</kbd> ترمز دستی<br><kbd>E</kbd> پیاده شدن \xB7 <kbd>M</kbd> نقشه \xB7 <kbd>K</kbd> دوربین پایگاه دشمن'
       : '<span class="ltr"><kbd>WASD</kbd></span> حرکت \xB7 <kbd>Shift</kbd> دویدن \xB7 <kbd>E</kbd> تعامل<br><kbd>F</kbd> شلیک \xB7 <kbd>G</kbd> هوش مصنوعی شلیک \xB7 <kbd>Tab</kbd> ماموریت \xB7 <kbd>J</kbd> جیپ \xB7 <kbd>V</kbd> دوربین \xB7 <kbd>M</kbd> نقشه<br><kbd>K</kbd> دوربین پایگاه دشمن \xB7 <kbd>N</kbd> تعویض پرواز' +
          (this.sandbox
           ? "<br><kbd>B</kbd> تنظیمات تمرین \xB7 <kbd>[</kbd><kbd>]</kbd> ساعت"
           : ""),
     ),
     (this.missionTick = (this.missionTick || 0) + t),
     this.missionTick > 0.3)
    ) {
     this.missionTick = 0;
     let l;
     this.mission
      ? (l =
         `<h3>${this.mission.title}</h3>` +
         (this.missionFull
          ? this.slots
             .map((h) => {
              let d = h.def.free
               ? "میدان تیر آزاد"
               : this.targets.byId.get(h.def.target).name;
              return `<div class="row"><b>${h.drone ? "پهپاد" : "لانچر"} ${ct(h.i + 1)}</b> \xB7 ${h.drone ? `شاهد ۱۳۶ \xD7${ct(h.count)}` : Hi[h.def.type].name}<span class="chip ${XE[h.stage]}">${WE[h.stage]}</span><span class="det"><br>هدف: ${d}<br><span class="coord">${h.def.free ? (h.aim ? `E ${Math.round(mi + h.aim.x)} \xB7 N ${Math.round(mi - h.aim.z)}` : "مختصات: دلخواه") : `E ${h.coords.E} \xB7 N ${h.coords.N}`}</span></span></div>`;
             })
             .join("")
          : '<div class="sm">[Tab] نمایش جزئیات</div>'))
      : (l =
         '<h3>بدون ماموریت</h3><div class="sm">به میز ماموریت در مرکز فرماندهی برو.</div>');
     let c = this.flights.some((h) => !h.done);
     (l !== this.missionHtml || c !== this.missionFl) &&
      ((this.missionHtml = l), (this.missionFl = c), e.setMission(l, !this.missionFull, c));
    }
    let n = this.camFlight || this.flights.find((l) => !l.done),
     s = this.flights.filter((l) => !l.done);
    if (n && s.length) {
     let l = n.kind === "drone",
      c = l
       ? {
          ignite: "اشتعال بطری JATO",
          boost: "شتاب‌گیری با JATO",
          climb: "صعود به ارتفاع کروز",
          cruise: "کروز کم‌ارتفاع",
          dive: "شیرجهٔ انتحاری",
         }[n.phase] || "برخورد"
       : n.phase === "ignite"
         ? "روشن‌شدن موتور"
         : n.phase === "boost"
           ? "صعود با بوستر"
           : n.phase === "dive"
             ? "شیرجهٔ پایانی"
             : n.phase === "cluster"
               ? "پخش زیرمهمات"
               : n.fate === "intercepted"
                 ? "رهگیری شد"
                 : "برخورد",
      h = {
       text: "ایمن — رادار نمی‌بیند",
       kind: "ok",
      };
     (n.threat
      ? (h = n.threat.interceptors
         ? { text: `${ct(n.threat.interceptors)} رهگیر در پرواز`, kind: "bad" }
         : { text: "ردیابی توسط رادار", kind: "warn" })
      : this.defense.covering(n.target.x, n.target.z).length &&
        (h = {
         text: "منطقهٔ تحت پوشش پدافند",
         kind: "warn",
        }),
      e.setFlight({
       phase: c,
       alt: n.pos.y,
       v: n.v,
       dist: n.remaining,
       t: n.t,
       threat: h,
       title: this.flightName(n),
       eta: n.eta,
       drone: l,
      }));
    } else e.setFlight(null);
    {
     let l = [],
      c = s.filter((f) => f.kind === "drone");
     for (let f of s)
      f.kind !== "drone" &&
       l.push({ t: this.flightName(f), eta: f.eta, kind: f.threat && f.threat.interceptors ? "bad" : f.threat ? "warn" : "" });
     c.length &&
      l.push({
       t: `پهپاد \xD7 ${ct(c.length)}`,
       eta: Math.min(...c.map((f) => f.eta)),
       eta2: Math.max(...c.map((f) => f.eta)),
       kind: c.some((f) => f.threat) ? "warn" : "",
      });
     let h = null,
      d = this.slots.filter((f) => !f.drone && f.armed && !f.fired);
     if (c.length && d.length) {
      let f = c.reduce((m, g) => m + g.eta, 0) / c.length,
       u = this.estimateEta(d[0]) + 3.2,
       x = f - u;
      h =
       x > 4
        ? {
           text: `⏳ حدود ${ct(Math.round(x))} ثانیه صبر کن، بعد موشک را شلیک کن`,
           kind: "warn",
          }
        : x >= -4
          ? {
             text:
              "✔ همین حالا شلیک کن — پهپادها و موشک هم‌زمان می‌رسند",
             kind: "good",
            }
          : {
             text:
              "⚠ دیر شد: پهپادها زودتر از موشک می‌رسند",
             kind: "bad",
            };
     }
     let p = this.ai.hud();
     (p && (h = null), e.setFlights(l, h, this.timeWarp > 1 ? this.timeWarp : 0, p));
    }
    let o = null;
    for (let l of this.flights)
     if (!l.done && l.threat) {
      let c = l.threat.interceptors;
      if (c) {
       o = { text: `⚠ ${ct(c)} رهگیر به سمت ${this.flightName(l)}!`, kind: "bad" };
       break;
      }
      o = o || {
       text: `⚠ رادار دشمن ${this.flightName(l)} را ردیابی می‌کند`,
       kind: "warn",
      };
     }
    (!o && this.threatMsg && this.t < this.threatMsg.until && (o = this.threatMsg), e.setThreat(o ? o.text : null, o ? o.kind : "warn"));
    let a = null;
    if (!this.countdown && !this.uiMode)
     for (let l of this.slots)
      l.armed &&
       !l.fired &&
       !this.driving &&
       Math.hypot(this.player.pos.x - l.v.pos.x, this.player.pos.z - l.v.pos.z) < T0 &&
       (a =
        "منطقهٔ خطر! از لانچر آماده دور شو");
    (e.setDanger(a), this.updateMarks(i), this.mapT+=t, this.mapT>=.034 && (this.mapT=0,this.drawMap(i)));
   }
   updateMarks(t) {
    let e = [],
     i = innerWidth,
     n = innerHeight,
     s = (o, a, l, c) => {
      let h = o.clone().project(this.camera),
       d = (h.x * 0.5 + 0.5) * i,
       p = (-h.y * 0.5 + 0.5) * n;
      (h.z > 1 && ((d = i - d), (p = n - p)),
       (d = Dt(d, 60, i - 60)),
       (p = Dt(p, 150, n - 150)),
       e.push({ x: d, y: p, label: a, sub: l, color: c }));
     };
    if (t.pos && !this.cin && this.uiMode !== "console") {
     let o = Math.hypot(this.camera.position.x - t.pos.x, this.camera.position.z - t.pos.z);
     if(o>16)s(t.pos, t.mark || "هدف", `${ct(Math.round(o))} متر`, "#ffb02e");
    }
    if (!this.cin && this.uiMode !== "console") {
     for (let o of this.slots)
      if (o.armed && !o.fired) {
       let a = Math.hypot(this.player.pos.x - o.v.pos.x, this.player.pos.z - o.v.pos.z);
       s(
        new de(o.v.pos.x, o.v.y + 12, o.v.pos.z),
        `لانچر ${ct(o.i + 1)} آماده`,
        `${ct(Math.round(a))} متر`,
        a >= Gc ? "#5dff9a" : "#ff4a3a",
       );
      }
    }
    this.ui.setMarkers(e);
   }
   drawMap(t){if(!this.patrol&&!this.uiMode&&!this.cin)minimap(this,t)}
   frame(t) {
    let e = Math.min(t, 0.05);
    if (
     ((this.frameAcc += t),
     this.frameN++,
     this.mode === "play"
      ? (this.simulate(e), this.updateUI(e), this.bigmap.isOpen && this.bigmap.draw(e), this.input.endFrame())
      : this.mode === "paused" && this.input.endFrame(),
     this.mode === "play" &&
      !this.todFrozen &&
      (this.tod = (this.tod + e * this.todRate * (this.flights.length ? this.warpFactor() : 1)) % 24),
     Math.abs(this.tod - this._todSet) > 0.004 || this._todSet === void 0)
    ) {
     ((this._todSet = this.tod),
      this.env.setTime(this.tod),
      (this.fx.dayK = this.env.dayK),
      this.lamps && this.lamps.update(this.env.lampK, 0));
     let s = this.env.sunElev;
     this.ui.setClock(
      this.tod,
      s < -6 ? "شب" : s < 9 ? (this.tod > 12 ? "غروب" : "طلوع") : "روز",
     );
    }
    this.patrol?.update(performance.now())
    this.focusFor();
    const cp=this.camera.position;
    const covered=this.inside>.975&&cp.z<-146&&cp.z>-460&&Math.abs(cp.x)<33
    this.world.surface.root.visible=!covered
    this.world.under.group.visible=cp.z<66&&cp.z>-490&&Math.abs(cp.x)<100&&cp.y<26
    for(const v of this.vehicles)v.group.visible=v.group.position.distanceToSquared(cp)<1000*1000&&(v.y>-7||cp.y<5&&Math.abs(cp.x)<58)&&(!covered||v.y<0)&&!(cp.z<-368&&v.pos.z>-352)
    if(covered)this.inside=1;

    for(const npc of this.npcs){
      npc.group.visible=npc.group.position.distanceToSquared(this.camera.position)<7500
      if(npc.group.visible)npc.animate(e,0,.5)
    }
    let i = this.focusA,
     n = this.camera.position;
    if (
     ((this.terrain.group.visible = !(this.inside > 0.99 && (n.z < Pi.z1 || Math.abs(n.x) > 8))),
     this.env.update(i, this.inside, e),
     this.grounding(),
     this.terrain.group.visible && this.terrain.update(this.focusList, this.q.budget),
     (this.post.underground = this.inside || 0),
     this.post.update(e),
     this.auto && this.mode === "play" && ((this.adaptT += t), this.adaptT > 1.5))
    ) {
     let s = this.frameAcc / Math.max(1, this.frameN),
      o = this.pr;
     (s > 0.026 && o > 0.7
      ? (this.pr = Math.max(0.7, o - 0.1))
      : s < 0.0165 && o < this.prMax && (this.pr = Math.min(this.prMax, o + 0.05)),
      s > 0.034 && o <= 0.5 && this.post.level > 0
       ? (this.post.setLevel(this.post.level - 1), (this.postGood = 0))
       : s < 0.0125 && o >= this.prMax && this.post.level < 2
         ? ++this.postGood >= 3 && (this.post.setLevel(this.post.level + 1), (this.post.bloomI = .185), (this.postGood = 0))
         : (this.postGood = 0),
      this.pr !== o && (this.renderer.setPixelRatio(this.pr), this.renderer.setSize(innerWidth, innerHeight, !1), this.post.resize()),
      (this.frameAcc = 0),
      (this.frameN = 0),
      (this.adaptT = 0));
    }
    this.post.render()
   }
   focusFor() {
    let t = (this.focusList = this.focusList || []);
    t.length = 0;
    let e = this.camera.position;
    if ((this.focusB.copy(e), t.push(this.focusB), this.cin || this.flights.some((i) => !i.done))) {
     let i = this.camFlight || this.flights.find((n) => !n.done);
     i && (this.focusC.set(i.target.x, i.target.y, i.target.z), t.push(this.focusC));
    }
    this.cam.manual && this.cam.manual.look
     ? this.focusA.copy(this.cam.manual.look)
     : this.focusA.set(this.player.pos.x, this.player.y, this.player.pos.z);
   }
   resize() {
    ((this.camera.aspect = innerWidth / innerHeight),
     this.camera.updateProjectionMatrix(),
     this.renderer.setSize(innerWidth, innerHeight, !1),
     this.post.resize());
   }
  };
const pref=preferences()
const qualitySettings=q=>q==='auto'?{...yy.medium,pr:1,pool:4,terrainK:1.48,post:2}:q==='ultra'?{...yy.high,pr:1.2,shadowSize:3072,budget:6,terrainK:1.94}:{...(yy[q]||yy.medium)}
const mainUI=new $u(document.getElementById("ui"))
const canvas=document.getElementById('c')
const resources=Promise.all([loadCrew(),loadSurfaces(),readValley(),readHorizon(),loadStation(),loadSky(),loadMaps(),...['400','700','800'].map(weight=>document.fonts.load(weight+' 16px Vazirmatn'))])
await melty.init()
const [kit,record]=await Promise.all([loadGameplay(),book.load()])
function makeParts(){
 const parts=kit.start()
 if(kit.choices.camera.includes(pref.camera)&&parts.selected.camera!==pref.camera)parts.swap('camera',pref.camera)
 return parts
}
let session=null,starting=false
function state(){
 const g=session
 if(!g||g.mode==='boot'||g.mode==='ready')return {mode:starting?'loading':'menu',screen:starting?'loading':'menu',camera:pref.camera}
 const actor=g.driving||g.player
 const pos=actor.pos
 return {quality:g.quality,language:pref.language,mode:g.mode,screen:g.mode==='paused'?'pause':g.uiMode||'world',entry:g.entry,tripLeg:g.tripLeg||0,selected:{...g.parts.selected},time:g.t,tod:g.tod,
  player:{x:pos.x,y:actor.y,z:pos.z,heading:actor.heading,speed:actor.speed},vehicle:g.driving?.kind||null,
  camera:{x:g.camera.position.x,y:g.camera.position.y,z:g.camera.position.z,yaw:g.cam.yaw,pitch:g.cam.pitch},
  boarding:g.ax?.driver?.mode||null,pose:g.ax?.busy?g.ax.driver.amount:null,mission:g.mission?.title||null,action:g.act?.text||null,cinema:!!g.cin,
  slots:g.slots.map(v=>v.stage),flights:g.flights.filter(f=>!f.done).length,stars:{...record.best},sandbox:!!g.sandbox,
  patrol:g.patrol?.info||null,fps:g.framesPerSecond||0}
}
async function prepare(){
 mainUI.el.menu.inert=true
 mainUI.showLoading()
 mainUI.progress(.025,'آماده‌سازی پایگاه…')
 const mixer=new lf()
 mixer.init()
 if(mixer.ok){mixer.master.gain.value=0; mixer.ctx.suspend().catch(()=>{})}
 await resources
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 const q=qualitySettings(pref.q)
 const renderer=new Oc({canvas,powerPreference:'high-performance',antialias:false})
 renderer.setPixelRatio(q.pr);renderer.setSize(innerWidth,innerHeight,false)
 renderer.toneMapping=oa;renderer.toneMappingExposure=.93
 renderer.shadowMap.enabled=q.shadow;renderer.shadowMap.type=Js
 const scene=new En(),camera=new ri(56,innerWidth/innerHeight,.185,38000)
 My(q.aniso)
 const env=vy(renderer,scene,camera,q)
 Oy(env.indoorEnv)
 finishMaterials(oi,w)
 const g=session=new gf(renderer,scene,camera,q,env,mainUI,{auto:pref.q==='auto'})
 g.groundAt=oe
 g.createRemoteCar=()=>{
  const v=new rh(g,'jeep',0)
  axAttachVehicle(g.ax,v)
  if(v.ax?.drv){
   driverPose(v,1,0,0,0)
   v.ax.drv.group.visible=true
  }
  return {root:v.group,wheels:v.parts.wheels,steerWheels:v.parts.steerWheels}
 }
 g.pref=pref;g.parts=makeParts();g.quality=pref.q;g.audio=mixer
 await g.build((t,m)=>mainUI.progress(t,m))
 mainUI.progress(.97,'روشنایی دره و تونل…')
 // Prepare the active views while the illustration is still covering the canvas.
 const warm=new ii.Vector3()
 const drawView=(x,y,z,dx,dy,dz,indoor)=>{
    camera.position.set(x,y,z);camera.lookAt(dx,dy,dz)
    g.world.under.group.visible=indoor
    g.world.surface.root.visible=!indoor
    g.terrain.group.visible=!indoor
    if(!indoor)g.terrain.update([camera.position],999,true)
    env.update(warm.set(dx,dy,dz),indoor?1:0,.001)
    g.post.underground=indoor?1:0
    g.post.render()
 }
 env.setTime(16.75)
 drawView(0,5,35,0,2,170,false)
 await new Promise(requestAnimationFrame)
 drawView(0,-21,-294,0,-26,-204,true)
 await new Promise(requestAnimationFrame)
 drawView(0,-18,-218,0,-26,-310,true)
 await new Promise(requestAnimationFrame)
 addEventListener('resize',()=>g.resize())
 canvas.addEventListener('click',()=>{if(g.mode==='play'&&!g.uiMode&&!g.input.locked)g.input.lock()})
 g.tod=16.75
 g.player.place(0,-400.6,Math.PI)
 g.cam.pitch=.135
 g.cam.snap()
 g.inside=1
 g.mode='play'
 g.frame(.001)
 g.frame(.001)
 g.mode='ready'
 g.frameAcc=0;g.frameN=0;g.adaptT=0
 g.ui.showHud(false)
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 mainUI.hideLoading()
 mainUI.el.menu.inert=false
 document.querySelector('#startBtn').focus({preventScroll:true})
}
async function begin(entry){
 starting=true
 const g=session
 g.start(entry)
 g.frame(.001)
 let last=performance.now(),base=last,frames=0
 const next=now=>{
   const dt=Math.max(0,(now-last)/1000);last=now
   if(now-base>800){g.framesPerSecond=Math.round(frames*1000/(now-base));base=now;frames=0}
   frames++
   if(g.mode==='play')g.frame(dt)
   requestAnimationFrame(next)
 }
 requestAnimationFrame(next)
}
await Promise.all([firstFrame(mainUI,pref,begin,()=>session,kit),resources])
await prepare()
window.__hooks=Object.freeze({state,ready:true})
melty.ready()
mainUI.startInvite?.()
