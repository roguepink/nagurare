/* 殴られ屋 — 10か所の背景。相手は (0,0,0) に立ち、こちらは +Z 側から見る */
import { THREE, G, add as add0, grp, sign, patPlane, mat, canvasTex, matNS, bake, polish, glow, beam, pool, motes, softTex } from './kit.js';
// 小さい玉(電球・ポップコーンなど)は 粗い玉で作る(見た目は同じで 三角が 1/4)
const LO = new THREE.SphereGeometry(1, 10, 8); LO.userData.shared = true;
function add(p, geo, c, pos, sc, r, o) {
  if (geo === G.sph && sc != null && (typeof sc === 'number' ? sc : Math.max(sc[0], sc[1], sc[2])) <= 0.1) geo = LO;
  return add0(p, geo, c, pos, sc, r, o);
}
const PI = Math.PI;
function tools(g) {
  return {
    B: function (c, p, s, r, o) { return add(g, G.box, c, p, s, r, o); },
    C: function (c, p, s, r, o) { return add(g, G.cyl, c, p, s, r, o); },
    S: function (c, p, s, r, o) { return add(g, G.sph, c, p, s, r, o); },
    K: function (c, p, s, r, o) { return add(g, G.cone, c, p, s, r, o); },
    floor: function (draw, rep) { return patPlane(g, 40, 40, rep || [40, 40], draw, [0, 0, -8], [-PI / 2, 0, 0]); }
  };
}
function vtext(s) { return s.split('').join('\n'); }
function dyn(o) { o.userData.dyn = 1; return o; }   // 動く物の しるし(まとめない)
/* 光る絵の板(木もれ日の光の模様など)。足し算で明るくする */
function lightPic(g, cw, ch, draw, p, s, r) {
  const t = canvasTex(cw, ch, draw), m = new THREE.Mesh(G.plane, new THREE.MeshBasicMaterial({ map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  m.scale.set(s[0], s[1], 1); m.position.set(p[0], p[1], p[2]); if (r) m.rotation.set(r[0], r[1], r[2]); m.userData.tex = t; m.userData.fx = 1; m.renderOrder = 1; g.add(m); return m;
}
/* つり下げの電球(コード・かさ・光のにじみ・床の光だまり) */
function pendant(g, t, x, y, z, shade, light, len) {
  t.C(0x2a2a2a, [x, y + (len || 0.7) / 2, z], [0.01, len || 0.7, 0.01]);
  t.K(shade, [x, y, z], [0.32, 0.26, 0.32]); t.S(light, [x, y - 0.13, z], [0.09, 0.07, 0.09], null, { basic: 1 });
  glow(g, light, [x, y - 0.16, z + 0.02], 1.1, 0.5); pool(g, light, [x, 0.016, z + 0.3], [2.4, 2.0], 0.2);
}
function rnd(i) { const x = Math.sin(i * 127.1 + 3.3) * 43758.5453; return x - Math.floor(x); }

const S = {};

/* 1. ラーメン屋 */
S.shokudo = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#b98c5e'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#e9d6b0'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); });
  t.B(0xf3e6c8, [0, 2, -4.2], [16, 4.4, 0.1]); t.B(0x7a4a26, [0, 0.5, -4.1], [16, 1, 0.12]);
  t.B(0x8a5a2e, [0, 0.52, -2.5], [9, 1.04, 0.6]); t.B(0xb5793d, [0, 1.06, -2.45], [9.1, 0.06, 0.75]);
  [-2.9, -2.1, -1.3, 1.3, 2.1, 2.9].forEach(function (x) { t.C(0x555555, [x, 0.3, -1.85], [0.03, 0.6, 0.03]); t.C(0xc62828, [x, 0.62, -1.85], [0.19, 0.07, 0.19]); });
  [-1.7, 1.2, 2.4].forEach(function (x, i) { t.C(0xffffff, [x, 1.15, -2.4], [0.17, 0.12, 0.17]); t.C(i == 1 ? 0xd8a24a : 0xe8c37a, [x, 1.2, -2.4], [0.15, 0.03, 0.15]); t.S(0xff8a80, [x + 0.05, 1.23, -2.4], [0.05, 0.015, 0.05]); });
  t.C(0xb0bec5, [-0.9, 1.32, -3.5], [0.28, 0.45, 0.28]); t.C(0xb0bec5, [0.9, 1.26, -3.5], [0.22, 0.34, 0.22]); t.B(0x9e9e9e, [0, 0.55, -3.5], [5, 1.1, 0.7]);
  for (let i = 0; i < 7; i++) t.B(i % 2 ? 0xc62828 : 0xb71c1c, [-1.8 + i * 0.6, 2.42, -2.2], [0.56, 0.5, 0.02]);
  t.C(0x5a3a1a, [0, 2.7, -2.2], [0.025, 4.6, 0.025], [0, 0, PI / 2]);
  sign(g, 'ら ー め ん', { w: 2.2, h: 0.34, bg: '#b71c1c', fg: '#fff', p: [0, 2.42, -2.18] });
  ['しょうゆ', 'みそ', 'とんこつ', 'ギョーザ', 'チャーハン', 'ビール'].forEach(function (m, i) { sign(g, vtext(m), { w: 0.24, h: 0.9, bg: '#fff8e1', fg: i == 3 ? '#c62828' : '#222', p: [-2.3 + i * 0.5 + (i > 2 ? 2.1 : 0), 3.25, -4.12] }); });
  for (const s of [-1, 1]) { t.S(0xff5a3a, [s * 1.45, 2.45, -1.2], [0.2, 0.26, 0.2], null, { glow: 0xcc2200 }); t.B(0x222222, [s * 1.45, 2.74, -1.2], [0.14, 0.04, 0.14]); t.B(0x222222, [s * 1.45, 2.17, -1.2], [0.14, 0.04, 0.14]); }
  const steam = []; for (let i = 0; i < 5; i++) steam.push(t.S(0xffffff, [-0.9 + rnd(i) * 0.2, 1.7, -3.5], 0.1, null, { a: 0.35 }));
  // 第7弾: つり下げの電球・ちょうちんの光・棚の小物・天井のはり・招き猫・ただよう湯気とほこり
  steam.forEach(dyn);
  polish(mat(0xb5793d), 0.3, 40, 0); polish(mat(0xb0bec5), 0.5, 50, 0);
  [-2.3, 0, 2.3].forEach(function (x) { pendant(g, t, x, 3.05, -2.9, 0x8a2a1a, 0xffc070, 0.9); });
  for (const s of [-1, 1]) glow(g, 0xff6a3a, [s * 1.45, 2.45, -1.15], 1.0, 0.55);
  for (let i = -3; i <= 3; i++) t.B(0x5a3a1e, [i * 1.6, 4.15, -2.2], [0.22, 0.22, 4.4]);
  t.B(0x5a3a1e, [0, 4.0, -4.0], [16, 0.25, 0.25]);
  t.B(0x7a4a26, [0, 1.95, -4.05], [5.2, 0.06, 0.32]); t.B(0x7a4a26, [0, 1.55, -4.05], [5.2, 0.06, 0.32]);
  for (let i = 0; i < 9; i++) { const x = -2.3 + i * 0.58; if (i % 3 === 1) { for (let k = 0; k < 3; k++) t.C(0xffffff, [x, 1.62 + k * 0.07, -4.0], [0.16 - k * 0.012, 0.06, 0.16 - k * 0.012]); }
    else { t.C([0x4a2a14, 0xc62828, 0x2e7d32][i % 3], [x, 2.12, -4.0], [0.06, 0.28, 0.06]); t.C(0xffd54f, [x, 2.3, -4.0], [0.035, 0.08, 0.035]); t.C(0xffffff, [x + 0.15, 1.72, -4.0], [0.07, 0.25, 0.07]); } }
  const neko = grp(g, 2.75, 1.09, -2.45); neko.rotation.y = -0.35;
  add(neko, G.sph, 0xffffff, [0, 0.12, 0], [0.12, 0.13, 0.1]); add(neko, G.sph, 0xffffff, [0, 0.3, 0.01], 0.1); for (const s of [-1, 1]) add(neko, G.cone, 0xffffff, [s * 0.06, 0.4, 0], [0.035, 0.06, 0.03]);
  add(neko, G.cyl, 0xc62828, [0, 0.215, 0], [0.085, 0.02, 0.085]); add(neko, G.sph, 0xffd54f, [0, 0.2, 0.08], 0.02); add(neko, G.sph, 0xffffff, [0.11, 0.33, 0.03], [0.04, 0.07, 0.04]);
  const dust = motes(g, { n: 34, box: [-3, 3, 0.4, 3.4, -3.6, -0.6], color: 0xffe2b0, size: 0.035, a: 0.55, v: [0.02, 0.03, 0], wob: 0.12 });
  return { bake: true, look: { rim: [0xffd59a, 0.6], fill: [0xff9a50, 0.32, [-3, 1.6, 1]], exp: 1.04 },
    bnd: { zMin: -1.3, xMax: 1.0 }, bg: 0xf3e6c8, fog: [0xf3e6c8, 8, 30], hemi: [0xfff4e0, 0x8a6a4a, 1.2], sun: [0xfff0d8, 1.35, [1, 3, 3]],
    update: function (T, dt) { dust.update(T, dt); steam.forEach(function (s, i) { const k = (T * 0.4 + i * 0.2) % 1; s.position.y = 1.6 + k * 1.0; s.scale.setScalar(0.08 + k * 0.14); s.material.opacity = 0.35 * (1 - k); }); } };
};

/* 2. コンビニ前(夜) */
S.konbini = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#2a2d36'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#343844'; for (let i = 0; i < 40; i++) x.fillRect(rnd(i) * 128, rnd(i + 50) * 128, 3, 3); }, [20, 20]);
  t.B(0xdfe3e8, [0, 1.9, -5], [12, 3.8, 0.3]);
  t.B(0xeaf7ff, [0, 1.45, -4.82], [7.5, 2.3, 0.05], null, { basic: 1 });
  t.B(0xff8f00, [0, 3.25, -4.8], [12, 0.26, 0.1], null, { basic: 1 }); t.B(0x8e24aa, [0, 3.0, -4.8], [12, 0.2, 0.1], null, { basic: 1 }); t.B(0xffffff, [0, 3.5, -4.8], [12, 0.24, 0.1], null, { basic: 1 });
  sign(g, 'ナグマート', { w: 2.6, h: 0.5, bg: '#ffffff', fg: '#8e24aa', p: [0, 3.52, -4.7], glow: 1 });
  for (let i = 0; i < 4; i++) { t.B(0x90a4ae, [-3 + i * 2, 1.2, -5.4], [1.5, 1.7, 0.4]); for (let j = 0; j < 12; j++) t.B([0xff7043, 0xffca28, 0x66bb6a, 0x42a5f5, 0xec407a][(i + j) % 5], [-3.6 + i * 2 + (j % 6) * 0.24, 0.8 + Math.floor(j / 6) * 0.55, -5.15], [0.18, 0.3, 0.1], null, { basic: 1 }); }
  [-1.2, 1.2].forEach(function (x) { t.B(0x455a64, [x, 1.45, -4.78], [0.06, 2.3, 0.06]); });
  // 自販機
  t.B(0xc62828, [2.0, 0.95, -2.9], [0.8, 1.9, 0.6]); t.B(0xfff3e0, [2.0, 1.3, -2.59], [0.66, 0.9, 0.02], null, { basic: 1 });
  for (let i = 0; i < 8; i++) t.C([0x29b6f6, 0xffa726, 0x66bb6a, 0xef5350][i % 4], [1.76 + (i % 4) * 0.16, 1.15 + Math.floor(i / 4) * 0.36, -2.57], [0.05, 0.2, 0.05], null, { basic: 1 });
  // 街灯・ごみ箱
  t.C(0x607d8b, [-1.9, 1.9, -2.6], [0.05, 3.8, 0.05]); t.B(0x607d8b, [-1.6, 3.75, -2.6], [0.7, 0.06, 0.12]); const lamp = t.S(0xfff6c8, [-1.35, 3.68, -2.6], [0.16, 0.07, 0.1], null, { basic: 1 });
  t.K(0xfff6c8, [-1.35, 1.85, -2.6], [1.0, 3.6, 1.0], null, { basic: 1, a: 0.06 });
  [-0.4, 0.2].forEach(function (d, i) { t.B(i ? 0x1565c0 : 0x2e7d32, [-2.9 + d * 1.6, 0.45, -4.4], [0.5, 0.9, 0.45]); });
  for (let i = 0; i < 50; i++) t.S(0xffffff, [(rnd(i) - 0.5) * 30, 5 + rnd(i + 9) * 8, -14], 0.04, null, { basic: 1 });
  t.B(0x161a2a, [-6, 3, -9], [4, 8, 3]); t.B(0x161a2a, [6.5, 4, -10], [5, 10, 3]);
  for (let i = 0; i < 12; i++) t.B(0xffe082, [5 + (i % 3) * 1.0, 2 + Math.floor(i / 3) * 1.4, -8.4], [0.5, 0.6, 0.05], null, { basic: 1 });
  // 第7弾: 店の明かりが 地面にこぼれる・看板と街灯の光のにじみ・虫・自転車・かご・ぬれた地面のつや
  dyn(lamp);
  glow(g, 0xeaf7ff, [0, 1.5, -4.6], [9, 3.4], 0.28); pool(g, 0xdff2ff, [0, 0.014, -3.6], [9, 3.2], 0.3);
  glow(g, 0xff9a30, [0, 3.25, -4.6], [9, 0.9], 0.35); glow(g, 0xb040ff, [0, 3.0, -4.6], [9, 0.8], 0.3);
  const lg = glow(g, 0xfff0b0, [-1.35, 3.62, -2.5], 1.3, 0.7), lp = pool(g, 0xfff0b0, [-1.35, 0.016, -2.6], [2.6, 2.2], 0.32);
  glow(g, 0xfff6e8, [2.0, 1.3, -2.5], [1.3, 1.7], 0.32); pool(g, 0xffe0e0, [2.0, 0.015, -2.2], [1.6, 1.0], 0.22);
  const moth = motes(g, { n: 10, box: [-1.9, -0.8, 3.1, 4.0, -3.1, -2.1], color: 0xfff6c0, size: 0.03, a: 0.9, v: [0, 0, 0], wob: 0.9, seed: 3 });
  const bike = grp(g, -2.55, 0, -3.7); bike.rotation.y = 0.35;
  for (const z of [-0.42, 0.42]) add(bike, G.tor, 0x222831, [0, 0.3, z], [0.28, 0.28, 0.4], [0, PI / 2, 0]);
  add(bike, G.cyl, 0x1e88e5, [0, 0.46, 0], [0.025, 0.8, 0.025], [PI / 2, 0, 0]); add(bike, G.cyl, 0x1e88e5, [0, 0.5, -0.12], [0.022, 0.42, 0.022], [0.4, 0, 0]);
  add(bike, G.box, 0x222831, [0, 0.72, -0.2], [0.1, 0.04, 0.22]); add(bike, G.cyl, 0xb0bec5, [0, 0.8, 0.36], [0.02, 0.46, 0.02], [0, 0, PI / 2]); add(bike, G.box, 0xb0bec5, [0, 0.66, 0.5], [0.28, 0.16, 0.22]);
  for (let i = 0; i < 3; i++) t.B(0x1565c0, [2.7 - (i % 2) * 0.08, 0.17 + i * 0.33, -4.3], [0.5, 0.32, 0.36]);
  polish(g.children[0].material, 0.35, 60, 0);
  for (let i = 0; i < 8; i++) t.B(0xffe082, [-7.2 + (i % 2) * 1.2, 1.8 + Math.floor(i / 2) * 1.5, -7.45], [0.5, 0.6, 0.05], null, { basic: 1 });
  return { bake: true, look: { rim: [0x9fd0ff, 0.75], fill: [0xd08aff, 0.3, [3, 1.5, 1]], exp: 1.08 },
    bnd: { zMin: -2.2, xMax: 1.3 }, bg: 0x0a1030, fog: [0x0a1030, 12, 40], hemi: [0x8fa8ff, 0x20242e, 0.9], sun: [0xeaf4ff, 1.5, [0, 2.5, 2]],
    update: function (T, dt) { const on = Math.sin(T * 31) > 0.96 ? 0.5 : 1; lamp.material.color.setScalar(on); lg.material.opacity = 0.7 * on; lp.material.opacity = 0.32 * on; moth.update(T, dt); } };
};

/* 3. 和室 */
S.washitsu = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#b9c486'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#a9b476'; for (let i = 0; i < 128; i += 4) { x.beginPath(); x.moveTo(0, i); x.lineTo(128, i); x.stroke(); } x.fillStyle = '#2f4a2a'; x.fillRect(0, 0, 128, 5); x.fillRect(0, 0, 5, 128); }, [10, 20]);
  patPlane(g, 7.2, 2.6, [6, 1], function (x) { x.fillStyle = '#fbf7ea'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#7a5230'; x.lineWidth = 3; for (let i = 0; i <= 128; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 128); x.stroke(); } for (let j = 0; j <= 128; j += 21.3) { x.beginPath(); x.moveTo(0, j); x.lineTo(128, j); x.stroke(); } x.lineWidth = 9; x.strokeRect(0, 0, 128, 128); }, [-1.2, 1.3, -4], null, true);
  t.B(0x6a4526, [0, 2.75, -3.95], [16, 0.3, 0.14]); t.B(0xd9c9a3, [0, 3.4, -4], [16, 1.1, 0.1]);
  t.B(0xcdbb92, [4.2, 1.5, -4], [3.6, 3, 0.1]); t.B(0x6a4526, [2.42, 1.5, -3.9], [0.16, 3, 0.2]); t.B(0x4a3320, [4.2, 0.12, -3.6], [3.4, 0.24, 0.9]);
  sign(g, vtext('根性'), { w: 0.55, h: 1.6, bg: '#fffdf2', fg: '#111', border: '#7a5230', p: [3.5, 1.7, -3.93] });
  t.C(0x5d4037, [4.6, 0.36, -3.55], [0.16, 0.2, 0.16]); t.C(0x6d4c41, [4.6, 0.66, -3.55], [0.03, 0.5, 0.03], [0, 0, 0.3]); [[0, 0], [0.18, 0.1], [-0.14, 0.14]].forEach(function (p) { t.S(0x2e7d32, [4.55 + p[0], 0.9 + p[1], -3.55], [0.2, 0.09, 0.16]); });
  // ちゃぶ台
  t.C(0x7a4a26, [-1.55, 0.36, -1.5], [0.62, 0.05, 0.62]); [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]].forEach(function (p) { t.C(0x6a4020, [-1.55 + p[0], 0.17, -1.5 + p[1]], [0.03, 0.34, 0.03]); });
  t.C(0x37474f, [-1.7, 0.44, -1.4], [0.05, 0.09, 0.05]); t.C(0x8d6e63, [-1.3, 0.42, -1.6], [0.16, 0.05, 0.16]); [[0, 0], [0.09, 0.02], [-0.04, 0.09]].forEach(function (p) { t.S(0xff9800, [-1.3 + p[0], 0.48, -1.6 + p[1]], 0.05); });
  t.B(0x6a3fa0, [-1.55, 0.05, -0.75], [0.55, 0.09, 0.55]); t.B(0x6a3fa0, [1.5, 0.05, -1.7], [0.55, 0.09, 0.55], [0, 0.4, 0]);
  // 古いテレビ
  t.B(0x4a3320, [1.75, 0.3, -3.3], [0.9, 0.6, 0.5]); t.B(0x3e2c1c, [1.75, 0.9, -3.3], [0.75, 0.6, 0.5]); t.B(0x9fb7a6, [1.72, 0.92, -3.04], [0.5, 0.4, 0.02], null, { basic: 1 });
  t.B(0x6a4526, [0, 3.9, -1], [16, 0.12, 0.2]);
  // 第7弾: 障子から さしこむ光の筋と ほこり・たたみの日だまり・和紙のあかり・ふり子時計
  for (let i = 0; i < 4; i++) beam(g, 0xfff0c0, [-2.6 + i * 0.75, 1.55, -2.7 + i * 0.05], 0.55, 3.6, [0, 0, -0.42], 0.13 + (i % 2) * 0.05);
  pool(g, 0xfff0c0, [-0.9, 0.015, -2.3], [3.4, 1.4], 0.22);
  t.C(0x3a2a1a, [1.7, 3.55, -3.3], [0.01, 0.7, 0.01]); t.C(0xfdf6e0, [1.7, 3.05, -3.3], [0.26, 0.38, 0.26], null, { glow: 0x7a6a40 }); t.C(0x6a4526, [1.7, 3.25, -3.3], [0.27, 0.03, 0.27]); t.C(0x6a4526, [1.7, 2.85, -3.3], [0.27, 0.03, 0.27]);
  glow(g, 0xffe0a0, [1.7, 3.05, -3.2], 1.4, 0.45);
  t.C(0x5a3a1e, [-3.4, 2.5, -3.93], [0.26, 0.05, 0.26], [PI / 2, 0, 0]); t.C(0xfffbe8, [-3.4, 2.5, -3.9], [0.21, 0.02, 0.21], [PI / 2, 0, 0]); t.B(0x5a3a1e, [-3.4, 2.05, -3.93], [0.32, 0.75, 0.08]);
  const pend = dyn(grp(g, -3.4, 2.32, -3.87)); add(pend, G.cyl, 0xc9a640, [0, -0.25, 0], [0.008, 0.5, 0.008]); add(pend, G.cyl, 0xd9b650, [0, -0.5, 0], [0.06, 0.015, 0.06], [PI / 2, 0, 0]);
  t.B(0x222222, [-3.4, 2.56, -3.88], [0.012, 0.13, 0.005]); t.B(0x222222, [-3.35, 2.5, -3.88], [0.1, 0.012, 0.005]);
  const dust = motes(g, { n: 36, box: [-3, 0.4, 0.3, 3.0, -3.2, -1.2], color: 0xfff2c8, size: 0.03, a: 0.65, v: [0.03, -0.01, 0], wob: 0.08 });
  return { bake: true, look: { rim: [0xfff0d0, 0.55], fill: [0xffc890, 0.28, [3, 2, 1]], exp: 1.03 },
    bnd: { zMin: -2.4, xMax: 0.95 }, bg: 0xd9c9a3, fog: [0xd9c9a3, 9, 30], hemi: [0xfff8e6, 0x8a7a55, 1.15], sun: [0xfff3da, 1.3, [-1, 3, 3]],
    update: function (T, dt) { dust.update(T, dt); pend.rotation.z = Math.sin(T * 3.2) * 0.32; } };
};

/* 4. オフィス */
S.office = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#6f7b8a'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#66717f'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); }, [30, 30]);
  t.B(0xe9edf1, [0, 1.75, -9.5], [22, 3.5, 0.1]);
  patPlane(g, 14, 1.9, [7, 1], function (x) { x.fillStyle = '#9ad1f5'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#7fb3d9'; x.fillRect(20, 60, 30, 68); x.fillRect(70, 30, 36, 98); x.fillStyle = 'rgba(255,255,255,.75)'; for (let j = 0; j < 128; j += 10) x.fillRect(0, j, 128, 5); x.fillStyle = '#cfd8dc'; x.fillRect(0, 0, 6, 128); }, [0, 2.0, -9.4], null, true);
  for (let i = -2; i <= 2; i++) t.B(0xffffff, [i * 2.2, 3.44, -3], [1.3, 0.04, 0.3], null, { basic: 1 });
  t.B(0xf4f6f8, [0, 3.5, -5], [22, 0.06, 12]);
  for (let r = 0; r < 4; r++) for (const s of [-1, 1]) {
    const x = s * (1.75 + (r % 2) * 0.0), z = -1.6 - r * 1.9;
    t.B(0xcfd4da, [x, 0.72, z], [1.5, 0.05, 0.8]); t.B(0xaab2bb, [x - s * 0.7, 0.36, z], [0.05, 0.72, 0.75]); t.B(0xaab2bb, [x + s * 0.7, 0.36, z], [0.05, 0.72, 0.75]);
    t.B(0x222831, [x, 1.05, z - 0.2], [0.55, 0.36, 0.04]); t.B(r % 2 ? 0x8fd3ff : 0xc5f0c0, [x, 1.05, z - 0.177], [0.5, 0.31, 0.01], null, { basic: 1 }); t.B(0x222831, [x, 0.82, z - 0.2], [0.08, 0.14, 0.06]);
    t.B(0xffffff, [x + 0.45, 0.78, z + 0.1], [0.22, 0.06 + rnd(r + s) * 0.2, 0.3]); t.B(0x37474f, [x, 0.5, z + 0.75], [0.48, 0.08, 0.48]); t.B(0x37474f, [x, 0.85, z + 0.98], [0.48, 0.6, 0.06]); t.C(0x555555, [x, 0.24, z + 0.75], [0.03, 0.48, 0.03]);
  }
  sign(g, '今月の目標\n売上200%', { w: 1.5, h: 0.8, bg: '#ffffff', fg: '#c62828', border: '#90a4ae', p: [0, 2.2, -9.3] });
  sign(g, '残業は\n気合い', { w: 0.7, h: 0.7, bg: '#fff59d', fg: '#333', p: [2.2, 2.1, -9.3] });
  t.C(0xffffff, [-2.2, 2.6, -9.35], [0.26, 0.03, 0.26], [PI / 2, 0, 0]); t.B(0x222222, [-2.2, 2.68, -9.3], [0.02, 0.18, 0.01]); t.B(0x222222, [-2.13, 2.6, -9.3], [0.14, 0.02, 0.01]);
  t.B(0xdfe3e6, [-3.6, 0.6, -8.6], [0.9, 1.2, 0.8]); t.C(0x8d6e63, [3.6, 0.25, -8.6], [0.22, 0.5, 0.22]); t.S(0x388e3c, [3.6, 1.05, -8.6], [0.45, 0.7, 0.45]);
  // 第7弾: 蛍光灯の光・窓の日だまり・画面の光・ウォーターサーバー・ホワイトボード・ほこり
  for (let i = -2; i <= 2; i++) glow(g, 0xeaf6ff, [i * 2.2, 3.38, -3], [1.8, 0.6], 0.35);
  for (let r = 0; r < 4; r++) for (const s of [-1, 1]) glow(g, r % 2 ? 0x8fd3ff : 0xc5f0c0, [s * 1.75, 1.05, -1.6 - r * 1.9 - 0.15], [0.8, 0.55], 0.35);
  for (let i = 0; i < 4; i++) pool(g, 0xfff6e0, [-4.5 + i * 3, 0.014, -7.7], [2.2, 2.6], 0.2);
  polish(g.children[0].material, 0.2, 30, 0);
  t.B(0xffffff, [3.25, 0.55, -5.6], [0.42, 1.1, 0.42]); t.C(0x6ec6ff, [3.25, 1.32, -5.6], [0.17, 0.44, 0.17], null, { a: 0.6 }); t.B(0x1e88e5, [3.18, 0.9, -5.38], [0.04, 0.04, 0.04]); t.B(0xe53935, [3.32, 0.9, -5.38], [0.04, 0.04, 0.04]);
  t.B(0xffffff, [-3.2, 1.55, -9.3], [1.8, 1.0, 0.05]); t.B(0x90a4ae, [-3.2, 1.03, -9.25], [1.8, 0.05, 0.1]);
  [[0, 0.1], [0.3, 0.3], [0.6, 0.2], [0.9, 0.55], [1.2, 0.45], [1.5, 0.8]].forEach(function (q, i, a) { if (!i) return; const p0 = a[i - 1], dx = q[0] - p0[0], dy = q[1] - p0[1];
    t.B(0x43a047, [-4.0 + (q[0] + p0[0]) / 2, 1.2 + (q[1] + p0[1]) / 2, -9.26], [Math.hypot(dx, dy), 0.025, 0.01], [0, 0, Math.atan2(dy, dx)]); });
  t.B(0xe0e0e0, [3.4, 0.45, -3.2], [0.6, 0.9, 0.5]); t.B(0x37474f, [3.4, 0.92, -3.2], [0.5, 0.04, 0.4]); t.C(0x8d6e63, [-3.5, 0.25, -4.5], [0.2, 0.5, 0.2]); t.S(0x43a047, [-3.5, 0.95, -4.5], [0.4, 0.6, 0.4]);
  const dust = motes(g, { n: 26, box: [-3, 3, 0.4, 3.2, -6, -1], color: 0xffffff, size: 0.03, a: 0.45, v: [0.02, 0.02, 0], wob: 0.1 });
  return { bake: true, look: { rim: [0xd8ecff, 0.55], fill: [0x9fd0ff, 0.25, [3, 1.5, 1]], exp: 1.02 },
    bnd: { zMin: -5.5, xMax: 0.72 }, bg: 0xe9edf1, fog: [0xe9edf1, 12, 40], hemi: [0xffffff, 0x8a94a0, 1.25], sun: [0xffffff, 1.2, [0, 3, 3]],
    update: function (T, dt) { dust.update(T, dt); } };
};

/* 5. 遊園地 */
S.yuenchi = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#f2d9b8'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#f7c6c6'; x.fillRect(0, 0, 64, 64); x.fillRect(64, 64, 64, 64); }, [24, 24]);
  const wheel = grp(g, 0, 5.3, -13);
  add(wheel, G.tor, 0xff5a8a, [0, 0, 0], [4.2, 4.2, 0.6]); add(wheel, G.cyl, 0xffffff, [0, 0, 0], [0.4, 0.5, 0.4], [PI / 2, 0, 0]);
  const gond = [];
  for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; add(wheel, G.box, 0xffffff, [Math.cos(a) * 2.1, Math.sin(a) * 2.1, 0], [4.2, 0.06, 0.06], [0, 0, a]);
    gond.push(add(wheel, G.box, [0xffca28, 0x42a5f5, 0x66bb6a, 0xef5350, 0xab47bc][i % 5], [Math.cos(a) * 4.2, Math.sin(a) * 4.2, 0], [0.75, 0.7, 0.5])); }
  for (const s of [-1, 1]) t.B(0x90a4ae, [s * 1.6, 2.6, -13], [0.2, 5.6, 0.2], [0, 0, s * 0.3]);
  for (const s of [-1, 1]) { const x = s * 3.0, z = -5; t.C(s < 0 ? 0xffffff : 0xfff3c4, [x, 1.0, z], [1.3, 2.0, 1.3]); t.K(s < 0 ? 0xe53935 : 0x1e88e5, [x, 2.7, z], [1.6, 1.4, 1.6]); t.S(0xffca28, [x, 3.5, z], 0.12);
    for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; t.B(s < 0 ? 0xe53935 : 0x1e88e5, [x + Math.cos(a) * 1.31, 1.0, z + Math.sin(a) * 1.31], [0.5, 2.0, 0.03], [0, -a + PI / 2, 0]); } }
  const bal = [];
  [[-1.5, -2.4], [1.55, -2.0], [1.9, -2.3], [-1.9, -2.7]].forEach(function (p, i) { t.C(0xffffff, [p[0], 1.0, p[1]], [0.006, 2.0, 0.006]); bal.push(t.S([0xef5350, 0xffca28, 0x42a5f5, 0xab47bc][i], [p[0], 2.2, p[1]], [0.24, 0.3, 0.24])); });
  for (let i = 0; i < 17; i++) t.K([0xef5350, 0xffca28, 0x42a5f5, 0x66bb6a][i % 4], [-4 + i * 0.5, 3.25 - Math.sin(i / 16 * PI) * 0.35, -3.2], [0.14, 0.26, 0.02], [PI, 0, 0]);
  for (let i = 0; i < 7; i++) { const c = grp(g, -9 + i * 3.2 + rnd(i) * 2, 7 + rnd(i + 3) * 3, -20); for (let j = 0; j < 3; j++) add(c, G.sph, 0xffffff, [j * 0.8 - 0.8, rnd(i * 3 + j) * 0.3, 0], [0.9, 0.5, 0.5], null, { basic: 1 }); }
  // メリーゴーラウンドの柵
  for (let i = -6; i <= 6; i++) t.C(0xffffff, [i * 0.7, 0.45, -7.5], [0.03, 0.9, 0.03]); t.B(0xff8fb0, [0, 0.9, -7.5], [9, 0.06, 0.06]);
  // 第7弾: 空のグラデーション・おひさまの光・電球の列・観覧車の電球・ポップコーン屋台・つやのある風船・紙ふぶき
  dyn(wheel); bal.forEach(dyn);
  const sky = canvasTex(4, 128, function (x, w, h) { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f9be0'); gr.addColorStop(0.55, '#8fd0f5'); gr.addColorStop(1, '#e8f6ff'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
  const skyM = new THREE.Mesh(G.plane, new THREE.MeshBasicMaterial({ map: sky, fog: false })); skyM.scale.set(90, 34, 1); skyM.position.set(0, 13, -26); skyM.userData.tex = sky; g.add(skyM);
  glow(g, 0xfff3c0, [9, 13, -24], 10, 0.6); glow(g, 0xffffff, [9, 13, -23.9], 3, 0.9);
  [0xef5350, 0xffca28, 0x42a5f5, 0xab47bc].forEach(function (c) { polish(mat(c), 0.55, 40, 0); });
  for (let i = 0; i < 17; i++) { const y = 3.05 - Math.sin(i / 16 * PI) * 0.35, x = -4 + i * 0.5 + 0.25; t.S(0xfff2b0, [x, y + 0.08, -3.18], 0.035, null, { basic: 1 }); if (i % 2 === 0) glow(g, 0xffe080, [x, y + 0.08, -3.1], 0.32, 0.6); }
  for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2; add(wheel, G.sph, i % 2 ? 0xfff2b0 : 0xff9ad0, [Math.cos(a) * 4.45, Math.sin(a) * 4.45, 0.3], 0.09, null, { basic: 1 }); }
  const cart = grp(g, -2.5, 0, -2.1); cart.rotation.y = 0.4;
  add(cart, G.box, 0xd32f2f, [0, 0.45, 0], [0.8, 0.9, 0.5]); add(cart, G.box, 0xffffff, [0, 0.62, 0.26], [0.6, 0.12, 0.02]);
  add(cart, G.box, 0xfff8e1, [0, 1.1, 0], [0.7, 0.4, 0.42], null, { a: 0.35 }); for (let i = 0; i < 14; i++) add(cart, G.sph, 0xffe082, [(rnd(i) - 0.5) * 0.55, 0.95 + rnd(i + 4) * 0.15, (rnd(i + 8) - 0.5) * 0.3], 0.05);
  for (let i = 0; i < 6; i++) add(cart, G.box, i % 2 ? 0xffffff : 0xd32f2f, [-0.375 + i * 0.15, 1.42, 0], [0.15, 0.05, 0.6]);
  for (const s of [-1, 1]) add(cart, G.cyl, 0xbdbdbd, [s * 0.38, 0.12, 0.2], [0.12, 0.04, 0.12], [0, 0, PI / 2]);
  for (const s of [-1, 1]) { const x = s * 3.0; t.C(0x9e9e9e, [x, 3.8, -5], [0.015, 0.8, 0.015]); t.B(s < 0 ? 0xffca28 : 0x66bb6a, [x + 0.18, 4.05, -5], [0.34, 0.2, 0.01]); }
  const conf = [0xff6fa5, 0xffd54f, 0x4fc3f7].map(function (c, k) { return motes(g, { n: 12, box: [-3.5, 3.5, 0.2, 4.5, -4, -0.8], color: c, size: 0.05, a: 0.95, add: false, v: [0, -0.22, 0], wob: 0.35, seed: k * 7 }); });
  return { bake: true, look: { rim: [0xfff6dc, 0.55], fill: [0xff9ac0, 0.25, [-3, 1.5, 1]], exp: 1.03 },
    bnd: { zMin: -3.2, xMax: 1.25 }, bg: 0x7ec8f0, fog: [0xbfe6fa, 18, 60], hemi: [0xffffff, 0xf2d9b8, 1.3], sun: [0xfff6dc, 1.6, [2, 4, 3]],
    update: function (T, dt) { conf.forEach(function (c) { c.update(T, dt); }); wheel.rotation.z = T * 0.12; gond.forEach(function (b) { b.rotation.z = -wheel.rotation.z; }); bal.forEach(function (b, i) { b.position.y = 2.2 + Math.sin(T * 1.3 + i) * 0.06; }); } };
};

/* 6. ネオン街 */
S.neon = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#1a1226'; x.fillRect(0, 0, 128, 128); x.fillStyle = 'rgba(255,60,160,.16)'; x.fillRect(20, 0, 26, 128); x.fillStyle = 'rgba(60,200,255,.14)'; x.fillRect(80, 0, 30, 128); }, [6, 6]);
  const neon = [];
  const defs = [['CLUB\n王子', '#ff3d9a', -2.2, 2.6, -4, 1.3, 0.9], ['BAR', '#35d0ff', 2.3, 3.3, -4.5, 1.1, 0.5], ['カラオケ', '#ffe14a', 2.2, 2.2, -3.6, 1.3, 0.42], ['ラーメン', '#ff6a3a', -2.6, 1.5, -5.5, 1.0, 0.36],
    ['酒', '#7dff8a', 0, 4.4, -9, 0.9, 0.9], ['24H', '#ffffff', -1.4, 4.0, -7, 0.8, 0.4], ['ホスト\n募集中', '#c08bff', 1.3, 4.3, -6.5, 0.9, 0.7]];
  defs.forEach(function (d) { neon.push(sign(g, d[0], { w: d[5], h: d[6], bg: '#140a20', fg: d[1], border: d[1], p: [d[2], d[3], d[4]], glow: 1 })); });
  for (const s of [-1, 1]) { t.B(0x1c1430, [s * 4.2, 4, -5], [3.4, 8, 6]); t.B(0x231a3a, [s * 3.4, 3, -10], [3, 6, 4]);
    for (let i = 0; i < 10; i++) t.B([0xffe082, 0xff80ab, 0x80d8ff][i % 3], [s * 2.49, 1.2 + (i % 5) * 1.2, -3 - Math.floor(i / 5) * 2.2], [0.03, 0.5, 0.7], null, { basic: 1 }); }
  t.B(0x120c1e, [0, 5, -13], [14, 10, 1]);
  for (let i = 0; i < 14; i++) t.S([0xff3d9a, 0x35d0ff, 0xffe14a][i % 3], [-2.4 + i * 0.37, 3.75 - Math.sin(i / 13 * PI) * 0.4, -2.6], 0.05, null, { basic: 1 });
  t.C(0x333333, [-2.4, 1.9, -2.6], [0.03, 3.8, 0.03]); t.C(0x333333, [2.4, 1.9, -2.6], [0.03, 3.8, 0.03]);
  // 花輪(祝)
  t.C(0xffffff, [1.75, 0.8, -2.2], [0.02, 1.6, 0.02]); t.C(0xff80ab, [1.75, 1.75, -2.2], [0.42, 0.08, 0.42], [PI / 2, 0, 0]); t.C(0xffffff, [1.75, 1.75, -2.17], [0.26, 0.08, 0.26], [PI / 2, 0, 0]);
  sign(g, '祝', { w: 0.3, h: 0.3, bg: '#ffffff', fg: '#d81b60', p: [1.75, 1.75, -2.12] });
  // 第7弾: ネオンの光のにじみ・ぬれた道に映る光・マンホールの湯気・電線・くるくる回るサインポール
  const halo = defs.map(function (d) { return glow(g, d[1], [d[2], d[3], d[4] + 0.05], [d[5] * 2.2, d[6] * 2.6], 0.5); });
  defs.forEach(function (d) { if (d[4] > -6) pool(g, d[1], [d[2], 0.015, d[4] + 1.6], [d[5] * 1.1, 3.0], 0.4, 'reflect'); });
  pool(g, 0xff3d9a, [-1.6, 0.015, -1.2], [1.2, 3.2], 0.25, 'reflect'); pool(g, 0x35d0ff, [1.8, 0.015, -1.0], [1.2, 3.2], 0.22, 'reflect');
  polish(g.children[0].material, 0.5, 70, 0);
  t.C(0x2a2a30, [0.9, 0.006, -2.3], [0.42, 0.01, 0.42]);
  const steam = []; for (let i = 0; i < 4; i++) { const sp = glow(g, 0xd8c8ff, [0.9, 0.3, -2.3], 0.6, 0.18); sp.material.blending = THREE.NormalBlending; steam.push(sp); }
  for (let i = 0; i < 3; i++) t.C(0x0a0a0a, [0, 5.1 + i * 0.35, -3.6 - i * 0.6], [0.012, 8.4, 0.012], [0, 0, PI / 2 + (i - 1) * 0.04]);
  const pt = canvasTex(64, 64, function (x) { x.fillStyle = '#fff'; x.fillRect(0, 0, 64, 64); x.lineWidth = 9; for (let i = -64; i < 128; i += 22) { x.strokeStyle = '#e53935'; x.beginPath(); x.moveTo(i, 64); x.lineTo(i + 32, 0); x.stroke(); x.strokeStyle = '#1e63d0'; x.beginPath(); x.moveTo(i + 11, 64); x.lineTo(i + 43, 0); x.stroke(); } });
  const pole = new THREE.Mesh(G.cyl, new THREE.MeshBasicMaterial({ map: pt })); pole.scale.set(0.11, 0.7, 0.11); pole.position.set(-2.2, 1.35, -2.35); pole.userData.tex = pt; dyn(pole); g.add(pole);
  t.S(0xeeeeee, [-2.2, 1.74, -2.35], 0.12); t.S(0xeeeeee, [-2.2, 0.96, -2.35], 0.12); glow(g, 0xffffff, [-2.2, 1.35, -2.25], [0.6, 1.2], 0.25);
  const haze = motes(g, { n: 24, box: [-3, 3, 0.3, 4, -4, -1], color: 0xff9ae0, size: 0.04, a: 0.6, v: [0.02, 0.04, 0], wob: 0.15, tw: 3 });
  return { bake: true, look: { rim: [0xff4fd0, 0.95], fill: [0x35d0ff, 0.55, [3, 1.5, 1]], exp: 1.1 },
    bnd: { zMin: -3.2, xMax: 1.4 }, bg: 0x0b0618, fog: [0x1a0b2e, 9, 34], hemi: [0xff8fd0, 0x2a1840, 1.0], sun: [0xbfe8ff, 1.4, [-1, 3, 3]],
    update: function (T, dt) { haze.update(T, dt); pt.offset.y = -T * 0.8;
      neon.forEach(function (n, i) { const on = Math.sin(T * (7 + i * 3) + i) > 0.93 ? 0.35 : 1; n.material.color.setScalar(on); halo[i].material.opacity = 0.5 * on; });
      steam.forEach(function (sp, i) { const k = (T * 0.35 + i * 0.25) % 1; sp.position.set(0.9 + Math.sin(T + i) * 0.1, 0.15 + k * 1.6, -2.3); sp.scale.setScalar(0.4 + k * 1.0); sp.material.opacity = 0.22 * Math.sin(k * PI); }); } };
};

/* 7. 竹林 */
S.chikurin = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#7d8f55'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 60; i++) { x.fillStyle = i % 2 ? '#6d7f48' : '#94a366'; x.fillRect(rnd(i) * 128, rnd(i + 80) * 128, 8, 5); } }, [14, 14]);
  const bam = [];
  for (let i = 0; i < 46; i++) {
    const s = i % 2 ? 1 : -1, x = s * (1.05 + rnd(i) * 6.5), z = -0.6 - rnd(i + 20) * 12, r = 0.045 + rnd(i + 40) * 0.035, c = [0x5c9a3c, 0x6fae48, 0x4c8532][i % 3];
    const b = grp(g, x, 0, z); add(b, G.cyl, c, [0, 4, 0], [r, 8, r]);
    for (let k = 1; k < 9; k++) add(b, G.cyl, 0x3f6f2a, [0, k * 0.9, 0], [r * 1.12, 0.025, r * 1.12]);
    for (let k = 0; k < 3; k++) add(b, G.cone, 0x7cbf52, [(rnd(i * 3 + k) - 0.5) * 0.9, 5.0 + k * 0.8, (rnd(i * 5 + k) - 0.5) * 0.6], [0.5, 0.9, 0.3], [0, 0, (rnd(i + k) - 0.5) * 1.6]);
    bam.push(b);
  }
  // 鳥居と石灯ろう
  for (const s of [-1, 1]) t.C(0xd32f2f, [s * 1.3, 1.6, -7.5], [0.11, 3.2, 0.11]); t.B(0xd32f2f, [0, 3.25, -7.5], [3.6, 0.2, 0.26]); t.B(0x222222, [0, 3.42, -7.5], [3.9, 0.12, 0.32]); t.B(0xd32f2f, [0, 2.7, -7.5], [3.0, 0.14, 0.16]);
  t.C(0x9e9e9e, [1.45, 0.4, -2.3], [0.09, 0.8, 0.09]); t.B(0x9e9e9e, [1.45, 0.95, -2.3], [0.3, 0.26, 0.3]); t.B(0xffe082, [1.45, 0.95, -2.14], [0.16, 0.14, 0.02], null, { basic: 1 }); t.K(0x8a8a8a, [1.45, 1.22, -2.3], [0.3, 0.26, 0.3]); t.B(0x8a8a8a, [1.45, 0.05, -2.3], [0.34, 0.1, 0.34]);
  [[-1.4, -1.9, 0.3], [-1.75, -2.3, 0.2], [2.2, -3.4, 0.4]].forEach(function (p) { t.S(0x8d8d85, [p[0], p[2] * 0.5, p[1]], [p[2] * 1.3, p[2], p[2]]); });
  for (let i = 0; i < 6; i++) t.S(0xffffff, [(rnd(i) - 0.5) * 12, 0.6 + rnd(i + 5), -5 - rnd(i + 2) * 6], [3, 0.5, 1], null, { basic: 1, a: 0.22 });
  // 第7弾: 木もれ日(光の筋と 地面の光の模様)・ただよう花粉・灯ろうの火。近くの竹だけ ゆらす(遠くは まとめて 軽く)
  const sway = []; bam.forEach(function (b) { if (b.position.z > -5) { dyn(b); sway.push(b); } });
  const rays = []; for (let i = 0; i < 4; i++) rays.push(beam(g, 0xfff6c8, [-2.6 + i * 1.6 + rnd(i) * 0.5, 3.0, -3.0 - rnd(i + 3) * 2.5], 0.45 + rnd(i + 7) * 0.4, 6.5, [0, 0, 0.38], 0.14 + rnd(i + 1) * 0.08));
  lightPic(g, 256, 256, function (x, w, h) { for (let i = 0; i < 70; i++) { const cx = rnd(i * 2) * w, cy = rnd(i * 3 + 1) * h, r = 5 + rnd(i + 9) * 14, gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    gr.addColorStop(0, 'rgba(255,250,200,.55)'); gr.addColorStop(1, 'rgba(255,250,200,0)'); x.fillStyle = gr; x.beginPath(); x.ellipse(cx, cy, r * 1.4, r, 0.3, 0, 7); x.fill(); } }, [0, 0.016, -3.5], [9, 7], [-PI / 2, 0, 0]);
  glow(g, 0xffc860, [1.45, 0.95, -2.1], 0.6, 0.7); pool(g, 0xffd080, [1.45, 0.016, -2.0], 1.2, 0.25);
  const pollen = motes(g, { n: 36, box: [-3.5, 3.5, 0.3, 4, -6, -0.8], color: 0xfff6a0, size: 0.04, a: 0.75, v: [0.04, 0.02, 0], wob: 0.25, tw: 2.2 });
  return { bake: true, look: { rim: [0xfffbe0, 0.6], fill: [0xb8ff9a, 0.25, [-3, 2, 1]], exp: 1.02 },
    bnd: { zMin: -4.5, xMax: 0.8 }, bg: 0xcfe8c8, fog: [0xcfe8c8, 5, 20], hemi: [0xf4ffe8, 0x5a6a3a, 1.25], sun: [0xfffbe0, 1.35, [1, 4, 2]],
    update: function (T, dt) { pollen.update(T, dt); sway.forEach(function (b, i) { b.rotation.z = Math.sin(T * 0.8 + i) * 0.025; }); rays.forEach(function (r, i) { r.material.opacity = (0.12 + rnd(i + 1) * 0.08) * (0.75 + 0.25 * Math.sin(T * 0.6 + i * 1.7)); }); } };
};

/* 8. 城の屋根(夜) */
S.shiro = function (g) {
  const t = tools(g);
  patPlane(g, 40, 14, [50, 14], function (x) { x.fillStyle = '#39424e'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#2b323c'; x.fillRect(0, 100, 128, 28); x.fillStyle = '#4a5562'; x.beginPath(); x.ellipse(64, 60, 60, 46, 0, 0, 7); x.fill(); }, [0, 0, -4], [-PI / 2, 0, 0]);
  t.B(0x1b2029, [0, -0.35, -11], [40, 0.7, 0.5]);
  add(g, G.circ, 0xfff2b0, [1.7, 5.2, -22], 3.0, null, { basic: 1 }); add(g, G.circ, 0xfff8d8, [1.7, 5.2, -22.1], 3.5, null, { basic: 1, a: 0.25 });
  const c = grp(g, -3.2, -2, -17);
  [[5, 3.4, 0], [3.9, 2.6, 3.4], [2.8, 2.2, 6]].forEach(function (d, i) { add(c, G.box, 0xdfe6ee, [0, d[2] + d[1] / 2, 0], [d[0], d[1], d[0] * 0.7]); const r = add(c, G.cone, 0x1e2a44, [0, d[2] + d[1] + 0.35, 0], [d[0] * 0.85, 0.9, d[0] * 0.65]); r.rotation.y = PI / 4;
    for (let k = 0; k < 3; k++) add(c, G.box, 0xffe082, [-d[0] * 0.25 + k * d[0] * 0.25, d[2] + d[1] * 0.5, d[0] * 0.351], [0.3, 0.45, 0.02], null, { basic: 1 }); });
  for (const s of [-1, 1]) { const f = grp(g, s * 1.75, 0.1, -1.6); add(f, G.sph, 0xf4c20d, [0, 0.3, 0], [0.16, 0.34, 0.26], [0.5, 0, 0]); add(f, G.cone, 0xf4c20d, [0, 0.72, -0.16], [0.14, 0.4, 0.07], [-0.5, 0, 0]); add(f, G.sph, 0xf4c20d, [0, 0.12, 0.14], 0.14); add(f, G.box, 0x39424e, [0, 0, 0], [0.4, 0.14, 0.5]); }
  t.B(0x2b323c, [0, 0.09, -2.4], [9, 0.18, 0.3]);
  for (let i = 0; i < 90; i++) t.S(0xffffff, [(rnd(i) - 0.5) * 44, 1 + rnd(i + 9) * 16, -24], 0.05 + rnd(i + 2) * 0.05, null, { basic: 1 });
  const cl = []; for (let i = 0; i < 4; i++) cl.push(t.S(0x39466a, [-8 + i * 5, 3.4 + rnd(i) * 3, -20], [3.5, 0.4, 1], null, { basic: 1, a: 0.7 }));
  for (let i = 0; i < 9; i++) t.B(0x101622, [-12 + i * 3 + rnd(i), -0.8 + rnd(i + 4) * 0.8, -14], [2.2, 1.6, 2]);
  // 第7弾: 月の光のにじみ・またたく星・ちょうちんの あたたかい光・遠くの町の明かり・城の窓の光
  cl.forEach(dyn);
  glow(g, 0xfff2c0, [1.7, 5.2, -21.8], 14, 0.4); glow(g, 0xffffff, [1.7, 5.2, -21.7], 6.5, 0.35);
  const tw = motes(g, { n: 46, box: [-20, 20, 2, 16, -23.5, -23], color: 0xffffff, size: 0.16, a: 0.9, v: [0, 0, 0], wob: 0.02, tw: 5, seed: 11 });
  const city = motes(g, { n: 70, box: [-14, 14, 0.05, 0.75, -12.95, -12.9], color: 0xffd080, size: 0.12, a: 0.9, v: [0, 0, 0], wob: 0.0, tw: 1.3, seed: 5 });
  glow(g, 0xffe082, [-3.2, 0.2, -16.3], [4, 2], 0.3); glow(g, 0xffe082, [-3.2, 3.0, -16.4], [3.4, 1.6], 0.28);
  const lan = [];
  for (const s of [-1, 1]) { const x = s * 1.62, z = -3.0; t.C(0x3a2a1a, [x, 0.8, z], [0.03, 1.6, 0.03]); t.B(0x3a2a1a, [x - s * 0.2, 1.62, z], [0.45, 0.03, 0.03]);
    t.C(0x222222, [x - s * 0.36, 1.45, z], [0.06, 0.03, 0.06]); t.S(0xff7a3a, [x - s * 0.36, 1.3, z], [0.13, 0.17, 0.13], null, { glow: 0xff5a10 }); t.C(0x222222, [x - s * 0.36, 1.13, z], [0.06, 0.03, 0.06]);
    lan.push(glow(g, 0xffa050, [x - s * 0.36, 1.3, z + 0.05], 1.1, 0.6)); pool(g, 0xff9040, [x - s * 0.36, 0.02, z + 0.3], [1.8, 1.4], 0.28); }
  const fly = motes(g, { n: 16, box: [-3, 3, 0.3, 2.6, -3.5, -0.8], color: 0xbfe0ff, size: 0.04, a: 0.8, v: [0, 0.03, 0], wob: 0.3, tw: 4, seed: 2 });
  return { bake: true, look: { rim: [0xa8c4ff, 0.9], fill: [0xff9a50, 0.25, [-3, 1.2, 1]], exp: 1.08 },
    bnd: { zMin: -1.9, xMax: 1.4 }, bg: 0x0a0f2a, fog: [0x0a0f2a, 16, 60], hemi: [0x9fb4ff, 0x1c2233, 1.0], sun: [0xdfe8ff, 1.5, [1, 3, 3]],
    update: function (T, dt) { tw.update(T, dt); city.update(T, dt); fly.update(T, dt); lan.forEach(function (l, i) { l.material.opacity = 0.55 + 0.08 * Math.sin(T * 9 + i * 2) + 0.05 * Math.sin(T * 23 + i); }); cl.forEach(function (m, i) { m.position.x = ((T * 0.25 + i * 6) % 24) - 12; }); } };
};

/* 9. ボクシングのリング */
S.ring = function (g) {
  const t = tools(g);
  patPlane(g, 7, 7, [1, 1], function (x) { x.fillStyle = '#4f8fd6'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.beginPath(); x.arc(64, 64, 26, 0, 7); x.stroke(); x.strokeRect(6, 6, 116, 116); }, [0, 0, -0.5], [-PI / 2, 0, 0]);
  t.B(0x1c2a55, [0, -0.5, -0.5], [7.4, 0.98, 7.4]); t.B(0x0c0c14, [0, -1, -6], [60, 0.1, 40]);
  [[-3.4, -3.9, 0xd32f2f], [3.4, -3.9, 0x1e63d0], [-3.4, 2.9, 0xffffff], [3.4, 2.9, 0xffffff]].forEach(function (p) { t.C(0xcfd8dc, [p[0], 0.8, p[1]], [0.07, 1.6, 0.07]); t.B(p[2], [p[0] * 0.97, 1.0, p[1] * 0.985 + 0.03], [0.24, 0.9, 0.24]); });
  const ropes = [];
  [0.55, 0.95, 1.35].forEach(function (y, i) { const c = [0xd32f2f, 0xffffff, 0x1e63d0][i];
    ropes.push(t.C(c, [0, y, -3.9], [0.028, 6.8, 0.028], [0, 0, PI / 2])); t.C(c, [-3.4, y, -0.5], [0.028, 6.8, 0.028], [PI / 2, 0, 0]); t.C(c, [3.4, y, -0.5], [0.028, 6.8, 0.028], [PI / 2, 0, 0]); });
  patPlane(g, 60, 9, [30, 4], function (x) { x.fillStyle = '#12121c'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 26; i++) { x.fillStyle = ['#3a3a4a', '#4a3a3a', '#3a4a40', '#55506a'][i % 4]; x.beginPath(); x.arc(rnd(i) * 128, rnd(i + 30) * 128, 9, 0, 7); x.fill(); } }, [0, 2.5, -11], null, true);
  for (const s of [-1, 0, 1]) { t.B(0x222222, [s * 3, 6.4, -5], [0.5, 0.3, 0.5]); t.K(0xfff6d0, [s * 2.2, 3.3, -3.5], [1.6, 6.4, 1.6], [0, 0, s * 0.2], { basic: 1, a: 0.05 }); t.S(0xffffff, [s * 3, 6.2, -5], 0.2, null, { basic: 1 }); }
  sign(g, '殴られ屋\n1分1000円', { w: 2.6, h: 1.0, bg: '#111', fg: '#ffd54f', border: '#ffd54f', p: [0, 4.3, -6], glow: 1 });
  t.B(0x5d4037, [-2.6, 0.25, -3.3], [0.34, 0.5, 0.34]); t.C(0x90a4ae, [2.7, 0.2, -3.3], [0.17, 0.4, 0.17]);
  // 第7弾: スポットライトの光の筋と 光だまり・ライトの にじみ・客席のカメラのフラッシュ・光の中の ほこり・つやのあるロープ
  dyn(ropes[0]);
  for (const s of [-1, 0, 1]) { beam(g, 0xfff4d8, [s * 2.2, 3.25, -3.6], 1.5, 6.4, [0, 0, s * 0.2], 0.12); glow(g, 0xffffff, [s * 3, 6.1, -4.9], 1.4, 0.8); }
  pool(g, 0xfff4d8, [0, 0.012, -0.9], [4.6, 3.8], 0.28); pool(g, 0xffffff, [0, 0.013, -0.9], [2.2, 1.8], 0.18);
  [0xd32f2f, 0xffffff, 0x1e63d0].forEach(function (c) { polish(mat(c), 0.35, 40, 0); });
  polish(g.children[0].material, 0.15, 30, 0);
  glow(g, 0xffd54f, [0, 4.3, -5.95], [4.2, 1.8], 0.35);
  const flash = []; for (let i = 0; i < 7; i++) { const f = glow(g, 0xffffff, [0, 0, -10.8], 0.9, 0); f.userData.t = rnd(i) * 3; flash.push(dyn(f)); }
  const dust = motes(g, { n: 40, box: [-2.6, 2.6, 0.3, 5.5, -3.8, -0.3], color: 0xfff6e0, size: 0.03, a: 0.55, v: [0.01, 0.03, 0], wob: 0.1 });
  return { bake: true, look: { rim: [0xbfd8ff, 0.85], fill: [0xffc860, 0.32, [-3, 2, 0]], exp: 1.06 },
    bnd: { zMin: -3.2, xMax: 2.6 }, bg: 0x0c0c14, fog: [0x0c0c14, 12, 40], hemi: [0xffffff, 0x2a3a66, 1.05], sun: [0xfff8e8, 1.9, [0, 5, 2]],
    update: function (T, dt) { dust.update(T, dt); ropes[0].position.z = -3.9 + Math.sin(T * 3) * 0.01;
      flash.forEach(function (f, i) { f.userData.t -= dt; if (f.userData.t <= 0) { f.userData.t = 0.6 + Math.random() * 2.4; f.position.set((Math.random() - 0.5) * 16, 0.6 + Math.random() * 4.5, -10.8); f.userData.k = 1; }
        f.userData.k = (f.userData.k || 0) * Math.exp(-14 * dt); f.material.opacity = f.userData.k; }); } };
};

/* 10. 夜の高層ビル最上階の会長室(最大のボス ゼニマル用・第7弾 2026-12-27)。id は前のまま kojo */
function bigPic(g, w, h, cw, ch, draw, p, basic) {   // 大きな絵の板(夜景など)
  const t = canvasTex(cw, ch, draw);
  const m = new THREE.Mesh(G.plane, basic ? new THREE.MeshBasicMaterial({ map: t }) : new THREE.MeshLambertMaterial({ map: t }));
  m.scale.set(w, h, 1); m.position.set(p[0], p[1], p[2]); m.userData.tex = t; g.add(m); return m;
}
function skyline(x, cw, ch, seed, sky) {   // 夜景の絵(ビル・窓の明かり・星)
  const gr = x.createLinearGradient(0, 0, 0, ch); gr.addColorStop(0, sky[0]); gr.addColorStop(1, sky[1]); x.fillStyle = gr; x.fillRect(0, 0, cw, ch);
  for (let i = 0; i < 90; i++) { x.fillStyle = 'rgba(255,255,255,' + (0.3 + rnd(i + seed) * 0.7) + ')'; x.fillRect(rnd(i * 3 + seed) * cw, rnd(i * 7 + seed) * ch * 0.45, 2, 2); }
  for (let L = 0; L < 3; L++) {
    let bx = -10; const base = ch * (0.5 + L * 0.13), col = ['#1d2350', '#151a3c', '#0c1028'][L];
    while (bx < cw) { const bw = 26 + rnd(bx + L * 99 + seed) * 50, bh = ch * (0.12 + rnd(bx * 1.3 + L + seed) * 0.32) * (1.2 - L * 0.2);
      x.fillStyle = col; x.fillRect(bx, base - bh, bw, ch);
      for (let wy = base - bh + 6; wy < ch; wy += 9) for (let wx = bx + 4; wx < bx + bw - 5; wx += 8) if (rnd(wx * 0.7 + wy * 1.9 + L + seed) > 0.55) { x.fillStyle = ['#ffe9a0', '#fff6d8', '#ffc870', '#bfe6ff'][Math.floor(rnd(wx + wy + seed) * 4)]; x.fillRect(wx, wy, 4, 5); }
      if (rnd(bx + 7 + seed) > 0.75) { x.fillStyle = '#ff3a3a'; x.fillRect(bx + bw / 2 - 2, base - bh - 5, 4, 4); }
      bx += bw + 2 + rnd(bx + seed) * 8; }
  }
}
function goldMan(g, x, y, z, sc) {   // 自分の 金の像
  const gm = grp(g, x, y, z), M = { glow: 0x4a3000 }, C = 0xf4c20d;
  add(gm, G.cyl, 0x2a1a10, [0, 0.35, 0], [0.42, 0.7, 0.42]); add(gm, G.cyl, C, [0, 0.72, 0], [0.45, 0.05, 0.45], null, M);
  add(gm, G.sph, C, [0, 1.25 * sc, 0], [0.42 * sc, 0.5 * sc, 0.36 * sc], null, M); add(gm, G.sph, C, [0, 1.92 * sc, 0], 0.26 * sc, null, M);
  add(gm, G.sph, C, [0, 2.04 * sc, -0.04], [0.27 * sc, 0.2 * sc, 0.3 * sc], null, M);
  for (const s of [-1, 1]) { add(gm, G.cyl, C, [s * 0.14 * sc, 0.88 * sc, 0], [0.1 * sc, 0.34 * sc, 0.1 * sc], null, M); }
  add(gm, G.cyl, C, [-0.45 * sc, 1.62 * sc, 0], [0.08 * sc, 0.55 * sc, 0.08 * sc], [0, 0, 0.5], M);   // 手を あげて いばる
  add(gm, G.sph, C, [-0.6 * sc, 1.88 * sc, 0], 0.09 * sc, null, M);
  add(gm, G.cyl, C, [0.42 * sc, 1.2 * sc, 0.05], [0.08 * sc, 0.42 * sc, 0.08 * sc], [0, 0, -0.9], M);
  return gm;
}
S.kojo = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#8e1020'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#a5162a'; x.fillRect(4, 4, 120, 120); x.strokeStyle = '#d9a520'; x.lineWidth = 3; x.beginPath(); x.moveTo(64, 14); x.lineTo(114, 64); x.lineTo(64, 114); x.lineTo(14, 64); x.closePath(); x.stroke(); x.fillStyle = '#d9a520'; x.beginPath(); x.arc(64, 64, 6, 0, 7); x.fill(); }, [18, 18]);
  // 大きな窓と夜景
  bigPic(g, 34, 13, 1024, 392, function (x, cw, ch) { skyline(x, cw, ch, 3, ['#05081e', '#26205a']); }, [0, 4.0, -13], true);
  t.B(0x241812, [0, 0.25, -6.25], [22, 0.5, 0.3]); t.B(0x241812, [0, 4.55, -6.25], [22, 0.5, 0.3]);
  for (let i = -5; i <= 5; i++) t.B(0xb8860b, [i * 1.6, 2.4, -6.2], [0.08, 4.4, 0.12]);
  t.B(0xb8860b, [0, 2.4, -6.2], [22, 0.05, 0.1]);
  t.B(0x9ab0ff, [0, 2.4, -6.3], [22, 4.4, 0.02], null, { basic: 1, a: 0.06 });
  for (const s of [-1, 1]) { t.B(0x3a2014, [s * 5.6, 2.3, -2], [0.3, 4.6, 9]); for (let i = 0; i < 4; i++) t.B(0x4a2a1a, [s * 5.44, 2.3, -5 + i * 2], [0.04, 4.2, 1.8]); }   // 木の かべ
  t.B(0x1a0e0a, [0, 4.6, -2], [12, 0.1, 9]);
  // シャンデリア
  const ch = grp(g, -2.7, 4.05, -2.8); add(ch, G.cyl, 0xb8860b, [0, 0.45, 0], [0.02, 0.9, 0.02]);
  add(ch, G.tor, 0xf4c20d, [0, 0, 0], [0.55, 0.55, 0.5], [PI / 2, 0, 0], { glow: 0x5a3c00 }); add(ch, G.tor, 0xf4c20d, [0, -0.25, 0], [0.32, 0.32, 0.5], [PI / 2, 0, 0], { glow: 0x5a3c00 });
  const gems = [];
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; gems.push(add(ch, G.sph, 0xfffbe8, [Math.cos(a) * 0.55, -0.12, Math.sin(a) * 0.55], [0.045, 0.08, 0.045], null, { basic: 1 })); add(ch, G.sph, 0xfff2b0, [Math.cos(a) * 0.55, 0.06, Math.sin(a) * 0.55], 0.05, null, { basic: 1 }); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; gems.push(add(ch, G.sph, 0xfffbe8, [Math.cos(a) * 0.32, -0.38, Math.sin(a) * 0.32], [0.04, 0.075, 0.04], null, { basic: 1 })); }
  add(ch, G.sph, 0xfff6cc, [0, -0.5, 0], [0.07, 0.13, 0.07], null, { basic: 1 });
  t.K(0xffe2a0, [-2.7, 2.0, -2.8], [2.4, 3.8, 2.4], null, { basic: 1, a: 0.05 });
  // まん中うしろ: 札束が ぎっしりの 大きな金庫(ゼニマルが つっこむ)
  t.B(0x4a5560, [0, 0.36, -2.3], [1.3, 0.72, 0.95]); t.B(0x3a434c, [0, 0.03, -2.3], [1.36, 0.06, 1.0]);
  t.C(0xcfd8dc, [0, 0.4, -1.81], [0.13, 0.04, 0.13], [PI / 2, 0, 0]); t.C(0x37474f, [0, 0.4, -1.79], [0.03, 0.02, 0.03], [PI / 2, 0, 0]);
  for (const s of [-1, 1]) t.B(0xb0bec5, [s * 0.42, 0.36, -1.82], [0.06, 0.4, 0.04]);
  sign(g, '金庫', { w: 0.36, h: 0.16, bg: '#f4c20d', fg: '#3a2000', p: [0, 0.62, -1.815] });
  t.B(0x3a434c, [0, 1.02, -2.95], [1.3, 0.08, 0.7], [-2.1, 0, 0]);   // あいたふた(うしろへ たおれている)
  for (let i = 0; i < 12; i++) { const bx = -0.45 + (i % 4) * 0.3, bz = -2.6 + Math.floor(i / 4) * 0.28; t.B(0x9ccc65, [bx, 0.76 + (i % 3) * 0.03, bz], [0.24, 0.08 + (i % 3) * 0.05, 0.12]); t.B(0xfff8e1, [bx, 0.8 + (i % 3) * 0.05, bz], [0.06, 0.09 + (i % 3) * 0.05, 0.125]); }
  for (let i = 0; i < 10; i++) t.C(0xf4c20d, [-0.5 + rnd(i + 40) * 1.0, 0.8 + rnd(i) * 0.1, -2.15 - rnd(i + 9) * 0.3], [0.06, 0.02, 0.06], [rnd(i) * 1.5, 0, rnd(i + 2)], { glow: 0x4a3000 });
  // まわりに 札束・金の延べ棒
  for (let i = 0; i < 4; i++) { t.B(0x9ccc65, [-1.15 + i * 0.12, 0.06 + (i % 2) * 0.12, -2.3 + (i % 2) * 0.05], [0.24, 0.1, 0.12], [0, 0.2 * i, 0]); }
  for (let i = 0; i < 5; i++) t.B(0xf4c20d, [1.05 + (i % 3) * 0.17, 0.05 + Math.floor(i / 3) * 0.09, -2.35], [0.15, 0.08, 0.3], null, { glow: 0x5a3c00 });
  // 左うしろ: 自分の 金の像
  const statue = goldMan(g, -2.8, 0, -3.9, 1.0);
  sign(g, '偉大なる\nゼニマル会長', { w: 0.8, h: 0.34, bg: '#2a1a10', fg: '#f4c20d', p: [-2.8, 0.42, -3.47] });
  // 右うしろ: 大きな つくえと 赤いいす
  t.B(0x5a2a14, [2.6, 0.38, -3.6], [2.0, 0.76, 0.9]); t.B(0x7a3a1a, [2.6, 0.78, -3.6], [2.1, 0.05, 1.0]);
  t.B(0xb71c1c, [2.6, 0.75, -4.4], [0.9, 1.5, 0.3]); t.B(0xb71c1c, [2.6, 0.5, -4.1], [0.9, 0.2, 0.6]);
  t.B(0xf4c20d, [2.0, 0.86, -3.5], [0.3, 0.1, 0.2], null, { glow: 0x4a3000 }); t.C(0xf4c20d, [2.0, 0.96, -3.5], [0.05, 0.25, 0.05], [0, 0, PI / 2], { glow: 0x4a3000 });
  sign(g, '会長', { w: 0.5, h: 0.18, bg: '#f4c20d', fg: '#3a2000', p: [2.6, 0.92, -3.12], r: [-0.3, 0, 0] });
  sign(g, '社訓\n金が すべて', { w: 1.0, h: 0.6, bg: '#fffbe8', fg: '#5a1a1a', border: '#b8860b', p: [4.2, 2.6, -6.1] });
  sign(g, '休むな\n帰るな', { w: 0.7, h: 0.5, bg: '#fffbe8', fg: '#5a1a1a', border: '#b8860b', p: [-4.2, 2.6, -6.1] });
  // 金の つぼ(左右)
  for (const s of [-1, 1]) { t.S(0xf4c20d, [s * 4.4, 0.45, -4.6], [0.32, 0.42, 0.32], null, { glow: 0x4a3000 }); t.C(0xf4c20d, [s * 4.4, 0.92, -4.6], [0.16, 0.18, 0.16], null, { glow: 0x4a3000 }); }
  return { bnd: { zMin: -1.45, xMax: 1.3 }, bg: 0x070a22, fog: [0x0b0d2a, 11, 34], hemi: [0xffe6b8, 0x3a1020, 1.25], sun: [0xfff0d0, 1.5, [0.5, 4, 3]],
    update: function (T) { ch.rotation.z = Math.sin(T * 0.8) * 0.02; ch.rotation.y = T * 0.15; statue.rotation.y = Math.sin(T * 0.4) * 0.15; } };
};


/* 作者の作業部屋(NOBU 用) */
S.sakusha = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#b98a5a'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#a2764a'; x.lineWidth = 3; for (let i = 0; i < 128; i += 32) { x.beginPath(); x.moveTo(0, i); x.lineTo(128, i); x.stroke(); } x.beginPath(); x.moveTo(64, 0); x.lineTo(64, 32); x.moveTo(20, 32); x.lineTo(20, 64); x.moveTo(90, 64); x.lineTo(90, 96); x.stroke(); }, [14, 14]);
  t.B(0xe9e2d4, [0, 2, -4.2], [16, 4.4, 0.1]); t.B(0xcbbfa8, [0, 0.1, -4.14], [16, 0.2, 0.06]); t.B(0xf2ede2, [0, 3.9, -2], [16, 0.06, 6]);
  // つくえ・パソコン(画面に このゲーム)
  t.B(0x8a6a48, [-1.5, 0.74, -3.6], [1.8, 0.06, 0.8]); for (const p of [[-2.3, -3.9], [-0.7, -3.9], [-2.3, -3.3], [-0.7, -3.3]]) t.B(0x6a5038, [p[0], 0.37, p[1]], [0.06, 0.74, 0.06]);
  t.B(0x222831, [-1.5, 1.2, -3.85], [1.0, 0.6, 0.05]); t.B(0x222831, [-1.5, 0.84, -3.85], [0.1, 0.16, 0.08]);
  sign(g, '殴られ屋', { w: 0.92, h: 0.52, bg: '#140c2a', fg: '#ffe14a', p: [-1.5, 1.2, -3.82], glow: 1 });
  t.B(0x444a52, [-1.5, 0.79, -3.45], [0.5, 0.02, 0.18]); t.C(0xffffff, [-0.85, 0.83, -3.45], [0.045, 0.1, 0.045]); t.C(0x5a3a22, [-0.85, 0.885, -3.45], [0.038, 0.01, 0.038]);
  t.B(0x37474f, [-1.5, 0.48, -2.9], [0.5, 0.08, 0.5]); t.B(0x37474f, [-1.5, 0.85, -2.66], [0.5, 0.62, 0.06]); t.C(0x555555, [-1.5, 0.23, -2.9], [0.03, 0.46, 0.03]);
  // たな(今まで作ったもの)・はり紙
  t.B(0x9a7a56, [1.9, 1.1, -3.95], [1.3, 2.2, 0.35]);
  for (let r = 0; r < 4; r++) { t.B(0x7a5e40, [1.9, 0.3 + r * 0.52, -3.9], [1.24, 0.04, 0.34]); for (let i = 0; i < 6; i++) t.B([0xef5350, 0xffca28, 0x66bb6a, 0x42a5f5, 0xab47bc, 0xff8a65][(i + r * 2) % 6], [1.38 + i * 0.2, 0.47 + r * 0.52, -3.84], [0.14, 0.28 + rnd(i + r * 6) * 0.08, 0.2]); }
  [['しめきり\nきょう', '#fff59d', '#c62828', -0.3, 2.35, 0.5], ['バグ 0件\n(うそ)', '#c8e6c9', '#1b5e20', 0.35, 2.3, 0.5], ['つぎ\n何つくる?', '#bbdefb', '#0d47a1', 0.35, 1.7, 0.5], ['ねむい', '#ffe0b2', '#e65100', -0.3, 1.75, 0.42]].forEach(function (d, i) { sign(g, d[0], { w: d[5], h: d[5] * 0.82, bg: d[1], fg: d[2], p: [d[3], d[4], -4.13], r: [0, 0, (i % 2 ? 0.06 : -0.05)] }); });
  sign(g, 'ゲーム せいさく中', { w: 1.5, h: 0.34, bg: '#ff5aa5', fg: '#fff', p: [-1.5, 2.55, -4.13], glow: 1 });
  // まど(夜)・観葉植物・ダンボール
  t.B(0x1a2550, [3.6, 2.2, -4.12], [1.3, 1.5, 0.04], null, { basic: 1 }); t.B(0xffffff, [3.6, 2.2, -4.1], [1.36, 0.05, 0.05]); t.B(0xffffff, [3.6, 2.2, -4.1], [0.05, 1.56, 0.05]); t.S(0xfff2b0, [3.9, 2.6, -4.09], 0.12, null, { basic: 1 });
  t.C(0x8d6e63, [-3.2, 0.25, -3.6], [0.22, 0.5, 0.22]); t.S(0x388e3c, [-3.2, 1.0, -3.6], [0.42, 0.65, 0.42]);
  t.B(0xc49a6c, [1.45, 0.2, -2.9], [0.55, 0.4, 0.45], [0, 0.3, 0]); t.B(0xc49a6c, [1.5, 0.55, -2.95], [0.45, 0.3, 0.4], [0, -0.2, 0]);
  t.B(0xffffff, [0, 3.84, -2.4], [1.4, 0.05, 0.3], null, { basic: 1 });
  // 第7弾: 画面の青い光・机のライトの光だまり・かべの電球の列・窓の夜景・コーヒーの湯気・ほこり
  glow(g, 0x8ac8ff, [-1.5, 1.2, -3.75], [1.9, 1.3], 0.5); pool(g, 0x8ac8ff, [-1.5, 0.77, -3.55], [1.6, 0.7], 0.3); pool(g, 0x8ac8ff, [-1.5, 0.015, -2.9], [2.2, 1.6], 0.18);
  t.C(0x37474f, [-2.2, 0.8, -3.75], [0.11, 0.03, 0.11]); t.C(0x37474f, [-2.2, 1.05, -3.75], [0.015, 0.5, 0.015], [0, 0, 0.25]); t.C(0x37474f, [-2.08, 1.35, -3.7], [0.015, 0.36, 0.015], [0, 0, -0.9]);
  t.K(0xffb300, [-1.92, 1.36, -3.66], [0.12, 0.14, 0.12], [0, 0, -0.5]); glow(g, 0xffd890, [-1.88, 1.28, -3.62], 0.7, 0.65); pool(g, 0xffd890, [-1.9, 0.775, -3.55], [0.9, 0.7], 0.35);
  const bulbs = [0xff6f91, 0xffd54f, 0x7ad0ff, 0x9cff8a];
  for (let i = 0; i < 16; i++) { const x = -3.4 + i * 0.45, y = 3.45 - Math.sin(i / 15 * PI) * 0.22; t.S(bulbs[i % 4], [x, y, -4.1], 0.04, null, { basic: 1 }); if (i % 2 === 0) glow(g, bulbs[i % 4], [x, y, -4.05], 0.34, 0.65); }
  for (let i = 0; i < 15; i++) t.C(0x2a2a2a, [-3.4 + i * 0.45 + 0.225, 3.45 - Math.sin((i + 0.5) / 15 * PI) * 0.22 + 0.02, -4.11], [0.006, 0.46, 0.006], [0, 0, PI / 2]);
  for (let i = 0; i < 10; i++) t.B(0xffe082, [3.15 + rnd(i) * 0.9, 1.6 + rnd(i + 3) * 0.5, -4.09], [0.06, 0.08, 0.01], null, { basic: 1 });
  glow(g, 0x6a8aff, [3.6, 2.2, -4.0], [1.8, 2.0], 0.25);
  const steam = []; for (let i = 0; i < 3; i++) { const sp = glow(g, 0xffffff, [-0.85, 0.95, -3.45], 0.1, 0.3); sp.material.blending = THREE.NormalBlending; steam.push(sp); }
  const dust = motes(g, { n: 26, box: [-3, 2.5, 0.4, 3.2, -3.8, -1], color: 0xfff0d0, size: 0.03, a: 0.5, v: [0.02, 0.02, 0], wob: 0.1 });
  return { bake: true, look: { rim: [0x9fd0ff, 0.6], fill: [0x8ac8ff, 0.35, [-2, 1.2, -1]], exp: 1.04 },
    bnd: { zMin: -2.0, xMax: 1.0 }, bg: 0xe9e2d4, fog: [0xe9e2d4, 9, 30], hemi: [0xfff6e6, 0x8a6a4a, 1.2], sun: [0xfff2dc, 1.3, [0.5, 3, 3]],
    update: function (T, dt) { dust.update(T, dt); steam.forEach(function (s, i) { const k = (T * 0.3 + i * 0.33) % 1; s.position.set(-0.85 + Math.sin(T * 2 + i) * 0.03, 0.95 + k * 0.45, -3.45); s.scale.setScalar(0.08 + k * 0.18); s.material.opacity = 0.35 * Math.sin(k * PI); }); } };
};

/* 特別ステージ: 夜の屋上ヘリポート(ゼニマル殴り放題)。顔が画面いっぱいなので、まわりに 街の明かり・動くサーチライト・金のヘリ */
S.room = function (g) {
  const t = tools(g);
  t.floor(function (x) { x.fillStyle = '#3a3f4a'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#434957'; for (let i = 0; i < 30; i++) x.fillRect(rnd(i) * 128, rnd(i + 70) * 128, 3, 3); }, [16, 16]);
  // ヘリポートの 丸と H
  t.C(0xf7c600, [0, 0.012, -1.6], [2.4, 0.01, 2.4]); t.C(0x3a3f4a, [0, 0.016, -1.6], [2.2, 0.01, 2.2]);
  t.B(0xf7f7f7, [-0.55, 0.02, -1.6], [0.26, 0.01, 1.6]); t.B(0xf7f7f7, [0.55, 0.02, -1.6], [0.26, 0.01, 1.6]); t.B(0xf7f7f7, [0, 0.02, -1.6], [1.1, 0.01, 0.26]);
  const edge = []; for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; edge.push(t.S(0x7dff8a, [Math.cos(a) * 2.6, 0.05, -1.6 + Math.sin(a) * 2.6], 0.05, null, { basic: 1 })); }
  // まわりの 低い さく
  for (const s of [-1, 1]) t.B(0x9aa4b0, [s * 4.2, 0.5, -2], [0.05, 0.05, 9]); t.B(0x9aa4b0, [0, 0.5, -6.5], [8.4, 0.05, 0.05]);
  // 遠くの 夜景(下に 街の明かり)と 月
  bigPic(g, 46, 16, 1024, 356, function (x, cw, ch) { skyline(x, cw, ch, 21, ['#020414', '#1c1648']); }, [0, 2.6, -18], true);
  t.S(0xfff6d0, [5.5, 7.5, -16], 0.9, null, { basic: 1 }); t.S(0xfff6d0, [5.5, 7.5, -16.2], 1.4, null, { basic: 1, a: 0.12 });
  const city = []; for (let i = 0; i < 60; i++) city.push(t.S([0xffe9a0, 0xffc870, 0xbfe6ff, 0xff8a8a][i % 4], [(rnd(i) - 0.5) * 30, -0.6 - rnd(i + 3) * 2, -8 - rnd(i + 5) * 8], 0.05 + rnd(i + 8) * 0.05, null, { basic: 1 }));
  // 金の 自家用ヘリ(うしろ)
  const heli = grp(g, 2.6, 0, -4.6); heli.rotation.y = -0.5;
  add(heli, G.sph, 0xf4c20d, [0, 0.75, 0], [0.9, 0.62, 0.62], null, { glow: 0x4a3000 }); add(heli, G.sph, 0x6ab0ff, [0.5, 0.85, 0], [0.42, 0.36, 0.5], null, { a: 0.7 });
  add(heli, G.cyl, 0xf4c20d, [-1.3, 0.85, 0], [0.09, 1.4, 0.09], [0, 0, PI / 2], { glow: 0x4a3000 }); add(heli, G.box, 0xf4c20d, [-2.0, 1.05, 0], [0.08, 0.5, 0.3], null, { glow: 0x4a3000 });
  for (const s of [-1, 1]) add(heli, G.box, 0x37474f, [0, 0.05, s * 0.45], [1.4, 0.05, 0.06]);
  add(heli, G.cyl, 0x37474f, [0, 1.42, 0], [0.04, 0.18, 0.04]);
  const rotor = grp(heli, 0, 1.52, 0); add(rotor, G.box, 0x222831, [0, 0, 0], [3.2, 0.03, 0.14]); add(rotor, G.box, 0x222831, [0, 0, 0], [0.14, 0.03, 3.2]);
  sign(heli, 'ZENI', { w: 0.6, h: 0.22, bg: '#f4c20d', fg: '#5a1f8a', p: [-0.2, 0.75, 0.63] });
  // うごく サーチライト
  const beams = []; for (const s of [-1, 1]) { const b = grp(g, s * 3.2, 0, -6); add(b, G.cyl, 0x37474f, [0, 0.3, 0], [0.18, 0.6, 0.18]); const c = add(b, G.cone, 0xfff4c0, [0, 3.6, 0], [1.4, 6.6, 1.4], [PI, 0, 0], { basic: 1, a: 0.07 }); beams.push({ g: b, s: s }); }
  // 「特別ステージ」の ネオン
  sign(g, '★ 特別ステージ ★', { w: 2.4, h: 0.4, bg: '#140a2a', fg: '#ffd54f', border: '#ff5aa5', p: [0, 3.35, -4.6], glow: 1 });
  const twk = []; for (let i = 0; i < 22; i++) { const m = add(g, G.sph, [0xffe14a, 0xfff6c0, 0xffb300][i % 3], [(rnd(i) - 0.5) * 6, 0.4 + rnd(i + 7) * 3.6, -1.6 - rnd(i + 3) * 2.4], 0.025 + rnd(i + 5) * 0.035, null, { basic: 1 }); m.userData.o = rnd(i + 11); twk.push(m); }   // 金色の きらきら
  return { bnd: { zMin: 0, xMax: 0 }, bg: 0x05071c, fog: [0x0a0a26, 9, 40], hemi: [0xfff0dc, 0x2a2a4a, 1.3], sun: [0xfff4e8, 1.5, [0.6, 1.2, 3]],
    update: function (T) {
      rotor.rotation.y = T * 1.2;
      beams.forEach(function (b, i) { b.g.rotation.z = b.s * (0.35 + Math.sin(T * 0.6 + i * 2) * 0.3); b.g.rotation.x = 0.15 * Math.sin(T * 0.45 + i); });
      edge.forEach(function (m, i) { m.visible = ((Math.floor(T * 6) + i) % 4) !== 0; });
      twk.forEach(function (m, i) { m.position.y = 0.3 + ((m.userData.o * 4 + T * (0.2 + (i % 5) * 0.05)) % 4); });
    } };
};

export function buildStage(id) {
  const g = new THREE.Group();
  matNS('s');   // 背景の材質は キャラと分ける(キャラだけに つや・ふちの光を足すため)
  let spec; try { spec = (S[id] || S.ring)(g); } finally { matNS(''); }
  spec.group = g;
  g.traverse(function (m) { if (m.isMesh) m.matrixAutoUpdate = true; });
  if (spec.bake) spec.baked = bake(g);   // 第7弾: 動かない形を まとめて 軽くする(bake: true の背景だけ)
  return spec;
}
