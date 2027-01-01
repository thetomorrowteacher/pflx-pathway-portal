// "Game Scene in 8 Steps": an original street scene that gets better one layer at a time.
// A mail courier rides a paper kite down a rainy market street. set(0) is plain blocks, set(1) to set(8) add one layer each.
// Build: see scripts/modules/scene8/README.md. Everything here is made in code: no downloaded models, pictures or characters.
import * as T from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

const seeded = s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x6d2b79f5 | 0, (s ^ (s >>> 13)) >>> 0) / 4294967296);
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c };
const tex = (c, srgb, rep) => { const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...rep) } return t };
const sky = (...c) => tex(cv(8, 256, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); c.forEach((x, i) => l.addColorStop(i / (c.length - 1), x)); g.fillStyle = l; g.fillRect(0, 0, w, h) }), true);
const glowTex = () => tex(cv(128, 128, (g, w) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w) }));

export function mount(el, opt = {}) {
  const still = !!opt.still, canvas = document.createElement('canvas');
  const R = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: !!opt.keep });
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); R.toneMapping = T.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  el.append(canvas);
  const S = new T.Scene(), cam = new T.PerspectiveCamera(46, 16 / 9, .1, 120), rnd = seeded(11);
  const clay = new T.MeshStandardMaterial({ color: 0xb9c1cd, roughness: 1 }), clay2 = new T.MeshStandardMaterial({ color: 0x86c5d8, roughness: 1, side: T.DoubleSide });
  const L = Array.from({ length: 9 }, () => []);              // L[n] shows from step n on
  const only = [[], [], [], []];                                // only[n] hides once step n is on
  const swaps = [];                                             // [mesh, plain material, real material]: real from step 4 on
  const at = (n, o, p = S) => { L[n].push(o); p.add(o); return o };
  const until = (n, o, p = S) => { only[n].push(o); p.add(o); return o };
  const mesh = (g, real, plain = clay) => { const m = new T.Mesh(g, plain); m.castShadow = m.receiveShadow = true; swaps.push([m, plain, real]); return m };
  const std = (color, roughness, metalness = 0, o = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...o });

  /* light */
  const hemi = new T.HemisphereLight(0xdfe9ff, 0x6c6f7a, 1.5), sun = new T.DirectionalLight(0xffffff, 2.4); sun.position.set(9, 18, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 16, bottom: -14, far: 60 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04; S.add(hemi, sun);
  const skies = { plain: sky('#8f9bad', '#c9d1db', '#dfe4ea'), dusk: sky('#3b4f7d', '#8f86a8', '#e9b99b', '#f3cda6'), night: sky('#070b22', '#14204a', '#33346b', '#5a4379') };
  // a tiny room of light panels gives metal and wet things something to show
  const pm = new T.PMREMGenerator(R), es = new T.Scene(), panel = (c, k, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m) };
  es.background = new T.Color(0x2c3862); panel('#ffd9a8', 7, -6, 3, 2, 3, 5); panel('#8fd8ff', 6, 6, 4, -2, 3, 6); panel('#ffffff', 3, 0, 9, 0, 8, 5); panel('#ff7fb0', 3, 2, 1, 8, 4, 2);
  const env = pm.fromScene(es, .03).texture; pm.dispose();

  /* ground */
  const noise = (n, a, b, dots) => cv(n, n, (g, w) => { g.fillStyle = a; g.fillRect(0, 0, w, w); for (let i = 0; i < dots; i++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},${rnd() * b})`; const s = 1 + rnd() * 3; g.fillRect(rnd() * w, rnd() * w, s, s) } });
  const stone = cv(256, 256, (g, w) => { g.fillStyle = '#3e434d'; g.fillRect(0, 0, w, w); for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { const v = 76 + rnd() * 34; g.fillStyle = `rgb(${v},${v + 4},${v + 12})`; g.fillRect(x * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28) } });
  const ground = mesh(new T.PlaneGeometry(70, 70), std(0xffffff, .82, 0, { map: tex(stone, true, [22, 22]), bumpMap: tex(stone, false, [22, 22]), bumpScale: 1.2 })); ground.rotation.x = -Math.PI / 2; ground.castShadow = false; S.add(ground);

  /* buildings: the same plots, first as blocks, then made by rules */
  const plots = []; for (const side of [-1, 1]) { let z = 7; while (z > -34) { const d = 4.2 + rnd() * 2.6, h = 6 + rnd() * 6.5, w = 5 + rnd() * 2; plots.push({ side, x: side * (5.6 + w / 2), z: z - d / 2, w, h, d, i: plots.length }); z -= d + (rnd() > .7 ? 1 : .08) } }
  const wallC = [0xb5523f, 0x3f7f86, 0xc98f3f, 0x6a5a94, 0x8a9a63, 0xa84e68, 0x4d6a9a, 0xbf7350];
  const plaster = noise(256, '#e9e4dc', .09, 2600), B = {}, M4 = new T.Matrix4(), Q = new T.Quaternion(), put = (k, x, y, z, w, h, d, c = 0xffffff) => (B[k] = B[k] || []).push([x, y, z, w, h, d, c]);
  plots.push({ side: 0, x: 0, z: -39, w: 24, h: 6, d: 3, i: 6 });
  for (const p of plots) {
    const block = new T.Mesh(new T.BoxGeometry(p.w, p.h, p.d), clay); block.castShadow = block.receiveShadow = true; block.position.set(p.x, p.h / 2, p.z); until(2, block);
    const g = new T.BoxGeometry(p.w, p.h, p.d), t = tex(plaster, true, [2, 3]), wall = mesh(g, std(wallC[p.i % 8], .92, 0, { map: t, bumpMap: t, bumpScale: .8 })); wall.position.copy(block.position); at(2, wall);
    if (!p.side) continue;
    const s = -p.side, fx = p.x + s * p.w / 2, cols = Math.max(2, Math.round(p.d / 1.5)), rows = Math.floor((p.h - 2.9) / 1.75), step = p.d / cols;
    put('roof', p.x, p.h + .12, p.z, p.w + .5, .24, p.d + .1, 0x4a4f5c);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const y = 3.75 + r * 1.75, z = p.z - p.d / 2 + (c + .5) * step, on = rnd();
      put('frame', fx + s * .05, y, z, .14, 1.16, .84, 0xf0e6d6); put(on > .45 ? 'lit' : 'pane', fx + s * .09, y, z, .1, 1, .68, [0xffc46b, 0xffdf9e, 0xff9d5c, 0x9fe8ff][Math.floor(rnd() * 4)]);
      put('frame', fx + s * .14, y, z, .04, 1, .05, 0xf0e6d6);
      if (rnd() > .68) { put('metal', fx + s * .45, y - .68, z, .9, .08, 1.15, 0x59606e); for (let k = 0; k < 5; k++) put('metal', fx + s * .88, y - .36, z - .5 + k * .25, .04, .6, .04, 0x59606e); put('metal', fx + s * .88, y - .06, z, .05, .05, 1.1, 0x59606e); if (rnd() > .4) put('leaf', fx + s * .6, y - .46, z + .2, .34, .36, .5, 0x4d8f4a) }
    }
    const ac = [0xe8604c, 0x2fa7a0, 0xf2b23e, 0xd8d2c4][p.i % 4]; for (let k = 0; k < Math.round(p.d / .5); k++) put('awning', fx + s * .75, 2.62, p.z - p.d / 2 + .35 + k * .5, 1.5, .09, .48, k % 2 ? 0xf6efe2 : ac);
    put('shop', fx + s * .04, 1.25, p.z, .1, 1.9, p.d * .74, 0xffcf87); for (let k = 0; k < 4; k++) put('crate', fx + s * (.5 + rnd() * .5), .26, p.z - p.d * .32 + k * p.d * .2, .5, .5 + rnd() * .2, .5, [0x9b6a3c, 0x85552e, 0xb07c48][k % 3]);
    if (rnd() > .35) put('sign', fx + s * .75, 4.2 + rnd() * 1.6, p.z + p.d * .3, 1.1, 1.5 + rnd(), .16, [0xff5d8f, 0x3de0ff, 0xffb547, 0x8dff9c][p.i % 4]);
    put('metal', fx + s * .12, p.h / 2, p.z + p.d / 2 - .12, .14, p.h, .14, 0x59606e);
    if (rnd() > .45) { put('crate', p.x + s * 1, p.h + .9, p.z, 1.3, 1.3, 1.3, 0x7d5636); put('roof', p.x + s * 1, p.h + 1.65, p.z, 1.6, .2, 1.6, 0x4a4f5c) }
  }
  const box = new T.BoxGeometry(1, 1, 1), glass = std(0x25324a, .08, .6), matOf = { frame: std(0xffffff, .6), pane: glass, lit: glass.clone(), metal: std(0xffffff, .35, .9), roof: std(0xffffff, .7), leaf: std(0xffffff, .9), awning: std(0xffffff, .85), crate: std(0xffffff, .8), shop: std(0xffffff, .15, .2), sign: std(0xffffff, .3) };
  matOf.lit.color.set(0xffffff);
  const signT = tex(cv(128, 192, (g, w, h) => { g.fillStyle = '#555'; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 9; g.strokeRect(10, 10, w - 20, h - 20); g.beginPath(); g.ellipse(58, 66, 26, 15, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(78, 66); g.lineTo(102, 48); g.lineTo(102, 84); g.fill(); for (const y of [112, 134, 156]) g.fillRect(30, y, y === 134 ? 46 : 68, 9) }), true); matOf.sign.map = signT;
  const shopT = tex(cv(256, 128, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#fff'); l.addColorStop(1, '#8a6a4a'); g.fillStyle = l; g.fillRect(0, 0, w, h); for (const y of [44, 84]) { g.fillStyle = '#4a3320'; g.fillRect(0, y, w, 5); for (let x = 6; x < w - 10;) { const a = 8 + rnd() * 12, b = 12 + rnd() * 18; g.fillStyle = ['#b5523f', '#3f7f86', '#d8b04a', '#5a7a4a', '#70508c'][Math.floor(rnd() * 5)]; g.fillRect(x, y - b, a, b); x += a + 3 + rnd() * 9 } } g.fillStyle = '#3a2a1e'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 10, w, 10); for (const x of [0, 82, 168, 250]) g.fillRect(x, 0, 6, h) }), true); matOf.shop.map = matOf.shop.emissiveMap = shopT; const inst = {};
  for (const k in B) { const m = new T.InstancedMesh(box, clay, B[k].length); B[k].forEach((b, i) => { M4.compose(new T.Vector3(b[0], b[1], b[2]), Q.identity(), new T.Vector3(b[3], b[4], b[5])); m.setMatrixAt(i, M4); m.setColorAt(i, new T.Color(b[6])) }); m.castShadow = k !== 'frame' && k !== 'pane'; m.receiveShadow = true; m.userData.ic = m.instanceColor; m.frustumCulled = false; inst[k] = m; swaps.push([m, clay, matOf[k]]); at(2, m) }

  /* cloth: points joined by sticks. Used for the banners and for the kite's long tail */
  const cloths = [], wind = new T.Vector3();
  function cloth(nx, ny, w, h, pins, real, rest) {
    const g = new T.PlaneGeometry(w, h, nx, ny), P = g.attributes.position, n = P.count, X = new Float32Array(P.array), m = mesh(g, real, clay2); if (rest) for (let i = 0; i < n; i++) rest(X, i * 3);
    const O = new Float32Array(X), pin = []; for (let i = 0; i < n; i++) if (pins(i, nx + 1)) pin.push(i); const st = []; const link = (a, b) => st.push([a, b, Math.hypot(X[a * 3] - X[b * 3], X[a * 3 + 1] - X[b * 3 + 1], X[a * 3 + 2] - X[b * 3 + 2])]);
    for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) { const i = y * (nx + 1) + x; if (x < nx) link(i, i + 1); if (y < ny) link(i, i + nx + 1); if (x < nx && y < ny) { link(i, i + nx + 2); link(i + 1, i + nx + 1) } }
    const c = { m, X, O, pin, st, n, home: new Float32Array(X), push: () => wind }; m.frustumCulled = false; cloths.push(c); return c }
  function stepCloth(c, t) { const { X, O, n } = c, isPin = new Set(c.pin), dt2 = 1 / 3600;
    for (let i = 0; i < n; i++) { const k = i * 3; if (isPin.has(i)) { X[k] = O[k] = c.home[k]; X[k + 1] = O[k + 1] = c.home[k + 1]; X[k + 2] = O[k + 2] = c.home[k + 2]; continue }
      const f = c.push(t, i), gust = .6 + .6 * Math.sin(t * 2.1 + X[k] * .9 + X[k + 1] * 1.3) + .3 * Math.sin(t * 5.3 + i); for (let a = 0; a < 3; a++) { const v = (X[k + a] - O[k + a]) * .985; O[k + a] = X[k + a]; X[k + a] += v + (f.getComponent(a) * (a === 1 ? 1 : gust) + (a === 1 ? -(c.grav ?? 9) : 0)) * dt2 } }
    for (let r = 0; r < 5; r++) for (const [a, b, len] of c.st) { const i = a * 3, j = b * 3, dx = X[j] - X[i], dy = X[j + 1] - X[i + 1], dz = X[j + 2] - X[i + 2], d = Math.hypot(dx, dy, dz) || 1e-6, pa = isPin.has(a), pb = isPin.has(b); if (pa && pb) continue; const q = (d - len) / d * (pa || pb ? 1 : .5); if (!pa) { X[i] += dx * q; X[i + 1] += dy * q; X[i + 2] += dz * q } if (!pb) { X[j] -= dx * q; X[j + 1] -= dy * q; X[j + 2] -= dz * q } } }
  const showCloth = c => { c.m.geometry.attributes.position.array.set(c.X); c.m.geometry.attributes.position.needsUpdate = true; c.m.geometry.computeVertexNormals() };
  const weave = tex(cv(64, 64, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.fillStyle = 'rgba(0,0,0,.13)'; for (let i = 0; i < w; i += 4) { g.fillRect(i, 0, 1, w); g.fillRect(0, i, w, 1) } }), true, [6, 5]);
  const fabric = c => std(c, .9, 0, { side: T.DoubleSide, map: weave });
  [[-2.9, 7.4, -3.5, 2.5, 2.4, 0xe8604c], [.2, 7.9, -8, 2.9, 2.7, 0xf2b23e], [3.1, 7.2, -3.5, 2.2, 2.2, 0x2fa7a0], [-1.6, 8.3, -14, 2.8, 2.5, 0xa77bdc]].forEach(([x, y, z, w, h, col], i) => {
    const flat = new T.Mesh(new T.BoxGeometry(w, h, .06), clay2); flat.position.set(x, y - h / 2, z); flat.castShadow = true; until(1, flat);
    const c = cloth(12, 10, w, h, (k, r) => k < r, fabric(col)); c.m.position.copy(flat.position); c.push = () => wind.set(.5, 0, 6 + i * .7); at(1, c.m);
    if (i !== 2) { const rope = mesh(new T.CylinderGeometry(.025, .025, 12.4, 6), std(0x2b2f3a, .8)); rope.rotation.z = Math.PI / 2; rope.position.set(0, y, z); S.add(rope) } });

  /* the kite and the courier */
  const fly = new T.Group(); S.add(fly); fly.rotation.y = -.95; const ride = new T.Group(); fly.add(ride); ride.scale.setScalar(1.3);
  const boardG = new T.BufferGeometry(); { const v = [[0, .16, 1.75], [1.3, .3, .1], [0, 0, .1], [-1.3, .3, .1], [0, .05, -1.5]]; const f = [[0, 1, 2], [0, 2, 3], [2, 1, 4], [3, 2, 4]], p = [], u = []; for (const t of f) for (const i of t) { p.push(...v[i]); u.push(v[i][0] / 2.6 + .5, v[i][2] / 3.3 + .5) } boardG.setAttribute('position', new T.Float32BufferAttribute(p, 3)); boardG.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); boardG.computeVertexNormals() }
  const paper = tex(cv(256, 256, (g, w) => { g.fillStyle = '#fff3d9'; g.fillRect(0, 0, w, w); g.fillStyle = '#ff6a4d'; g.beginPath(); g.moveTo(0, 128); g.lineTo(128, 60); g.lineTo(256, 128); g.lineTo(128, 100); g.fill(); g.fillStyle = '#2fa7a0'; g.beginPath(); g.arc(128, 178, 24, 0, 7); g.fill() }), true); paper.flipY = false;
  const board = mesh(boardG, std(0xffffff, .75, 0, { map: paper, side: T.DoubleSide }), clay2); ride.add(board); const spar = mesh(new T.CylinderGeometry(.03, .03, 3.3, 8), std(0x9b6a3c, .5), clay2); spar.rotation.x = Math.PI / 2 - .03; spar.position.set(0, .03, .1); ride.add(spar);
  const tailFlat = new T.Mesh(new T.BoxGeometry(.34, .03, 3.8), clay2); tailFlat.position.set(0, .05, -3.4); until(1, tailFlat, ride);
  const tail = cloth(1, 26, .36, 4.4, (k, r) => k < r, fabric(0xff6a4d), (X, k) => { X[k + 2] = X[k + 1] - 2.2 - 1.5; X[k + 1] = .05 }); tail.grav = -.6; tail.push = (t, i) => wind.set(Math.sin(t * 2.2 - i * .16) * 7, Math.sin(t * 3 - i * .2) * 11, -13); at(1, tail.m, ride);
  // blocks first
  const bl = new T.Group(); until(3, bl, ride); [[0, .42, 0, .2, .8, .24, -.17], [0, .42, 0, .2, .8, .24, .17], [0, 1.18, 0, .62, .74, .36, 0], [0, 1.82, 0, .42, .42, .4, 0], [0, 1.2, 0, .16, .74, .2, -.42], [0, 1.2, 0, .16, .74, .2, .42]].forEach(([, y, z, w, h, d, x]) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), clay2); m.castShadow = true; m.position.set(x, y + .1, z); bl.add(m) });
  // then a body with joints: each group turns at its joint
  const coat = std(0xffc21f, .32, 0), skin = std(0xa86f4c, .6), dark = std(0x263049, .7), boot = std(0xd8452f, .25), hair = std(0x1b1620, .8), bag = std(0x6d4526, .55), white = std(0xfff6e6, .8);
  const rig = new T.Group(); at(3, rig, ride); const J = (p, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g }, add = (p, g, m, x = 0, y = 0, z = 0) => { const o = mesh(g, m, clay2); o.position.set(x, y, z); p.add(o); return o }, cap = (r, l) => new T.CapsuleGeometry(r, l, 6, 14);
  const hips = J(rig, 0, .92, 0), spine = J(hips, 0, .04, 0), neck = J(spine, 0, .66, 0);
  add(spine, new T.LatheGeometry([[.001, .7], [.13, .68], [.22, .56], [.25, .3], [.3, .02], [.37, -.2], [.35, -.21]].map(p => new T.Vector2(...p)), 24), coat).scale.z = .8;
  add(neck, new T.SphereGeometry(.2, 24, 18), skin, 0, .2, .03); add(neck, new T.SphereGeometry(.255, 24, 18, 0, 7, 0, 2.1), coat, 0, .22, -.05).rotation.x = -.5; add(neck, new T.SphereGeometry(.205, 20, 10, 0, 7, 0, 1.05), hair, 0, .225, .035).rotation.x = .25;
  for (const s of [-1, 1]) { add(neck, new T.SphereGeometry(.042, 12, 10), white, s * .078, .205, .195); add(neck, new T.SphereGeometry(.026, 10, 8), hair, s * .08, .203, .222); add(neck, new T.SphereGeometry(.024, 8, 6), skin, 0, .155, .235) }
  const limb = (p, x, y, l1, l2, r, m1, m2, end) => { const a = J(p, x, y, 0); add(a, cap(r, l1 - r), m1, 0, -l1 / 2, 0); const b = J(a, 0, -l1, 0); add(b, cap(r * .88, l2 - r), m2, 0, -l2 / 2, 0); end(b, l2); return [a, b] };
  const hand = (b, l) => add(b, new T.SphereGeometry(.075, 12, 10), skin, 0, -l - .03, 0), foot = (b, l) => { const f = add(b, cap(.1, .16), boot, 0, -l, .07); f.rotation.x = Math.PI / 2; add(b, cap(.11, .16), boot, 0, -l + .16, 0) };
  const aL = limb(spine, .25, .56, .32, .3, .085, coat, coat, hand), aR = limb(spine, -.25, .56, .32, .3, .085, coat, coat, hand), lL = limb(hips, .14, 0, .42, .44, .1, dark, dark, foot), lR = limb(hips, -.14, 0, .42, .44, .1, dark, dark, foot);
  add(spine, new T.BoxGeometry(.16, .32, .4), bag, .34, -.04, -.04); add(spine, new T.BoxGeometry(.05, .2, .28), white, .33, .16, -.04); const strap = add(spine, new T.TorusGeometry(.33, .022, 6, 30), bag, .03, .28, 0); strap.rotation.set(0, Math.PI / 2 - 1.57, .75); strap.scale.set(.85, 1.1, .8);

  /* lamps: posts belong to the rules of step 2, their light to step 5 */
  const lampP = []; for (const z of [3, -5, -13, -21]) for (const s of [-1, 1]) lampP.push([s * 4.5, z + (s > 0 ? -3.5 : 0)]);
  const bulb = std(0xffe0a8, .4), lampM = []; for (const [x, z] of lampP) { const g = new T.Group(); g.position.set(x, 0, z); at(2, g); const post = mesh(new T.CylinderGeometry(.05, .09, 3.6, 10), std(0x2d3340, .35, .9)); post.position.y = 1.8; g.add(post); const lan = mesh(new T.SphereGeometry(.28, 18, 14), bulb); lan.scale.y = 1.2; lan.position.y = 3.85; lan.castShadow = false; g.add(lan); lampM.push(lan) }
  const gt = glowTex(), halo = (x, y, z, s, c, o, n = 5) => { const h = new T.Sprite(new T.SpriteMaterial({ map: gt, color: c, opacity: o, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false })); h.scale.setScalar(s); h.position.set(x, y, z); return at(n, h) };
  lampP.forEach(([x, z]) => halo(x, 3.85, z, 2.6, 0xffa850, .42)); (B.sign || []).forEach(b => halo(b[0], b[1], b[2] + .1, 3, b[6], .16));
  [[-4, 3.6, 1.5], [4, 3.6, -2.5], [-4, 3.6, -8]].forEach(p => { const l = new T.PointLight(0xffa658, 15, 15, 1.7); l.position.set(...p); at(5, l) }); const rim = new T.PointLight(0x58c8ff, 20, 8, 1.5); rim.position.set(-2.5, 5.4, .5); at(5, rim); const fill = new T.PointLight(0xffd2a0, 9, 7, 1.5); fill.position.set(-.6, 4.4, 6.6); at(5, fill);

  /* fog: thick air plus soft moving clouds and cones of light */
  const puff = tex(cv(256, 128, (g, w, h) => { for (let i = 0; i < 26; i++) { const x = 50 + rnd() * 156, y = 44 + rnd() * 40, r = 18 + rnd() * 28, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.17)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h) } })), puffs = [];
  for (let i = 0; i < 16; i++) { const p = new T.Sprite(new T.SpriteMaterial({ map: puff, color: i % 3 ? 0x93a3e0 : 0xffc9a0, transparent: true, opacity: .5, depthWrite: false, fog: false })); p.scale.set(11 + rnd() * 6, 3 + rnd() * 2.4, 1); p.position.set(-7 + rnd() * 14, .7 + rnd() * 2, -3 - i * 1.7); puffs.push(p); at(6, p) }
  const coneT = tex(cv(8, 128, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, 'rgba(255,255,255,.55)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(0, 0, w, h) }));
  lampP.forEach(([x, z]) => { const c = new T.Mesh(new T.ConeGeometry(1.5, 3.7, 24, 1, true), new T.MeshBasicMaterial({ map: coneT, color: 0xffb867, transparent: true, opacity: .2, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); c.position.set(x, 1.95, z); at(6, c) });

  /* rain */
  const N = 1500, rg = new T.InstancedBufferGeometry(); rg.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); rg.setIndex([0, 1, 2, 0, 2, 3]); rg.instanceCount = N;
  rg.setAttribute('seed', new T.InstancedBufferAttribute(Float32Array.from({ length: N * 4 }, rnd), 4)); const ru = { t: { value: 0 } };
  const rain = new T.Mesh(rg, new T.ShaderMaterial({ uniforms: ru, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, vertexShader: 'attribute vec4 seed;uniform float t;varying float a;void main(){float v=13.+seed.w*7.;vec3 p=vec3((seed.x-.5)*18.,mod(seed.y*14.-t*v,14.),10.-seed.z*26.);p.x+=position.x*.011+position.y*.05;p.y+=position.y*(.45+seed.w*.4);a=(1.-position.y)*.5+.2;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'varying float a;void main(){gl_FragColor=vec4(.68,.84,1.,a*.5);}' })); rain.frustumCulled = false; at(7, rain);
  const NR = 90, rings = new T.InstancedMesh(new T.RingGeometry(.8, 1, 20), new T.MeshBasicMaterial({ color: 0xbfe2ff, transparent: true, opacity: .42, depthWrite: false, blending: T.AdditiveBlending, fog: false }), NR), rs = Array.from({ length: NR }, () => [rnd(), (rnd() - .5) * 10.5, 9 - rnd() * 18]); rings.frustumCulled = false; at(7, rings);
  const qFlat = new T.Quaternion().setFromEuler(new T.Euler(-Math.PI / 2, 0, 0));

  /* wet ground that works like a mirror */
  const puddle = tex(cv(256, 256, (g, w) => { g.fillStyle = '#5c5c5c'; g.fillRect(0, 0, w, w); for (let i = 0; i < 34; i++) { const x = rnd() * w, y = rnd() * w, r = 16 + rnd() * 44; for (const ox of [-w, 0, w]) for (const oy of [-w, 0, w]) { const q = g.createRadialGradient(x + ox, y + oy, r * .5, x + ox, y + oy, r); q.addColorStop(0, 'rgba(255,255,255,.8)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w) } } }), false, [1, 1]);
  const mir = new Reflector(new T.PlaneGeometry(13, 46), { textureWidth: 768, textureHeight: 768, clipBias: .002, shader: { name: 'WetGround', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, mask: { value: null }, t: { value: 0 } },
    vertexShader: 'uniform mat4 textureMatrix;varying vec4 vUv;varying vec2 u;varying float d;void main(){vUv=textureMatrix*vec4(position,1.);u=uv*vec2(2.,7.);vec4 m=modelViewMatrix*vec4(position,1.);d=-m.z;gl_Position=projectionMatrix*m;}',
    fragmentShader: 'uniform sampler2D tDiffuse,mask;uniform float t;varying vec4 vUv;varying vec2 u;varying float d;void main(){float m=texture2D(mask,u).r;vec4 q=vUv;float w=sin(u.y*90.+t*2.)*.0035+sin(u.x*70.-t*1.6)*.0035;q.xy+=w*q.w*(1.4-m);vec3 c=texture2DProj(tDiffuse,q).rgb;gl_FragColor=vec4(c*1.05,smoothstep(.25,.95,m)*.82*smoothstep(44.,20.,d));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' } });
  mir.material.uniforms.mask.value = puddle; mir.material.transparent = true; mir.material.depthWrite = false; mir.rotation.x = -Math.PI / 2; mir.position.set(0, .02, -12); mir.renderOrder = 1; at(8, mir);

  let n = 0, t = 1.6, raf = 0, last = 0, dead = false, seen = true, acc = 0;
  function set(k) { n = k; L.forEach((a, i) => a.forEach(o => o.visible = i <= k)); only.forEach((a, i) => a.forEach(o => o.visible = k < i)); const real = k >= 4, lit = k >= 5;
    swaps.forEach(([m, p, r]) => { m.material = real ? r : p; if (m.userData.ic) m.instanceColor = real ? m.userData.ic : null });
    S.environment = real ? env : null; S.environmentIntensity = lit ? .2 : .7; S.background = lit ? skies.night : real ? skies.dusk : skies.plain;
    hemi.intensity = lit ? .36 : real ? .9 : 1.5; hemi.color.set(lit ? 0x7f95ff : 0xdfe9ff); sun.intensity = lit ? .4 : 2.4; sun.color.set(lit ? 0x88a5ff : real ? 0xffe0bd : 0xffffff);
    const e = (m, c, i) => { m.emissive.set(lit ? c : 0); m.emissiveIntensity = i }; e(bulb, 0xffa040, 1.5); e(matOf.shop, 0xffa850, 1.1); tint(matOf.lit, lit, .75); tint(matOf.sign, lit, 1.3);
    S.fog = k >= 6 ? new T.FogExp2(0x3f3f78, .036) : null; ground.material.roughness = k >= 7 ? .5 : .82; still ? settle() : draw() }
  // each window and sign glows in its own colour
  function tint(m, lit, k) { m.userData.k = lit ? k : 0; if (!m.userData.hook) { m.userData.hook = { value: 0 }; m.onBeforeCompile = s => { s.uniforms.gk = m.userData.hook; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float gk;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n#ifdef USE_COLOR\ntotalEmissiveRadiance+=diffuseColor.rgb*gk;\n#elif defined(USE_INSTANCING_COLOR)\ntotalEmissiveRadiance+=diffuseColor.rgb*gk;\n#endif') }; m.needsUpdate = true } m.userData.hook.value = m.userData.k }
  function pose() { const a = Math.sin(t * 1.5), b = Math.sin(t * 2.3 + 1); fly.position.set(.35 + a * .22, 2.05 + b * .13, 3.2); ride.rotation.set(-.1 + b * .05, 0, -.3 + a * .09);
    const k = .55 + b * .09; lL[0].rotation.set(-k - .28, 0, .2); lL[1].rotation.x = k * 1.75; lR[0].rotation.set(-k + .42, 0, -.2); lR[1].rotation.x = k * 1.6; hips.position.y = .84 - b * .03; spine.rotation.set(.24 + b * .05, -a * .12, a * .07); neck.rotation.set(-.2 - b * .04, .38 + a * .16, 0);
    aL[0].rotation.set(-.35 + b * .1, 0, 1.15 + a * .2); aL[1].rotation.set(-.5, 0, .2); aR[0].rotation.set(.1 - b * .1, 0, -1.3 + a * .2); aR[1].rotation.set(-.55, 0, -.2);
    cam.position.set(Math.sin(t * .16) * .55 - .4, 4.5, 10.4); cam.lookAt(.1, 3.1, -2) }
  function draw() { if (dead) return; pose(); cloths.forEach(showCloth); ru.t.value = t; mir.material.uniforms.t.value = t; puffs.forEach((p, i) => { p.position.x += Math.sin(t * .2 + i) * .004 });
    for (let i = 0; i < NR; i++) { const q = (t * 1.5 + rs[i][0]) % 1, s = .03 + q * .2; M4.compose(new T.Vector3(rs[i][1], .035, rs[i][2]), qFlat, new T.Vector3(s, s, s).multiplyScalar(q > .9 ? 0 : 1)); rings.setMatrixAt(i, M4) } rings.instanceMatrix.needsUpdate = true; R.render(S, cam) }
  function sim(dt) { acc = Math.min(acc + dt, .05); while (acc >= 1 / 60) { acc -= 1 / 60; t += 1 / 60; if (n >= 1) cloths.forEach(c => stepCloth(c, t)) } }
  function settle() { draw() }
  for (let i = 0; i < 150; i++) cloths.forEach(c => stepCloth(c, t - 2.5 + i / 60));
  function size() { const w = el.clientWidth || 640, h = el.clientHeight || 360; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1.3 ? 56 : 46; cam.updateProjectionMatrix(); draw() }
  const ro = new ResizeObserver(size); ro.observe(el); const io = new IntersectionObserver(e => { seen = e[0].isIntersecting }); io.observe(el);
  function loop(now) { if (dead) return; if (!canvas.isConnected) return dispose(); raf = requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; if (!seen || document.hidden) return; sim(dt); draw() }
  function dispose() { if (dead) return; dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); S.traverse(o => { o.geometry && o.geometry.dispose(); o.material && [].concat(o.material).forEach(m => m.dispose()) }); mir.dispose(); env.dispose(); R.dispose(); R.forceContextLoss(); canvas.remove() }
  set(opt.step || 0); size(); if (!still) raf = requestAnimationFrame(x => { last = x; loop(x) });
  return { set, dispose, draw };
}
