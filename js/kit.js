/* 殴られ屋 — 立体を作るための小さな道具(形・色・看板の字) */
import * as THREE from '../vendor/three/three.module.js';
export { THREE };

const mats = {};
let NS = '';
/* 材質のなかま分け。背景を作る間は 's'(キャラと同じ色でも 別の材質にする = キャラだけに つや・ふちの光を足せる) */
export function matNS(ns) { NS = ns || ''; }
export function mat(color, opt) {
  if (color && color.isMaterial) return color;
  const key = NS + '|' + color + '|' + (opt ? JSON.stringify(opt) : '');
  if (!mats[key]) mats[key] = opt && opt.basic
    ? new THREE.MeshBasicMaterial({ color: color, transparent: !!opt.a, opacity: opt.a || 1, side: opt.ds ? THREE.DoubleSide : THREE.FrontSide })
    : new THREE.MeshLambertMaterial({ color: color, emissive: (opt && opt.glow) || 0x000000, transparent: !!(opt && opt.a), opacity: (opt && opt.a) || 1,
      side: opt && opt.ds ? THREE.DoubleSide : THREE.FrontSide });
  return mats[key];
}

/* ---------- 明かりとつや(第7弾 2026-12-27) ----------
   本物の明かりを増やすと 画面じゅうの絵が重くなるので、キャラ(と グローブ)の材質の中だけで 光を足す。
   LOOK.rim = ふちの光(色 rgb・強さ a)/ LOOK.fill = 横からの色の明かり(色×強さ)と その向き(カメラから見た向き)/
   LOOK.hit = 殴った瞬間に ぱっと光る所(カメラから見た位置 xyz・強さ w)と その色。全部の材質で共有 = 変えると すぐ全員にかかる。
   polish(材質, つや, つやの細かさ, ふちの光, てかり) = つやのない材質(ランバート)に 光の照り返しなどを足す。材質の種類は変えないので軽い */
export const LOOK = { rim: { value: new THREE.Vector4(1, 1, 1, 0) }, fill: { value: new THREE.Vector3() }, fillDir: { value: new THREE.Vector3(-0.8, 0.4, 0.4).normalize() },
  hit: { value: new THREE.Vector4(0, 0, 0, 0) }, hitC: { value: new THREE.Vector3(1, 0.9, 0.7) } };
export const QUAL = { lvl: 0 };   // 画質の段階(0 = いちばんきれい … 3 = いちばん軽い)。game.js が 遅い機械で上げる
const POLISH = `
{
  vec3 lkV = geometryViewDir;
  float lkF = pow( 1.0 - clamp( dot( normal, lkV ), 0.0, 1.0 ), 2.6 );
  vec3 lkA = diffuseColor.rgb;
  outgoingLight += uRim.rgb * ( uRim.a * uLook.z * lkF ) * ( 0.45 + 0.55 * lkA );
  outgoingLight += uFill * ( uLook.z * max( dot( normal, uFillDir ), 0.0 ) ) * lkA;
  if ( uHit.w > 0.001 ) { vec3 lkL = uHit.xyz + vViewPosition; float lkD = dot( lkL, lkL );
    outgoingLight += uHitC * ( uHit.w * uLook.z / ( 1.0 + lkD * 5.0 ) * max( dot( normal, normalize( lkL ) ), 0.0 ) ) * ( 0.35 + lkA ); }
  #if NUM_DIR_LIGHTS > 0
    vec3 lkH = normalize( directionalLights[ 0 ].direction + lkV );
    outgoingLight += directionalLights[ 0 ].color * ( uLook.x * pow( clamp( dot( normal, lkH ), 0.0, 1.0 ), uLook.y ) );
  #endif
  if ( uLook.w > 0.0 ) { vec3 lkR = reflect( - lkV, normal ); outgoingLight += vec3( uLook.w ) * ( smoothstep( 0.2, 0.62, lkR.y ) * 0.85 + 0.3 * lkF ); }
}
#include <opaque_fragment>`;
export function polish(m, spec, shin, rim, sheen) {
  if (!m || m.isMeshBasicMaterial || m.isSpriteMaterial || m.isPointsMaterial || m.isShaderMaterial || !('emissive' in m)) return m;
  const v = new THREE.Vector4(spec || 0, shin || 16, rim == null ? 1 : rim, sheen || 0);
  if (m.userData.look) { m.userData.look.value.copy(v); return m; }
  m.userData.look = { value: v };
  m.onBeforeCompile = function (sh) {
    sh.uniforms.uRim = LOOK.rim; sh.uniforms.uFill = LOOK.fill; sh.uniforms.uFillDir = LOOK.fillDir; sh.uniforms.uHit = LOOK.hit; sh.uniforms.uHitC = LOOK.hitC; sh.uniforms.uLook = m.userData.look;
    sh.fragmentShader = 'uniform vec4 uRim;\nuniform vec3 uFill;\nuniform vec3 uFillDir;\nuniform vec4 uHit;\nuniform vec3 uHitC;\nuniform vec4 uLook;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', POLISH);
  };
  m.customProgramCacheKey = function () { return 'nag-look2'; };
  m.needsUpdate = true;
  return m;
}

/* ---------- 光の小物(ぼんやり光る玉・光の筋・床の光だまり・ただよう粒) ---------- */
const STEX = {};
export function softTex(kind) {
  if (STEX[kind]) return STEX[kind];
  const t = canvasTex(kind === 'beam' ? 64 : 128, 128, function (x, w, h) {
    if (kind === 'glow' || kind === 'pool') { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(kind === 'glow' ? 0.18 : 0.35, 'rgba(255,255,255,' + (kind === 'glow' ? 0.55 : 0.7) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    else if (kind === 'dot') { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    else if (kind === 'beam') { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = 'destination-in'; const v = x.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(0,0,0,.9)'); v.addColorStop(0.7, 'rgba(0,0,0,.35)'); v.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = v; x.fillRect(0, 0, w, h); }
    else if (kind === 'ring') { const g = x.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.55, 'rgba(255,255,255,1)'); g.addColorStop(0.7, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
    else if (kind === 'streak') { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.75, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(w / 2, h / 2, w / 2, h * 0.09, 0, 0, 7); x.fill(); }
    else if (kind === 'reflect') { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; for (let i = 0; i < 9; i++) { const y = i * h / 9; x.globalAlpha = 0.5 + 0.5 * Math.sin(i * 2.3); x.fillRect(w * (0.18 + 0.1 * Math.sin(i * 1.7)), y, w * (0.64 - 0.1 * Math.sin(i * 1.7)), h / 13); } }
  });
  t.userData.shared = true; STEX[kind] = t; return t;
}
function addMat(color, a, tex, ds) {
  return new THREE.MeshBasicMaterial({ color: color, map: softTex(tex), transparent: true, opacity: a == null ? 1 : a, blending: THREE.AdditiveBlending, depthWrite: false, side: ds ? THREE.DoubleSide : THREE.FrontSide, fog: false });
}
/* ぼんやり光る玉(看板・電球のまわりの光のにじみ) */
export function glow(parent, color, p, size, a) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ color: color, map: softTex('glow'), transparent: true, opacity: a == null ? 0.8 : a, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  sp.position.set(p[0], p[1], p[2]); if (typeof size === 'number') sp.scale.set(size, size, 1); else sp.scale.set(size[0], size[1], 1); sp.renderOrder = 2; sp.userData.fx = 1; parent.add(sp); return sp;
}
/* 光の筋(木もれ日・窓から入る光・スポットライト)。w×h の板。上が明るく 下へ消える */
export function beam(parent, color, p, w, h, r, a) {
  const m = new THREE.Mesh(G.plane, addMat(color, a == null ? 0.25 : a, 'beam', true)); m.scale.set(w, h, 1); m.position.set(p[0], p[1], p[2]); if (r) m.rotation.set(r[0], r[1], r[2]);
  m.userData.ownMat = 1; m.userData.fx = 1; m.renderOrder = 2; parent.add(m); return m;
}
/* 床の光だまり・映りこみ */
export function pool(parent, color, p, s, a, tex) {
  const m = new THREE.Mesh(G.plane, addMat(color, a == null ? 0.35 : a, tex || 'pool')); m.rotation.x = -Math.PI / 2;
  if (typeof s === 'number') m.scale.set(s, s, 1); else m.scale.set(s[0], s[1], 1); m.position.set(p[0], p[1] || 0.015, p[2]); m.userData.ownMat = 1; m.userData.fx = 1; m.renderOrder = 1; parent.add(m); return m;
}
/* ただよう粒(ほこり・ほたる・紙ふぶき・雨)。motes(親, {n, box:[x0,x1,y0,y1,z0,z1], color, size, v:[vx,vy,vz], wob, tw(またたき), add}) → .update(T, dt) */
export function motes(parent, o) {
  const n = Math.round((o.n || 40) * (QUAL.lvl >= 2 ? 0.5 : 1)), b = o.box, pos = new Float32Array(n * 3), seed = [];
  for (let i = 0; i < n; i++) { const r = function (k) { const x = Math.sin((i + 1) * 91.7 + k * 13.1 + (o.seed || 0)) * 43758.55; return x - Math.floor(x); };
    pos[i * 3] = b[0] + r(1) * (b[1] - b[0]); pos[i * 3 + 1] = b[2] + r(2) * (b[3] - b[2]); pos[i * 3 + 2] = b[4] + r(3) * (b[5] - b[4]); seed.push(r(4) * 6.283, 0.6 + r(5) * 0.8); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: o.color || 0xffffff, size: o.size || 0.05, map: softTex(o.tex || 'dot'), transparent: true, opacity: o.a == null ? 0.8 : o.a, depthWrite: false,
    blending: o.add === false ? THREE.NormalBlending : THREE.AdditiveBlending, sizeAttenuation: true });
  const pts = new THREE.Points(geo, m); pts.frustumCulled = false; pts.renderOrder = 3; parent.add(pts);
  const v = o.v || [0, 0.05, 0], wob = o.wob == null ? 0.15 : o.wob;
  pts.update = function (T, dt) {
    pts.visible = QUAL.lvl < 3; if (!pts.visible || !dt) return;
    for (let i = 0; i < n; i++) { const k = i * 3, ph = seed[i * 2], sp = seed[i * 2 + 1];
      pos[k] += (v[0] * sp + Math.sin(T * 0.7 * sp + ph) * wob) * dt; pos[k + 1] += (v[1] * sp + Math.cos(T * 0.9 * sp + ph) * wob * 0.6) * dt; pos[k + 2] += v[2] * sp * dt;
      if (pos[k + 1] > b[3]) pos[k + 1] = b[2]; else if (pos[k + 1] < b[2]) pos[k + 1] = b[3];
      if (pos[k] > b[1]) pos[k] = b[0]; else if (pos[k] < b[0]) pos[k] = b[1];
      if (pos[k + 2] > b[5]) pos[k + 2] = b[4]; else if (pos[k + 2] < b[4]) pos[k + 2] = b[5]; }
    geo.attributes.position.needsUpdate = true;
    if (o.tw) m.opacity = (o.a == null ? 0.8 : o.a) * (0.75 + 0.25 * Math.sin(T * o.tw));
  };
  return pts;
}

/* 動かない形を 色ごとに 1つにまとめる(描く回数が へって 軽くなる)。userData.dyn がついた物と その中身は まとめない */
export function bake(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), buckets = new Map(), m4 = new THREE.Matrix4(), n3 = new THREE.Matrix3(), v = new THREE.Vector3();
  (function walk(o) {
    if (o !== root && o.userData.dyn) return;
    if (o.isMesh && !Array.isArray(o.material) && !o.material.transparent && !o.userData.tex && !o.userData.ownMat && o.geometry.index && o.geometry.attributes.uv && o.geometry.attributes.normal) {
      const k = o.material.uuid; if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(o);
    }
    for (let i = 0; i < o.children.length; i++) walk(o.children[i]);
  })(root);
  let merged = 0;
  buckets.forEach(function (list) {
    if (list.length < 2) return;
    let nv = 0, ni = 0; list.forEach(function (o) { nv += o.geometry.attributes.position.count; ni += o.geometry.index.count; });
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    let ov = 0, oi = 0;
    list.forEach(function (o) {
      const g = o.geometry, gp = g.attributes.position, gn = g.attributes.normal, gu = g.attributes.uv, gi = g.index;
      m4.multiplyMatrices(inv, o.matrixWorld); n3.getNormalMatrix(m4);
      for (let i = 0; i < gp.count; i++) {
        v.fromBufferAttribute(gp, i).applyMatrix4(m4); P[(ov + i) * 3] = v.x; P[(ov + i) * 3 + 1] = v.y; P[(ov + i) * 3 + 2] = v.z;
        v.fromBufferAttribute(gn, i).applyMatrix3(n3).normalize(); N[(ov + i) * 3] = v.x; N[(ov + i) * 3 + 1] = v.y; N[(ov + i) * 3 + 2] = v.z;
        U[(ov + i) * 2] = gu.getX(i); U[(ov + i) * 2 + 1] = gu.getY(i);
      }
      for (let i = 0; i < gi.count; i++) I[oi + i] = gi.getX(i) + ov;
      ov += gp.count; oi += gi.count;
      o.parent.remove(o); if (!g.userData.shared) g.dispose();
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(U, 2)); geo.setIndex(new THREE.BufferAttribute(I, 1));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, list[0].material); mesh.matrixAutoUpdate = false; mesh.updateMatrix(); mesh.userData.baked = 1; root.add(mesh); merged += list.length;
  });
  return merged;
}

export const G = {
  sph: new THREE.SphereGeometry(1, 22, 16),
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 16),
  cone: new THREE.ConeGeometry(1, 1, 16),
  tor: new THREE.TorusGeometry(1, 0.22, 8, 20),
  plane: new THREE.PlaneGeometry(1, 1),
  circ: new THREE.CircleGeometry(1, 24),
  head: new THREE.SphereGeometry(1, 32, 24).rotateY(-Math.PI / 2)   // 顔の絵のまん中が 正面(+Z)に来る
};
Object.keys(G).forEach(function (k) { G[k].userData.shared = true; });

/* 形を1つ足す。add(親, 形, 色, [x,y,z], [sx,sy,sz], [rx,ry,rz]) */
export function add(parent, geo, color, p, s, r, opt) {
  const m = new THREE.Mesh(geo, mat(color, opt));
  if (p) m.position.set(p[0], p[1], p[2]);
  if (s) { if (typeof s === 'number') m.scale.setScalar(s); else m.scale.set(s[0], s[1], s[2]); }
  if (r) m.rotation.set(r[0], r[1], r[2]);
  parent.add(m);
  return m;
}
export function grp(parent, x, y, z) {
  const g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); if (parent) parent.add(g); return g;
}

export const JF = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic UI","Meiryo","Noto Sans JP",system-ui,sans-serif';

export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
/* 字の看板。sign(親, '字', {w,h(メートル), bg, fg, p, r, glow}) */
export function sign(parent, text, o) {
  o = o || {};
  const W = o.w || 1, H = o.h || 0.4, px = 256, py = Math.max(32, Math.round(px * H / W));
  const lines = String(text).split('\n');
  const t = canvasTex(px, py, function (x) {
    x.fillStyle = o.bg || '#fff'; x.fillRect(0, 0, px, py);
    if (o.border) { x.strokeStyle = o.border; x.lineWidth = 8; x.strokeRect(4, 4, px - 8, py - 8); }
    x.fillStyle = o.fg || '#111'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let fs = Math.min(py / lines.length * 0.72, px / Math.max.apply(null, lines.map(function (l) { return l.length; })) * 0.92);
    x.font = '900 ' + fs + 'px ' + JF;
    lines.forEach(function (l, i) { x.fillText(l, px / 2, py * (i + 0.5) / lines.length + fs * 0.04); });
  });
  const m = new THREE.Mesh(G.plane, o.glow
    ? new THREE.MeshBasicMaterial({ map: t })
    : new THREE.MeshLambertMaterial({ map: t }));
  m.scale.set(W, H, 1);
  if (o.p) m.position.set(o.p[0], o.p[1], o.p[2]);
  if (o.r) m.rotation.set(o.r[0], o.r[1], o.r[2]);
  m.userData.tex = t;
  parent.add(m);
  return m;
}
/* 模様つきの板(床・壁) */
export function patPlane(parent, w, h, rep, draw, p, r, basic) {
  const t = canvasTex(128, 128, draw);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]);
  const m = new THREE.Mesh(G.plane, basic ? new THREE.MeshBasicMaterial({ map: t }) : new THREE.MeshLambertMaterial({ map: t }));
  m.scale.set(w, h, 1);
  if (p) m.position.set(p[0], p[1], p[2]);
  if (r) m.rotation.set(r[0], r[1], r[2]);
  m.userData.tex = t;
  parent.add(m);
  return m;
}
/* 片づけ(その場で作った形と絵だけ捨てる。共通の形は残す) */
export function dispose(obj) {
  obj.traverse(function (o) {
    if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
    if (o.userData && o.userData.tex) { o.userData.tex.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }
    if ((o.isSprite || o.isPoints || o.userData.ownMat) && o.material) o.material.dispose();
    if (o.isPoints && o.geometry) o.geometry.dispose();
  });
  if (obj.parent) obj.parent.remove(obj);
}
export const clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
export const lerp = function (a, b, t) { return a + (b - a) * t; };
export const ease = {
  out: function (t) { return 1 - (1 - t) * (1 - t); },
  out3: function (t) { return 1 - Math.pow(1 - t, 3); },
  in2: function (t) { return t * t; },
  io: function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; },
  bounce: function (t) { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375; return n * (t -= 2.625 / d) * t + 0.984375; }
};
/* k が a〜b の間を 0〜1 に */
export function seg(k, a, b) { return clamp((k - a) / (b - a), 0, 1); }
