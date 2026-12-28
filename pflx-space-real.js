/* ════════════════════════════════════════════════════════════════════
   PFLX REAL SPACE — realism engine for Core Pathways
   The default look of the map. ?real=0 turns it off for one visit, and
   the "Classic look" button turns it off for this browser. Then this
   file only adds a button to come back and the page is the classic one.

   It draws its own canvas over #spaceGL and reads the existing game
   state (pflxShip, pan/zoom, nodeElements, pflxSpaceObjects). It never
   writes node data, saves, or the connector contract. DOM nodes keep
   their click targets: in flight they are re-projected onto the 3D scene.

   Techniques, by name:
     greebles · PBR materials · displacement · volumetric nebula ·
     image-based lighting · atmosphere · shadow maps · plasma exhaust ·
     GPU instancing · HDR bloom · motion blur · color grade
   Needs THREE r128 (core only). Map pixel → world unit = S.
   ════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var qs = new URLSearchParams(location.search);
  if (typeof THREE === 'undefined' || typeof pflxShip === 'undefined') return;
  var LOOK = 'pflx_space_look', BOOT = 'pflx_real_boot';
  function saved(store, k, v) { try { if (v === undefined) return store().getItem(k); if (v === null) store().removeItem(k); else store().setItem(k, v); } catch (e) {} return null; }
  var LS = function () { return localStorage; }, SS = function () { return sessionStorage; };
  var ask = qs.get('real');
  // BOOT is still set only if the last visit died while starting this renderer
  var crashed = saved(SS, BOOT) === '1'; if (crashed) { saved(SS, BOOT, null); saved(LS, LOOK, 'classic'); }
  if (ask === '0' || (ask !== '1' && !window.PFLX_REAL_FORCE && saved(LS, LOOK) === 'classic')) {
    var back = document.createElement('button'); back.type = 'button'; back.id = 'rxBack'; back.textContent = 'Realistic look';
    back.style.cssText = 'position:fixed;left:50%;top:78px;transform:translateX(-50%);z-index:150;font:600 12px Orbitron,sans-serif;min-height:' + (innerWidth <= 640 ? 44 : 32) + 'px;padding:0 12px;color:#d9f4ff;background:rgba(6,12,22,.82);border:1px solid rgba(0,212,255,.35);border-radius:8px;cursor:pointer';
    if (innerWidth <= 640) back.style.top = '112px';
    else if (innerWidth <= 1010) { back.style.top = 'auto'; back.style.bottom = '150px'; } // clear of the side panels
    back.onclick = function () { saved(LS, LOOK, null); var u = new URL(location.href); u.searchParams.delete('real'); location.replace(u); };
    document.body.appendChild(back); return;
  }

  var S = 4;                        // world units per map pixel
  var TAU = Math.PI * 2;
  var REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var V3 = THREE.Vector3;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function hash(str) { var h = 2166136261; str = String(str); for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
  function rng(seed) { var h = (seed >>> 0) || 1; return function () { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return (h % 1000003) / 1000003; }; }
  function wx(x) { return (x - 1000) * S; }

  // ── renderer ─────────────────────────────────────────────────────────
  var cv = document.createElement('canvas');
  cv.id = 'spaceReal';
  cv.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;display:block;';
  var R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance' }); }
  catch (e) { return; }
  if (!R.capabilities.isWebGL2) { R.dispose(); return; }   // old devices keep the classic map
  saved(SS, BOOT, '1'); addEventListener('pagehide', function () { saved(SS, BOOT, null); });
  R.getContext().getExtension('EXT_color_buffer_float');
  R.getContext().getExtension('EXT_color_buffer_half_float');
  R.autoClear = false;
  R.toneMapping = THREE.NoToneMapping;
  R.outputEncoding = THREE.LinearEncoding;
  R.shadowMap.enabled = true;
  R.shadowMap.type = THREE.PCFSoftShadowMap;
  var old = document.getElementById('spaceGL');
  old.parentNode.insertBefore(cv, old.nextSibling);
  old.style.display = 'none';
  window.pflxRealActive = true;     // classic renderer idles (comets keep ticking)
  document.body.classList.add('real-space');

  // ── quality tiers ────────────────────────────────────────────────────
  // dpr = render scale cap, rocks = share of the full field
  var TIERS = {
    high:   { dpr: 1.75, rocks: 1,    shadow: 2048, blur: 10, bloom: 6, fxaa: true,  label: 'High' },
    medium: { dpr: 1.1,  rocks: 0.32, shadow: 1024, blur: 6,  bloom: 5, fxaa: true,  label: 'Medium' },
    light:  { dpr: 0.8,  rocks: 0.07, shadow: 0,    blur: 0,  bloom: 4, fxaa: false, label: 'Light' }
  };
  var gfx = { pick: 'auto', tier: 'high', scale: 1 };
  try { gfx.pick = localStorage.getItem('pflx_real_gfx') || 'auto'; } catch (e) {}
  if (TIERS[qs.get('gfx')]) gfx.pick = qs.get('gfx');
  function guessTier() {
    var name = '';
    try { var gl = R.getContext(), x = gl.getExtension('WEBGL_debug_renderer_info'); name = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch (e) {}
    if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return 'light';
    if (/mali-[t4]|mali-g[357]\d?\b|adreno \(tm\) [3-5]|powervr|hd graphics/i.test(name)) return 'light';
    var mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
    if (mem <= 2 || cores <= 2) return 'light';
    if (mem <= 4 || cores <= 4 || innerWidth < 800 || /intel|mali|adreno|uhd|iris/i.test(name)) return 'medium';
    return 'high';
  }
  gfx.tier = TIERS[gfx.pick] ? gfx.pick : guessTier();

  // ── colours: pathway accent paints the world, PFLX cyan (which every
  // Reality Warp repaints) drives plasma, lamps and the grade ───────────
  var accent = new THREE.Color((typeof pathway !== 'undefined' && pathway.accent) || '#34d399').convertSRGBToLinear();
  var warp = new THREE.Color('#00d4ff').convertSRGBToLinear();
  function readWarp() {
    var v = getComputedStyle(document.documentElement).getPropertyValue('--pflx-cyan').trim();
    if (!v) return;
    try { var c = new THREE.Color(v).convertSRGBToLinear(); if (isFinite(c.r) && !c.equals(warp)) { warp.copy(c); onWarp(); } } catch (e) {}
  }
  var warpHooks = [];
  function onWarp() { warpHooks.forEach(function (f) { f(); }); }
  var SEED = hash(typeof pathwaySlug !== 'undefined' ? pathwaySlug : 'x');
  var SUN = new V3(0.52, 0.5, -0.69).normalize();

  // ── shared GLSL ──────────────────────────────────────────────────────
  var NOISE = [
    'float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}',
    'float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);',
    ' return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),',
    '  mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}',
    'const mat3 RM=mat3(.00,.80,.60,-.80,.36,-.48,-.60,-.48,.64);',
    'float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=RM*p*2.03;a*=.5;}return s;}',
    'float ridge(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){float n=1.-abs(vn(p)*2.-1.);s+=a*n*n;p=RM*p*2.1;a*=.5;}return s;}'
  ].join('\n');

  // ════════════════ PROCEDURAL SURFACE TEXTURES ════════════════════════
  // Panel sheet: albedo, normal and roughness/metal drawn from one height
  // field, so seams, vents, rivets and chipped paint all line up.
  function canvas(n) { var c = document.createElement('canvas'); c.width = c.height = n; return c; }
  function tex(c, srgb) {
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy());
    if (srgb) t.encoding = THREE.sRGBEncoding;
    return t;
  }
  function normalFrom(hc, strength) {
    var n = hc.width, src = hc.getContext('2d').getImageData(0, 0, n, n).data;
    var out = canvas(n), ox = out.getContext('2d'), im = ox.createImageData(n, n), d = im.data;
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      var l = src[(y * n + ((x + n - 1) % n)) * 4], r = src[(y * n + ((x + 1) % n)) * 4];
      var u = src[(((y + n - 1) % n) * n + x) * 4], b = src[(((y + 1) % n) * n + x) * 4];
      var nx = (l - r) / 255 * strength, ny = (b - u) / 255 * strength, k = 1 / Math.sqrt(nx * nx + ny * ny + 1), i = (y * n + x) * 4;
      d[i] = (nx * k * .5 + .5) * 255; d[i + 1] = (ny * k * .5 + .5) * 255; d[i + 2] = (k * .5 + .5) * 255; d[i + 3] = 255;
    }
    ox.putImageData(im, 0, 0);
    return tex(out);
  }
  function panelSheet(seed, opt) {
    var n = opt.size || 512, q = rng(seed);
    var A = canvas(n), H = canvas(n), M = canvas(n);
    var a = A.getContext('2d'), h = H.getContext('2d'), m = M.getContext('2d');
    a.fillStyle = '#c9ccd0'; a.fillRect(0, 0, n, n);
    h.fillStyle = '#808080'; h.fillRect(0, 0, n, n);
    m.fillStyle = 'rgb(0,120,' + opt.metal + ')'; m.fillRect(0, 0, n, n);
    function panel(x, y, w, t, d) {
      if (d > 0 && (w > n * .1 || t > n * .1) && q() < .93) {
        var f = .3 + q() * .4;
        if (w > t) { panel(x, y, w * f, t, d - 1); panel(x + w * f, y, w * (1 - f), t, d - 1); }
        else { panel(x, y, w, t * f, d - 1); panel(x, y + t * f, w, t * (1 - f), d - 1); }
        return;
      }
      x = Math.round(x); y = Math.round(y); w = Math.round(w); t = Math.round(t);
      var tone = 165 + q() * 70 | 0, lift = 112 + q() * 46 | 0, ro = 95 + q() * 85 | 0;
      a.fillStyle = 'rgb(' + tone + ',' + (tone + 1) + ',' + (tone + 4) + ')'; a.fillRect(x, y, w, t);
      h.fillStyle = 'rgb(' + lift + ',' + lift + ',' + lift + ')'; h.fillRect(x, y, w, t);
      m.fillStyle = 'rgb(0,' + ro + ',' + opt.metal + ')'; m.fillRect(x, y, w, t);
      // seam
      a.strokeStyle = 'rgba(18,20,26,.85)'; a.lineWidth = 2; a.strokeRect(x, y, w, t);
      h.strokeStyle = '#181818'; h.lineWidth = 2.5; h.strokeRect(x, y, w, t);
      var kind = q();
      if (kind < .17 && w > 26 && t > 18) {           // vent
        for (var v = y + 6; v < y + t - 5; v += 5) {
          a.fillStyle = '#15171c'; a.fillRect(x + 6, v, w - 12, 2.4);
          h.fillStyle = '#080808'; h.fillRect(x + 6, v, w - 12, 2.4);
        }
      } else if (kind < .34 && w > 20 && t > 20) {    // hatch
        a.strokeStyle = 'rgba(20,22,28,.7)'; a.lineWidth = 1.2; a.strokeRect(x + 6, y + 6, w - 12, t - 12);
        h.fillStyle = 'rgb(' + (lift + 34) + ',' + (lift + 34) + ',' + (lift + 34) + ')'; h.fillRect(x + 6, y + 6, w - 12, t - 12);
      } else if (kind < .40) {                        // painted service stripe
        a.fillStyle = 'rgba(226,150,34,.85)'; a.fillRect(x + 3, y + 3, Math.max(4, w * .16), t - 6);
      }
      if (w > 16 && t > 16) for (var c = 0; c < 4; c++) {   // rivets
        var rx = x + (c % 2 ? w - 5 : 4), ry = y + (c > 1 ? t - 5 : 4);
        h.fillStyle = '#d8d8d8'; h.fillRect(rx, ry, 2, 2); a.fillStyle = 'rgba(30,32,38,.6)'; a.fillRect(rx, ry, 2, 2);
      }
      // chipped edges: bare bright metal, smoother
      var chips = 2 + q() * 7 * opt.wear | 0;
      for (c = 0; c < chips; c++) {
        var ex = x + q() * w, ey = q() < .5 ? y + q() * 3 : y + t - q() * 4, cw = 1 + q() * 8, ct = 1 + q() * 2.5;
        a.fillStyle = 'rgba(' + (q() < .5 ? '238,240,244' : '52,48,46') + ',.8)'; a.fillRect(ex, ey, cw, ct);
        m.fillStyle = 'rgb(0,64,255)'; m.fillRect(ex, ey, cw, ct);
      }
    }
    panel(0, 0, n, n, opt.depth || 6);
    // grime streaks and scratches
    for (var i = 0; i < 260 * opt.wear; i++) {
      var gx = q() * n, gy = q() * n, gl2 = 10 + q() * 60;
      var g = a.createLinearGradient(gx, gy, gx, gy + gl2);
      g.addColorStop(0, 'rgba(28,22,18,' + (.05 + q() * .22) + ')'); g.addColorStop(1, 'rgba(28,22,18,0)');
      a.fillStyle = g; a.fillRect(gx, gy, 1 + q() * 6, gl2);
      if (i % 5 === 0) { a.strokeStyle = 'rgba(236,238,242,.28)'; a.lineWidth = .7; a.beginPath(); a.moveTo(gx, gy); a.lineTo(gx + (q() - .5) * 34, gy + (q() - .5) * 34); a.stroke(); }
    }
    return { map: tex(A, true), normal: normalFrom(H, opt.bump || 2.2), orm: tex(M) };
  }
  function windowSheet(seed) {
    var n = 512, q = rng(seed), c = canvas(n), x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, n, n);
    for (var r = 0; r < 32; r++) {
      if (q() < .3) continue;
      var warmRow = q() < .55;
      for (var k = 0; k < 42; k++) {
        if (q() < .5) continue;
        var b = .35 + q() * .65;
        x.fillStyle = warmRow ? 'rgba(255,196,120,' + b + ')' : 'rgba(170,225,255,' + b + ')';
        x.fillRect(k * 12.2 + 3, r * 16 + 5, 5 + (q() < .2 ? 7 : 0), 5);
      }
    }
    return tex(c, true);
  }
  var hullTex = panelSheet(SEED ^ 11, { metal: 150, wear: 1, size: 512, depth: 6 });
  var bigTex = panelSheet(SEED ^ 77, { metal: 170, wear: .7, size: 512, depth: 7 });
  var winTex = windowSheet(SEED ^ 5);

  function std(sheet, color, o) {
    var m = new THREE.MeshStandardMaterial({
      color: color, map: sheet.map, normalMap: sheet.normal, roughnessMap: sheet.orm, metalnessMap: sheet.orm,
      metalness: 1, roughness: 1.15, envMapIntensity: 1.5
    });
    m.normalScale.set(.9, .9);
    for (var k in (o || {})) m[k] = o[k];
    return m;
  }
  var paintCol = accent.clone().lerp(new THREE.Color(.5, .5, .5), .04).multiplyScalar(.55);
  var MAT = {
    hull:  std(hullTex, 0xb9bec6),
    paint: std(hullTex, paintCol, { metalness: .55, roughness: 1 }),
    trim:  std(hullTex, 0xd98a1c, { metalness: .5 }),
    dark:  std(hullTex, 0x3a3f48),
    metal: std(hullTex, 0x9a9184, { roughness: .75 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x05080c, metalness: .9, roughness: .08, envMapIntensity: 2.4 }),
    sHull: std(bigTex, 0x8f959e),
    sDark: std(bigTex, 0x363b45),
    sPaint: std(bigTex, paintCol, { metalness: .5 }),
    sRed:  std(bigTex, 0x7a1a14, { metalness: .5 }),
    sWin:  std(bigTex, 0x4a505b, { emissiveMap: winTex, emissive: new THREE.Color(2.6, 2.6, 2.6) }),
    sOff:  std(bigTex, 0x3a3e46)
  };
  var LAMP = {
    warp: new THREE.MeshBasicMaterial({ fog: false }), amber: new THREE.MeshBasicMaterial({ fog: false }),
    go: new THREE.MeshBasicMaterial({ fog: false }), red: new THREE.MeshBasicMaterial({ fog: false }),
    white: new THREE.MeshBasicMaterial({ fog: false })
  };
  LAMP.amber.color.setRGB(7, 2.9, .55); LAMP.red.color.setRGB(1.5, .1, .06); LAMP.white.color.setRGB(6, 6, 6.5);
  LAMP.go.color.copy(accent).multiplyScalar(6);
  warpHooks.push(function () { LAMP.warp.color.copy(warp).multiplyScalar(6); });

  // ════════════════ GEOMETRY HELPERS ═══════════════════════════════════
  // A Kit collects parts by material and merges them into one mesh each.
  function Kit() { this.bins = {}; }
  Kit.prototype.add = function (mat, geo, pos, rot, scl) {
    var g = geo.index ? geo.toNonIndexed() : geo.clone();
    var o = new THREE.Object3D();
    if (pos) o.position.set(pos[0], pos[1], pos[2]);
    if (rot) o.rotation.set(rot[0], rot[1], rot[2]);
    if (scl) o.scale.set(scl[0], scl[1], scl[2]);
    o.updateMatrix(); g.applyMatrix4(o.matrix);
    (this.bins[mat] = this.bins[mat] || []).push(g);
    return this;
  };
  Kit.prototype.box = function (mat, x, y, z, w, h, d, rx, ry, rz) { return this.add(mat, BOX, [x, y, z], [rx || 0, ry || 0, rz || 0], [w, h, d]); };
  Kit.prototype.merge = function (mat, uvScale) {
    var list = this.bins[mat]; if (!list) return null;
    var n = 0; list.forEach(function (g) { n += g.attributes.position.count; });
    var P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), o = 0;
    list.forEach(function (g) { P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; g.dispose(); });
    for (var i = 0; i < n; i++) {     // box projection by dominant normal axis
      var ax = Math.abs(N[i * 3]), ay = Math.abs(N[i * 3 + 1]), az = Math.abs(N[i * 3 + 2]), x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
      if (ay >= ax && ay >= az) { U[i * 2] = x * uvScale; U[i * 2 + 1] = z * uvScale; }
      else if (ax >= az) { U[i * 2] = z * uvScale; U[i * 2 + 1] = y * uvScale; }
      else { U[i * 2] = x * uvScale; U[i * 2 + 1] = y * uvScale; }
    }
    var out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(P, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    out.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    return out;
  };
  Kit.prototype.build = function (uvScale, mats) {
    var g = new THREE.Group();
    for (var k in this.bins) {
      var mat = (mats && mats[k]) || MAT[k] || LAMP[k];
      var m = new THREE.Mesh(this.merge(k, uvScale), mat);
      m.castShadow = m.receiveShadow = !!mat.isMeshStandardMaterial;
      g.add(m);
    }
    return g;
  };
  var BOX = new THREE.BoxGeometry(1, 1, 1);
  function cyl(r1, r2, h, n, open) { return new THREE.CylinderGeometry(r1, r2, h, n || 16, 1, !!open); }
  // loft: cross-sections [z, halfWidth, halfHeight, yOffset] with softened-box profile
  function loft(sec, seg, sq) {
    var P = [], i, j;
    function pt(s, a) {
      var c = Math.cos(a), t = Math.sin(a);
      return [Math.sign(c) * Math.pow(Math.abs(c), sq) * s[1], Math.sign(t) * Math.pow(Math.abs(t), sq) * s[2] + s[3], s[0]];
    }
    function tri(a, b, c) { P.push.apply(P, a); P.push.apply(P, b); P.push.apply(P, c); }
    for (i = 0; i < sec.length - 1; i++) for (j = 0; j < seg; j++) {
      var a0 = j / seg * TAU + Math.PI / seg, a1 = (j + 1) / seg * TAU + Math.PI / seg;
      var A = pt(sec[i], a0), B = pt(sec[i], a1), C = pt(sec[i + 1], a0), D = pt(sec[i + 1], a1);
      tri(A, B, C); tri(B, D, C);
    }
    [0, sec.length - 1].forEach(function (e) {
      var s = sec[e], c = [0, s[3], s[0]];
      for (j = 0; j < seg; j++) {
        var A = pt(s, j / seg * TAU + Math.PI / seg), B = pt(s, (j + 1) / seg * TAU + Math.PI / seg);
        if (e) tri(c, A, B); else tri(c, B, A);
      }
    });
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.computeVertexNormals();
    return g;
  }
  // flat plate from an x/z outline, thinning toward |x| = tipX
  function plate(pts, th, tipX) {
    var sh = new THREE.Shape(pts.map(function (p) { return new THREE.Vector2(p[0], -p[1]); }));
    var g = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelSize: th * .35, bevelThickness: th * .3, bevelSegments: 1, steps: 1 });
    g.translate(0, 0, -th / 2); g.rotateX(-Math.PI / 2);
    if (tipX) { var p = g.attributes.position; for (var i = 0; i < p.count; i++) p.setY(i, p.getY(i) * lerp(1, .32, clamp(Math.abs(p.getX(i)) / tipX, 0, 1))); g.computeVertexNormals(); }
    g.deleteAttribute('uv');
    return g;
  }

  // ════════════════ SHIP — greebled, painted, worn ═════════════════════
  function buildShip() {
    var k = new Kit(), q = rng(SEED ^ 901), i, s;
    // fuselage
    k.add('paint', loft([[-27, .35, .25, -.5], [-22, 1.3, .8, -.35], [-14, 2.5, 1.6, 0], [-5, 3.7, 2.4, .3], [4, 4.3, 2.8, .5], [12, 4, 2.6, .5], [16, 3.2, 2.1, .4]], 12, .72));
    k.add('dark', loft([[-20, .9, .5, -1.3], [-8, 2.5, .9, -1.9], [8, 3.6, 1.1, -2.1], [17, 2.8, 1, -1.6]], 8, .7));
    // canopy + frame
    k.add('glass', loft([[-13, .3, .2, 1.5], [-9.5, 1.5, 1.25, 1.75], [-5, 1.9, 1.9, 2.1], [0, 1.6, 1.5, 2.6], [3, .8, .6, 3]], 12, .9));
    for (i = 0; i < 3; i++) k.box('dark', 0, 3.1 + i * .42, -9.4 + i * 4, 3.1, .3, .35);
    k.box('dark', 0, 3.9, -4.6, .3, .35, 9.5, -.1);
    // spine
    k.box('hull', 0, 3.4, 8, 2.2, 1.4, 11); k.box('dark', 0, 4.2, 8.6, 1.2, .7, 8.6);
    for (i = 0; i < 7; i++) k.box(i % 2 ? 'metal' : 'dark', 0, 4.55, 4.8 + i * 1.25, 1.7, .5, .55);
    for (s = -1; s <= 1; s += 2) {
      // wing: main plate, leading edge, raised panels, tip block, gun
      var W = [[3, -5], [3, 13], [9, 14.5], [22, 19], [25.5, 18.5], [25.5, 14], [13, .5]].map(function (p) { return [p[0] * s, p[1]]; });
      var tilt = -.09 * s;
      k.add('paint', plate(W, 1.25, 26), [0, -.2, 0], [0, 0, tilt]);
      k.add('hull', plate([[3.4, -6.2], [3.4, -4.4], [13.2, 1.6], [25.8, 14.8], [25.8, 13.2], [13.6, -.6]].map(function (p) { return [p[0] * s, p[1]]; }), 1.55, 27), [0, -.2, 0], [0, 0, tilt]);
      k.add('hull', plate([[6, 2], [6, 11.6], [13, 13.6], [13, 6]].map(function (p) { return [p[0] * s, p[1]]; }), .5), [0, .55, 0], [0, 0, tilt]);
      k.add('dark', plate([[14, 7.4], [14, 13.2], [19, 15], [19, 11.6]].map(function (p) { return [p[0] * s, p[1]]; }), .4), [0, .5, 0], [0, 0, tilt]);
      k.add('trim', plate([[21.6, 11.2], [21.6, 19.4], [26.2, 19.4], [26.2, 14.4]].map(function (p) { return [p[0] * s, p[1]]; }), 1.5), [0, -.1, 0], [0, 0, tilt]);
      k.box('hull', s * 26.4, -2.5, 16.4, .7, 3.6, 7.4, 0, 0, s * .2);
      k.box('warp', s * 26.9, -2.4, 16.2, .25, .5, 5.2, 0, 0, s * .2);
      k.box('dark', s * 12.4, -2.1, 3, 1.1, 1.1, 10); k.add('metal', cyl(.32, .32, 9, 8), [s * 12.4, -2.1, -5.5], [Math.PI / 2, 0, 0]);
      // engine nacelle: rings, ribs, nozzle, petals
      var ex = s * 6.6, ey = .9;
      k.add('dark', cyl(2.9, 2.5, 13, 20), [ex, ey, 10], [Math.PI / 2, 0, 0]);
      k.box('hull', ex, ey + 1.7, 7.5, 3.6, 2.2, 9.5); k.box('paint', ex, ey + 2.9, 6.6, 2.7, .5, 6.4);
      k.box('dark', ex, ey + .3, 1.8, 4.2, 3.2, 2.2); k.box('hull', ex, ey + .3, 1, 4.9, 3.9, .8);
      for (i = 0; i < 4; i++) k.add(i % 2 ? 'metal' : 'hull', cyl(3.25, 3.25, .7, 20), [ex, ey, 11.6 + i * 1.5], [Math.PI / 2, 0, 0]);
      k.add('metal', cyl(3.35, 2.7, 3.6, 24, true), [ex, ey, 18.6], [Math.PI / 2, 0, 0]);
      k.add('dark', cyl(2.75, 2.2, 3.4, 24, true), [ex, ey, 18.5], [Math.PI / 2, 0, 0]);
      k.add('metal', new THREE.TorusGeometry(3.05, .32, 8, 24), [ex, ey, 20.3]);
      for (i = 0; i < 14; i++) { var a = i / 14 * TAU; k.box(i % 2 ? 'dark' : 'metal', ex + Math.cos(a) * 3.15, ey + Math.sin(a) * 3.15, 18.4, .75, .5, 3.5, 0, 0, a); }
      // canted fins
      k.add('paint', plate([[0, 0], [0, 8.6], [6.4, 11.4], [6.4, 7.4]].map(function (p) { return [p[0], p[1]]; }), .7, 9), [ex + s * 1.1, ey + 2.6, 7.4], [0, 0, s > 0 ? 1.18 : Math.PI - 1.18]);
      k.box('trim', ex + s * 3.5, ey + 8.4, 17, .8, 1.6, 3.6, 0, 0, -s * .39);
    }
    k.box('dark', 0, .2, 16.6, 7.6, 3.4, 2.2);
    for (i = 0; i < 6; i++) k.box(i % 2 ? 'metal' : 'hull', -2.4 + i * .96, .4, 17.9, .5, 2.4, .6);
    k.box('warp', 0, 2.2, 17.8, 4.2, .22, .3);
    // scatter greebles on nacelles, spine flanks, wing roots
    for (i = 0; i < 150; i++) {
      s = q() < .5 ? -1 : 1;
      var zone = q(), gw = .3 + q() * 1.1, gd = .3 + q() * 1.7, gh = .22 + q() * .55, m = q() < .45 ? 'dark' : q() < .6 ? 'hull' : 'metal';
      if (zone < .34) k.box(m, s * (6.6 + (q() - .5) * 3), 3.6 + gh * .2, 3.4 + q() * 8.6, gw, gh, gd);
      else if (zone < .62) k.box(m, s * (1.4 + q() * 2), 2.9 - q() * .5, 3 + q() * 11, gw, gh * 1.5, gd);
      else if (zone < .84) { var gx = 7 + q() * 12; k.box(m, s * gx, 1.05 - gx * .09, 7 + (gx - 7) * .4 + q() * 4.2, gw, gh * .8, gd); }
      else k.box(m, (q() - .5) * 6, (q() - .5) * 3 + .4, 18, gw, gh * 1.4, .6);
    }
    var g = k.build(1 / 17);
    g.userData.nozzles = [[-6.6, .9, 19.4], [6.6, .9, 19.4]];
    return g;
  }

  // ── plasma exhaust ───────────────────────────────────────────────────
  var plasmaU = { uT: { value: 0 }, uP: { value: .3 }, uC: { value: new THREE.Color() } };
  warpHooks.push(function () { plasmaU.uC.value.copy(warp).lerp(new THREE.Color(.12, .4, 1), .35); });
  function plasmaMat(core) {
    return new THREE.ShaderMaterial({
      uniforms: { uT: plasmaU.uT, uP: plasmaU.uP, uC: plasmaU.uC, uK: { value: core } },
      vertexShader: 'varying vec2 vU;varying float vF;uniform float uP;void main(){vU=uv;vec4 mv=modelViewMatrix*vec4(position,1.);' +
        'vec3 n=normalize(normalMatrix*normal);vF=abs(dot(n,normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}',
      fragmentShader: NOISE + 'uniform float uT,uP,uK;uniform vec3 uC;varying vec2 vU;varying float vF;void main(){' +
        'float z=vU.y;float an=vU.x*6.2831853;float n=fbm(vec3(cos(an)*2.6,sin(an)*2.6,z*2.2-uT*7.)+uK*7.);n=mix(n,vn(vec3(cos(an)*7.,sin(an)*7.,z*1.2-uT*5.)),.45);' +
        'float body=pow(1.-z,1.6+uK*1.4)*smoothstep(0.,.03,z);' +
        'float dia=1.+uK*1.8*pow(max(0.,sin(z*46.)),6.)*exp(-z*5.);' +
        'float e=pow(vF,mix(1.5,2.6,uK));float a=body*e*dia*pow(n*1.75,1.7)*(.4+uP);' +
        'vec3 c=mix(uC,vec3(.85,.96,1.),uK*exp(-z*4.));gl_FragColor=vec4(c*a*mix(3.4,8.,uK),1.);}',
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    });
  }
  function glowTex() {
    var c = canvas(128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.5)'); g.addColorStop(.5, 'rgba(255,255,255,.09)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  }
  var GLOW = glowTex();
  function glow(size, r, g, b) {
    var m = new THREE.SpriteMaterial({ map: GLOW, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    m.color.setRGB(r, g, b); var s = new THREE.Sprite(m); s.scale.set(size, size, 1); return s;
  }

  // ════════════════ SCENES ═════════════════════════════════════════════
  var scene = new THREE.Scene(), sky = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 1e-4);
  scene.fog.color.setRGB(.030, .018, .040);
  var cam = new THREE.PerspectiveCamera(60, 1, 2, 40000), skyCam = new THREE.PerspectiveCamera(60, 1, 10, 200000);
  var sun = new THREE.DirectionalLight(0xffdfb8, 3.7);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -420; sun.shadow.camera.right = sun.shadow.camera.top = 420;
  sun.shadow.camera.near = 50; sun.shadow.camera.far = 2600; sun.shadow.bias = -.0006; sun.shadow.normalBias = 1.2;
  scene.add(sun, sun.target);
  var fill = new THREE.DirectionalLight(0x6f86ff, .5); fill.position.set(-.6, .25, .9); scene.add(fill);

  // ── volumetric nebula, baked once into the sky and the light it casts ──
  var hueB = accent.clone().lerp(new THREE.Color(.05, .16, .5), .55);
  var nebMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: { uSun: { value: SUN }, uSeed: { value: (SEED % 997) * .013 }, uB: { value: hueB }, uLit: { value: 1 } },
    vertexShader: 'varying vec3 vD;void main(){vD=(modelMatrix*vec4(position,0.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: NOISE + 'uniform vec3 uSun,uB;uniform float uSeed,uLit;varying vec3 vD;' +
      'float den(vec3 p){vec3 w=vec3(vn(p*1.3+4.),vn(p*1.3+19.),vn(p*1.3+33.));float d=fbm(p*1.7+w*1.5);return smoothstep(.43,.92,d);}' +
      'void main(){vec3 d=normalize(vD),o=vec3(uSeed,uSeed*1.7,-uSeed);' +
      // march a shell of cloud, shading each step by what sits between it and the sun
      ' vec3 col=vec3(0.);float T=1.;float sd=max(0.,dot(d,uSun));' +
      ' for(int i=0;i<9;i++){float r=1.+float(i)*.17;vec3 p=d*r+o;float a=den(p);' +
      '  if(a>.01){float sh=den(p+uSun*.22);float lit=exp(-sh*2.6);' +
      '   float reg=smoothstep(.36,.66,vn(p*.9+7.));float reg2=smoothstep(.45,.7,vn(p*1.1+51.));' +
      '   vec3 c=mix(vec3(.10,.035,.30),vec3(.62,.21,.13),reg);c=mix(c,uB*.8,reg2*.55);' +
      '   vec3 l=c*(.10+lit*.95)+vec3(1.,.55,.28)*pow(sd,5.)*lit*.42;' +
      '   float k=a*.24;col+=T*k*l;T*=1.-k;}}' +
      ' float lane=smoothstep(.52,.75,ridge(d*2.1+o*2.));col*=1.-.72*lane;' +
      ' col=col*col*1.6+col*.72+vec3(.0016,.002,.006);' +
      ' col+=vec3(1.,.72,.42)*(pow(sd,22.)*.35+pow(sd,3.)*.028);' +
      ' if(uLit>.5){col*=2.3;col+=vec3(1.,.86,.66)*smoothstep(.985,.995,sd)*34.;col+=vec3(.10,.13,.20)*smoothstep(-.2,1.,d.y)*.5;}' +
      ' gl_FragColor=vec4(max(col,0.),1.);\n#include <encodings_fragment>\n}'
  });
  var bakeScene = new THREE.Scene();
  bakeScene.add(new THREE.Mesh(new THREE.BoxGeometry(100, 100, 100), nebMat));
  var pm = new THREE.PMREMGenerator(R);
  scene.environment = pm.fromScene(bakeScene, 0, 1, 1000).texture;
  nebMat.uniforms.uLit.value = 0;
  var cubeRT = new THREE.WebGLCubeRenderTarget(gfx.tier === 'high' ? 1024 : 512, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  new THREE.CubeCamera(1, 1000, cubeRT).update(R, bakeScene);
  R.setRenderTarget(null);
  sky.background = cubeRT.texture;

  var starDpr = { value: 1 };
  // stars: sizes and tints follow a rough magnitude curve
  (function () {
    var n = 5200, q = rng(SEED ^ 33), P = new Float32Array(n * 3), C = new Float32Array(n * 4);
    for (var i = 0; i < n; i++) {
      var z = q() * 2 - 1, a = q() * TAU, r = Math.sqrt(1 - z * z), mag = Math.pow(q(), 7), t = q();
      P[i * 3] = r * Math.cos(a) * 90000; P[i * 3 + 1] = z * 90000; P[i * 3 + 2] = r * Math.sin(a) * 90000;
      var b = .22 + mag * 7; C[i * 4] = b * (t < .3 ? 1 : .78); C[i * 4 + 1] = b * .86; C[i * 4 + 2] = b * (t < .3 ? .66 : 1); C[i * 4 + 3] = 1.1 + mag * 2.6;
    }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('c', new THREE.BufferAttribute(C, 4));
    var p = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: { uD: starDpr }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec4 c;uniform float uD;varying vec3 vC;void main(){vC=c.rgb;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=c.a*uD*1.5;}',
      fragmentShader: 'varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*pow(max(0.,1.-d),1.7),1.);}'
    }));
    p.frustumCulled = false; sky.add(p);
  })();

  // ── planets with air ─────────────────────────────────────────────────
  var quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quadScene = new THREE.Scene();
  var quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; quadScene.add(quad);
  function pass(mat, target) { quad.material = mat; R.setRenderTarget(target); R.render(quadScene, quadCam); }
  var FSQ = 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}';
  function planet(radius, seed, sea, land, high, air, ring) {
    var w = gfx.tier === 'light' ? 1024 : 2048;
    function bake(frag) {
      var rt = new THREE.WebGLRenderTarget(w, w / 2, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, depthBuffer: false });
      rt.texture.anisotropy = 4;
      var m = new THREE.ShaderMaterial({ vertexShader: FSQ, depthTest: false, depthWrite: false, uniforms: { s: { value: seed }, A: { value: sea }, B: { value: land }, C: { value: high } },
        fragmentShader: NOISE + 'varying vec2 vU;uniform float s;uniform vec3 A,B,C;void main(){float th=(vU.x-.5)*6.2831853,ph=(vU.y-.5)*3.14159265;vec3 d=vec3(cos(ph)*cos(th),sin(ph),-cos(ph)*sin(th))+s;' + frag + '}' });
      pass(m, rt); m.dispose(); return rt.texture;
    }
    // rgb = ground colour, a = height
    var ground = bake('vec3 w=vec3(fbm(d*2.),fbm(d*2.+9.),fbm(d*2.+21.));float h=fbm(d*2.3+w*1.1)*.72+ridge(d*5.+w)*.3;float l=smoothstep(.52,.56,h);' +
      'vec3 c=mix(A*(.35+h*1.1),mix(B,C,smoothstep(.6,.82,h+fbm(d*22.)*.16-.08)),l);c*=.72+.5*fbm(d*36.);' +
      'float ice=smoothstep(.72,.86,abs(vU.y-.5)*2.+fbm(d*9.)*.22-.1);c=mix(c,vec3(.78,.86,.92),ice);gl_FragColor=vec4(sqrt(c),l*(.35+h*.6));');
    // r = clouds, g = city lights
    var over = bake('float la=vU.y*3.14159*7.;vec3 w=vec3(fbm(d*2.4+3.),fbm(d*2.4+40.),0.);vec3 q=d*vec3(2.6,5.6,2.6)+w*2.3;float c=fbm(q)*.75+fbm(q*3.1)*.35;c=smoothstep(.5,.82,c+.07*sin(la));' +
      'float t=smoothstep(.57,.72,fbm(d*8.))*smoothstep(.6,.8,vn(d*150.));gl_FragColor=vec4(c,t,0.,1.);');
    var g = new THREE.Group();
    var body = new THREE.Mesh(new THREE.SphereGeometry(radius, 96, 64), new THREE.ShaderMaterial({
      uniforms: { uG: { value: ground }, uO: { value: over }, uSun: { value: SUN }, uAir: { value: air }, uT: { value: 0 }, uDim: { value: 1 }, uRing: { value: ring ? 1 : 0 }, uRN: { value: new V3(0, 1, 0) }, uR: { value: radius }, uC: { value: new V3() } },
      vertexShader: 'varying vec2 vU;varying vec3 vN,vW;void main(){vU=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: 'uniform sampler2D uG,uO;uniform vec3 uSun,uAir,uRN,uC;uniform float uDim,uT,uRing,uR;varying vec2 vU;varying vec3 vN,vW;void main(){' +
        'vec3 N=normalize(vN),V=normalize(cameraPosition-vW);vec4 g=texture2D(uG,vU);vec3 alb=g.rgb*g.rgb;' +
        'vec2 e=vec2(1./2048.,0.);float hx=texture2D(uG,vU+e.xy*1.5).a-texture2D(uG,vU-e.xy*1.5).a,hy=texture2D(uG,vU+e.yx*3.).a-texture2D(uG,vU-e.yx*3.).a;' +
        'vec3 T=normalize(cross(vec3(0.,1.,0.),N)),B=cross(N,T);vec3 n=normalize(N-(T*hx+B*hy)*1.6);' +
        'vec2 cu=vU+vec2(uT*.0006,0.);float cl=texture2D(uO,cu).r,cs=texture2D(uO,cu+vec2(.004,.004)).r;' +
        'float day=dot(N,uSun),ndl=max(0.,dot(n,uSun));float term=smoothstep(-.12,.22,day);' +
        'vec3 H=normalize(uSun+V);float water=1.-smoothstep(.02,.1,g.a);' +
        'vec3 c=alb*ndl*3.1*(1.-cs*.65);c+=water*pow(max(0.,dot(N,H)),90.)*vec3(1.,.82,.6)*.9*(1.-cl)*term;' +
        'vec3 cc=mix(vec3(1.,.52,.3),vec3(1.),smoothstep(0.,.35,day))*max(0.,day+.06)*1.7;c=mix(c,cc,cl*.9);' +
        'c+=texture2D(uO,vU).g*vec3(1.,.62,.25)*1.8*(1.-term)*(1.-cl);' +
        // ring shadow
        'if(uRing>.5){float k=dot(uC-vW,uRN)/dot(uSun,uRN);vec3 h=vW+uSun*k-uC;float r=length(h)/uR;if(k>0.)c*=1.-.7*smoothstep(1.35,1.45,r)*(1.-smoothstep(2.2,2.35,r));}' +
        'float f=pow(1.-max(0.,dot(N,V)),3.);c=mix(c,uAir*(.12+1.6*smoothstep(-.25,.5,day)),clamp(f*.95+.05,0.,1.)*smoothstep(-.4,.2,day));' +
        'gl_FragColor=vec4((c+uAir*.004)*uDim,1.);}'
    }));
    var shell = radius * 1.12;
    var atmo = new THREE.Mesh(new THREE.SphereGeometry(shell, 64, 48), new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      uniforms: { uSun: { value: SUN }, uAir: { value: air }, uC: { value: new V3() }, uR: { value: radius } },
      vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      // closest approach of the view ray gives the air column, its normal gives the day side
      fragmentShader: 'uniform vec3 uSun,uAir,uC;uniform float uR;varying vec3 vW;void main(){vec3 d=normalize(vW-cameraPosition),o=cameraPosition-uC;float b=-dot(o,d);vec3 p=o+d*b;float h=(length(p)/uR-1.);' +
        'float a=exp(-max(h,0.)*46.)*smoothstep(.118,.03,h);float s=smoothstep(-.42,.55,dot(normalize(p),uSun));float fw=pow(max(0.,dot(d,uSun)),6.);' +
        'vec3 c=mix(uAir,vec3(1.,.45,.2),smoothstep(.35,-.1,dot(normalize(p),uSun))*.55);gl_FragColor=vec4(c*a*s*(1.5+fw*3.),1.);}'
    }));
    g.add(body, atmo);
    if (ring) {
      var rg = new THREE.RingGeometry(radius * 1.38, radius * 2.32, 160, 1);
      var rm = new THREE.Mesh(rg, new THREE.ShaderMaterial({
        side: THREE.DoubleSide, transparent: true, depthWrite: false,
        uniforms: { uSun: { value: SUN }, uC: { value: new V3() }, uR: { value: radius }, uS: { value: seed } },
        vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
        fragmentShader: NOISE + 'uniform vec3 uSun,uC;uniform float uR,uS;varying vec3 vW;void main(){vec3 h=vW-uC;float r=length(h)/uR;' +
          'float b=fbm(vec3(r*26.,uS,1.))*.7+vn(vec3(r*150.,uS,4.))*.4;b*=smoothstep(1.38,1.46,r)*(1.-smoothstep(2.2,2.32,r));b*=1.-.85*smoothstep(.02,.0,abs(r-1.93));' +
          'float t=dot(h,uSun);float sh=length(h-uSun*t);float s=(t<0.)?smoothstep(uR*.97,uR*1.03,sh):1.;' +
          'vec3 c=mix(vec3(.42,.30,.22),vec3(.86,.74,.62),vn(vec3(r*40.,2.,uS)));gl_FragColor=vec4(c*(s*1.15+.03),clamp(b*1.25-.18,0.,.92));}'
      }));
      rm.rotation.set(ring[0], ring[1], ring[2]); g.add(rm);
      g.userData.ring = rm;
    }
    g.userData.sync = function () {
      g.updateMatrixWorld(true);
      g.children.forEach(function (m) { if (m.material.uniforms.uC) m.material.uniforms.uC.value.copy(g.position); });
      if (ring) body.material.uniforms.uRN.value.set(0, 0, 1).applyQuaternion(g.userData.ring.quaternion);
    };
    g.userData.body = body;
    sky.add(g);
    return g;
  }
  var air = accent.clone().lerp(new THREE.Color(.1, .5, 1), .5);
  var big = planet(17000, (SEED % 71) * .21, accent.clone().lerp(new THREE.Color(.01, .10, .22), .72).multiplyScalar(.8), new THREE.Color(.20, .15, .085), new THREE.Color(.46, .38, .29), air, [1.92, .24, 0]);
  big.position.set((SEED & 8 ? 1 : -1) * -26000, 9500, -52000);
  var moon = planet(4600, 7.7, new THREE.Color(.10, .07, .06), new THREE.Color(.33, .19, .12), new THREE.Color(.55, .37, .25), new THREE.Color(1, .42, .2));
  moon.position.set(36000, 2500, -44000);
  // what the overview looks down on
  var below = planet(30000, 3.3, accent.clone().lerp(new THREE.Color(.01, .05, .16), .8).multiplyScalar(.6), new THREE.Color(.10, .09, .07), new THREE.Color(.3, .27, .24), air);
  below.position.set(-60000, -76000, 40000);
  [big, moon, below].forEach(function (p) { p.userData.sync(); });
  // sun disc + flare
  var sunS = glow(30000, 9, 6.4, 3.8); sunS.position.copy(SUN).multiplyScalar(88000); sky.add(sunS);
  var sunC = glow(5600, 90, 78, 60); sunC.position.copy(SUN).multiplyScalar(87000); sky.add(sunC);

  // ════════════════ ASTEROIDS — displaced, instanced, endless ══════════
  function noiseJS(seed) {
    function h(x, y, z) { var n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + seed * 13.13) * 43758.5453; return n - Math.floor(n); }
    function vn(x, y, z) {
      var i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = x - i, g = y - j, l = z - k;
      f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); l = l * l * (3 - 2 * l);
      return lerp(lerp(lerp(h(i, j, k), h(i + 1, j, k), f), lerp(h(i, j + 1, k), h(i + 1, j + 1, k), f), g),
        lerp(lerp(h(i, j, k + 1), h(i + 1, j, k + 1), f), lerp(h(i, j + 1, k + 1), h(i + 1, j + 1, k + 1), f), g), l);
    }
    return vn;
  }
  function rockGeo(seed, detail) {
    var g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, n = p.count, vn = noiseJS(seed), q = rng(seed * 991 + 7);
    var sx = .72 + q() * .5, sy = .6 + q() * .45, sz = .75 + q() * .5, pits = [], i, map = {}, col = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    for (i = 0; i < 7; i++) { var z = q() * 2 - 1, a = q() * TAU, r = Math.sqrt(1 - z * z); pits.push([r * Math.cos(a), r * Math.sin(a), z, .22 + q() * .4]); }
    for (i = 0; i < n; i++) {
      var x = p.getX(i), y = p.getY(i); z = p.getZ(i);
      var d = 1 + (vn(x * 1.5 + 5, y * 1.5, z * 1.5) - .5) * .8 + (vn(x * 3.4, y * 3.4 + 7, z * 3.4) - .5) * .42 + (.5 - Math.abs(vn(x * 7, y * 7, z * 7) - .5) * 2) * .12 + (vn(x * 15, y * 15, z * 15) - .5) * .06;
      for (var c = 0; c < pits.length; c++) {
        var k = Math.hypot(x - pits[c][0], y - pits[c][1], z - pits[c][2]) / pits[c][3];
        if (k < 1.3) d -= (k < 1 ? .17 * (1 - k * k) : -.035 * (1.3 - k) / .3) * pits[c][3] * 2;
      }
      p.setXYZ(i, x * d * sx, y * d * sy, z * d * sz);
      var ao = clamp((d - .62) * 1.5, .3, 1.1), t = vn(x * 2.2 + 30, y * 2.2, z * 2.2);
      col[i * 3] = ao * lerp(.80, 1, t); col[i * 3 + 1] = ao * lerp(.66, .86, t); col[i * 3 + 2] = ao * lerp(.56, .80, t);
      uv[i * 2] = (Math.abs(x) > .6 ? z : x) * 1.6; uv[i * 2 + 1] = (Math.abs(y) > .6 ? z : y) * 1.6;
    }
    g.computeVertexNormals();
    if (detail > 2) {            // weld normals so the surface reads as one body
      var N = g.attributes.normal, key = function (i) { return Math.round(p.getX(i) * 4e3) + '_' + Math.round(p.getY(i) * 4e3) + '_' + Math.round(p.getZ(i) * 4e3); };
      for (i = 0; i < n; i++) { var K = key(i), m = map[K] || (map[K] = [0, 0, 0]); m[0] += N.getX(i); m[1] += N.getY(i); m[2] += N.getZ(i); }
      for (i = 0; i < n; i++) { m = map[key(i)]; var L = Math.hypot(m[0], m[1], m[2]) || 1; N.setXYZ(i, m[0] / L, m[1] / L, m[2] / L); }
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    return g;
  }
  var rockTex = (function () {
    var n = 256, vn = noiseJS(3), H = canvas(n), x = H.getContext('2d'), im = x.createImageData(n, n), i = 0;
    function per(u, v, f) { var a = u * TAU, b = v * TAU, r = f / TAU; return vn(Math.cos(a) * r + 40, Math.sin(a) * r + Math.cos(b) * r + 40, Math.sin(b) * r + 40); }
    for (var y = 0; y < n; y++) for (var c = 0; c < n; c++, i += 4) {
      var u = c / n, v = y / n, h = per(u, v, 9) * .4 + (1 - Math.abs(per(u, v, 24) * 2 - 1)) * .3 + per(u, v, 60) * .22 + per(u, v, 120) * .12;
      im.data[i] = im.data[i + 1] = im.data[i + 2] = h * 255; im.data[i + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    return normalFrom(H, 5);
  })();
  var rockU = { uC: { value: new V3() }, uT: plasmaU.uT, uBird: { value: 1 } };
  function rockMat(box, hy, clear, inner) {
    var m = new THREE.MeshStandardMaterial({ color: 0x8a7a6c, vertexColors: true, normalMap: rockTex, roughness: .93, metalness: .06, envMapIntensity: 1.1 });
    m.normalScale.set(1.6, 1.6);
    m.onBeforeCompile = function (s) {
      s.uniforms.uC = rockU.uC; s.uniforms.uT = rockU.uT; s.uniforms.uBird = rockU.uBird;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + NOISE +
        '\nattribute vec4 aP;attribute vec4 aR;uniform vec3 uC;uniform float uT,uBird;' +
        'vec3 rot(vec3 v,vec4 r){float a=r.w*uT+r.w*40.;return mix(dot(r.xyz,v)*r.xyz,v,cos(a))+cross(r.xyz,v)*sin(a);}');
      s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=rot(normal,aR);');
      s.vertexShader = s.vertexShader.replace('#include <begin_vertex>',
        'vec2 bx=vec2(' + box.toFixed(1) + ');vec2 rel=(fract(aP.xz-uC.xz/bx)-.5)*bx;vec3 wp=vec3(uC.x+rel.x,0.,uC.z+rel.y);' +
        'float yy=(aP.y*2.-1.);wp.y=sign(yy)*(' + clear.toFixed(1) + '+abs(yy)*' + hy.toFixed(1) + ');' +
        // the overview looks straight down: fold the upper half of the belt beneath the map
        'wp.y=mix(wp.y,-abs(wp.y)*1.5-420.,uBird);' +
        'float cl=smoothstep(.44,.66,vn(vec3(wp.x,aP.y*900.,wp.z)*.00115+3.));' +
        'float ed=1.-smoothstep(.40,.5,max(abs(rel.x),abs(rel.y))/bx.x);'+
        // each field only fills its own distance band, so coarse rocks never come close
        'ed*=mix(smoothstep(' + (inner * .8).toFixed(1) + ',' + (inner + 1).toFixed(1) + ',length(rel)),1.,uBird);' +
        'vec3 transformed=rot(position*aP.w*cl*ed*(1.-.45*uBird),aR)+wp;');
    };
    m.customProgramCacheKey = function () { return 'rock' + box; };
    return m;
  }
  var fields = [], rockMats = [], ROCK_LIT = new THREE.Color(0x6a5b50).convertSRGBToLinear().multiplyScalar(1.7), ROCK_DIM = ROCK_LIT.clone().multiplyScalar(.42);
  function field(count, detail, box, hy, clear, r0, r1, seed, inner) {
    var q = rng(seed), mat = rockMat(box, hy, clear, inner); rockMats.push(mat);
    for (var v = 0; v < 3; v++) {
      var n = Math.ceil(count / 3), src = rockGeo(seed + v, detail), g = new THREE.InstancedBufferGeometry();
      for (var a in src.attributes) g.setAttribute(a, src.attributes[a]);
      var P = new Float32Array(n * 4), Q = new Float32Array(n * 4);
      for (var i = 0; i < n; i++) {
        P[i * 4] = q(); P[i * 4 + 1] = q(); P[i * 4 + 2] = q(); P[i * 4 + 3] = r0 + Math.pow(q(), 3.2) * (r1 - r0);
        var z = q() * 2 - 1, t = q() * TAU, r = Math.sqrt(1 - z * z);
        Q[i * 4] = r * Math.cos(t); Q[i * 4 + 1] = r * Math.sin(t); Q[i * 4 + 2] = z; Q[i * 4 + 3] = .04 + q() * .3;
      }
      g.setAttribute('aP', new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute('aR', new THREE.InstancedBufferAttribute(Q, 4));
      var mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; scene.add(mesh);
      fields.push({ g: g, n: n });
    }
  }
  field(420, 9, 3200, 640, 95, 7, 66, 11, 0);
  field(4200, 4, 8000, 1300, 130, 7, 95, 23, 1250);
  field(15600, 1, 20000, 2100, 170, 14, 190, 37, 3300);

  // fine dust: gives speed something to streak
  var dust = (function () {
    var n = 900, q = rng(5), P = new Float32Array(n * 3); for (var i = 0; i < n * 3; i++) P[i] = q();
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    var m = new THREE.ShaderMaterial({
      uniforms: { uC: { value: new V3() }, uA: { value: 0 }, uD: starDpr }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'uniform vec3 uC;uniform float uD;varying float vA;void main(){vec3 b=vec3(1500.,520.,1500.);vec3 r=(fract(position-uC/b)-.5)*b;vec4 mv=viewMatrix*vec4(uC+r,1.);vA=smoothstep(740.,300.,length(r))*smoothstep(20.,90.,-mv.z);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(uD*340./-mv.z,1.,3.5*uD);}',
      fragmentShader: 'uniform float uA;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.75,.86,1.)*vA*uA*max(0.,1.-d),1.);}'
    });
    var p = new THREE.Points(g, m); p.frustumCulled = false; scene.add(p); return m;
  })();

  // ════════════════ STATIONS — one per module ══════════════════════════
  var stationRoot = new THREE.Group(); scene.add(stationRoot);
  function buildStation(node) {
    var q = rng(hash(node.id)), k = new Kit(), type = node.nodeType || '', off = node.status === 'locked', done = node.status === 'completed';
    var win = off ? 'sOff' : 'sWin', lamp = off ? 'red' : done ? 'go' : 'amber', Rr = 176, i, a, s;
    // hub: stacked discs under the flight plane, so ships can cross the middle
    k.add('sHull', cyl(62, 74, 16, 32), [0, -44, 0]); k.add('sDark', cyl(50, 60, 8, 32), [0, -33, 0]);
    k.add(win, cyl(66, 52, 26, 32), [0, -65, 0]); k.add('sHull', cyl(44, 30, 34, 24), [0, -95, 0]);
    k.add(win, cyl(22, 18, 90, 16), [0, -150, 0]); k.add('sDark', cyl(30, 24, 12, 20), [0, -196, 0]); k.add('sHull', cyl(3, .6, 74, 8), [0, -236, 0]);
    for (i = 0; i < 24; i++) { a = i / 24 * TAU; k.box(lamp, Math.cos(a) * 57, -28.6, Math.sin(a) * 57, 6, .8, 1.6, 0, -a + Math.PI / 2, 0); }
    // pad greebles
    for (i = 0; i < 46; i++) { a = q() * TAU; s = 14 + q() * 30; k.box(q() < .5 ? 'sHull' : 'sDark', Math.cos(a) * s, -28 + q() * 2, Math.sin(a) * s, 4 + q() * 9, 2 + q() * 5, 4 + q() * 9, 0, q() * 3, 0); }
    var group = new THREE.Group(), still = k.build(1 / 95); group.add(still);
    // habitat ring
    var r = new Kit(), N = 44;
    for (i = 0; i < N; i++) {
      a = i / N * TAU; var L = Rr * TAU / N * 1.03, x = Math.cos(a) * Rr, z = Math.sin(a) * Rr, ry = -a + Math.PI / 2, m = i % 11 === 0 ? 'sPaint' : i % 4 === 1 ? 'sDark' : 'sHull';
      r.box(m, x, -46, z, L, 20, 26, 0, ry, 0);
      r.box(win, Math.cos(a) * (Rr + 13.5), -46, Math.sin(a) * (Rr + 13.5), L, 12, 2, 0, ry, 0);
      r.box(win, Math.cos(a) * (Rr - 13.5), -46, Math.sin(a) * (Rr - 13.5), L * .92, 12, 2, 0, ry, 0);
      if (i % 2) r.box('sDark', x, -34, z, L * .55, 5, 13, 0, ry, 0);
      if (i % 4 === 0) r.box(lamp, Math.cos(a) * (Rr + 8), -35.4, Math.sin(a) * (Rr + 8), L * .6, .9, 1.8, 0, ry, 0);
      if (q() < .8) r.box(q() < .5 ? 'sHull' : 'sDark', Math.cos(a) * (Rr + (q() - .5) * 16), -58, Math.sin(a) * (Rr + (q() - .5) * 16), 5 + q() * 14, 6 + q() * 16, 5 + q() * 9, 0, ry, 0);
    }
    var spokes = 3 + (q() * 3 | 0);
    for (i = 0; i < spokes; i++) {
      a = i / spokes * TAU + .3; s = (Rr + 60) / 2;
      r.box('sHull', Math.cos(a) * s, -48, Math.sin(a) * s, Rr - 60, 9, 13, 0, -a, 0); r.box('sDark', Math.cos(a) * s, -42, Math.sin(a) * s, Rr - 64, 5, 5, 0, -a, 0);
      for (var j = 0; j < 5; j++) r.box('sDark', Math.cos(a) * (72 + j * 20), -48, Math.sin(a) * (72 + j * 20), 4, 13, 17, 0, -a, 0);
    }
    var ring = r.build(1 / 95); group.add(ring);
    // skyline on the east and west rims: lanes enter from north and south
    var t = new Kit(), towers = type === 'course' ? 26 : type === 'project' ? 10 : 15;
    for (i = 0; i < towers; i++) {
      a = (q() - .5) * 1.5 + (i % 2 ? Math.PI : 0); s = Rr + 26 + q() * 26; var h = 26 + Math.pow(q(), 1.6) * 122, w = 9 + q() * 13;
      x = Math.cos(a) * s; z = Math.sin(a) * s;
      t.box(win, x, -52 + h / 2, z, w, h, w * (.7 + q() * .6), 0, -a, 0);
      t.box('sHull', x, -52 + h * .3, z, w + 4, 3, w + 4, 0, -a, 0); t.box('sDark', x, -50 + h, z, w * .7, 4, w * .7, 0, -a, 0);
      if (q() < .5) { t.box('sHull', x, -40 + h, z, 1, 26, 1); t.box(off ? 'red' : 'white', x, -26 + h, z, 1.6, 1.6, 1.6); }
    }
    for (i = 0; i < 2; i++) { a = i * Math.PI; t.box('sDark', Math.cos(a) * (Rr + 32), -54, 0, 62, 10, 190); t.box('sPaint', Math.cos(a) * (Rr + 32), -48, 0, 40, 4, 150); }
    if (type === 'project') for (i = -1; i <= 1; i++) { t.box('sHull', -128, 14, i * 60, 7, 130, 7); t.box('sHull', 128, 14, i * 60, 7, 130, 7); t.box('trimS', 0, 80, i * 60, 264, 7, 9); }
    if (type === 'program') for (i = 0; i < 40; i++) { a = i / 40 * TAU; t.box(i % 5 ? 'sHull' : 'sPaint', Math.cos(a) * 246, -46, Math.sin(a) * 246, 40, 9, 11, 0, -a + Math.PI / 2, 0); }
    if (type === 'challenge') for (i = 0; i < 4; i++) { a = i * TAU / 4 + .785; t.add('sPaint', cyl(9, 22, 170, 4), [Math.cos(a) * 218, 20, Math.sin(a) * 218]); t.box(lamp, Math.cos(a) * 218, 108, Math.sin(a) * 218, 9, 9, 9); }
    if (type === 'quest') for (i = 0; i < 40; i++) { a = i / 40 * TAU; t.box(i % 4 ? 'sHull' : lamp, Math.cos(a) * 128, 8 + Math.sin(a) * 128, 0, 22, 14, 20, 0, 0, a + Math.PI / 2); }
    group.add(t.build(1 / 95, { trimS: MAT.trim }));
    var bk = glow(130, off ? 1.2 : done ? accent.r * 5 : 5, off ? .1 : done ? accent.g * 5 : 2.2, off ? .06 : done ? accent.b * 5 : .5); bk.position.y = -26; group.add(bk);
    group.position.set(wx(node.x), 0, wx(node.y)); group.rotation.y = 0;
    return { g: group, ring: ring, glow: bk, x: node.x, y: node.y, off: off };
  }

  // ════════════════ GATES — rings along every link ═════════════════════
  var GATE_R = 92, gates = [], gateRoot = new THREE.Group(); scene.add(gateRoot);
  function gateKit(state) {
    var k = new Kit(), q = rng(4242), N = 40, i, j, lamp = state === 'locked' ? 'red' : state === 'done' ? 'go' : 'amber';
    for (i = 0; i < N; i++) {
      var a = i / N * TAU, c = Math.cos(a), s = Math.sin(a), L = GATE_R * TAU / N * 1.02, rz = a + Math.PI / 2;
      var m = i % 5 === 0 ? (state === 'locked' ? 'sRed' : 'sPaint') : i % 5 < 3 ? 'sHull' : 'sDark', w = 13 + (i % 5 === 0 ? 4 : 0) + q() * 2;
      k.box(m, c * GATE_R, s * GATE_R, 0, L, 8 + q() * 2, w, 0, 0, rz);
      if (i % 2) k.box(lamp, c * (GATE_R - 5.2), s * (GATE_R - 5.2), 0, L * .62, 1, 3.4, 0, 0, rz);
      if (i % 2 === 0) k.box('sDark', c * (GATE_R + 6), s * (GATE_R + 6), 0, L * .7, 4, 7, 0, 0, rz);
      for (j = 0; j < 3; j++) k.box(q() < .5 ? 'sDark' : 'sHull', c * (GATE_R + (q() - .5) * 5), s * (GATE_R + (q() - .5) * 5), (q() < .5 ? -1 : 1) * (w / 2 + .5), 2 + q() * 5, 2 + q() * 4, 2 + q() * 2, 0, 0, rz);
    }
    for (i = 0; i < 4; i++) {      // pylons with nav lamps
      a = i * TAU / 4 + TAU / 8; c = Math.cos(a); s = Math.sin(a);
      k.box('sHull', c * (GATE_R + 15), s * (GATE_R + 15), 0, 9, 24, 9, 0, 0, a + Math.PI / 2 + Math.PI / 2 * 0); k.box('sDark', c * (GATE_R + 24), s * (GATE_R + 24), 0, 20, 5, 5, 0, 0, a);
      k.box(state === 'locked' ? 'red' : 'white', c * (GATE_R + 35), s * (GATE_R + 35), 0, 2.2, 2.2, 2.2);
    }
    return k;
  }
  var gateGeo = {};
  ['open', 'locked', 'done'].forEach(function (st) { var k = gateKit(st), o = {}; for (var m in k.bins) o[m] = k.merge(m, 1 / 60); gateGeo[st] = o; });
  var beaconGeo = new THREE.BoxGeometry(2.6, 1.2, 9), beaconMat = new THREE.MeshBasicMaterial({ fog: false });

  function linkState(a, b) {
    if (a.status === 'completed' && (b.status === 'completed' || b.status === 'in_progress')) return 'done';
    if (a.status === 'completed' || a.status === 'unlocked' || b.status === 'unlocked') return 'open';
    return 'locked';
  }
  var netSig = '', stations = [];
  function clearGroup(g) { while (g.children.length) { var c = g.children.pop(); c.parent = null; c.traverse && c.traverse(function (o) { if (o.isMesh && o.userData.own !== false && o.geometry) o.geometry.dispose(); }); } }
  function rebuildNetwork() {
    var list = Object.values(nodeElements), pos = {}, sig = '';
    list.forEach(function (ne) { var x = parseFloat(ne.el.style.left) || 0, y = parseFloat(ne.el.style.top) || 0; pos[ne.node.id] = { x: x, y: y, n: ne.node }; sig += [ne.node.id, x | 0, y | 0, ne.node.status, ne.node.nodeType, (ne.node.requires || []).join()].join('|') + ';'; });
    if (sig === netSig) return;
    netSig = sig; clearGroup(stationRoot); clearGroup(gateRoot); gates = []; stations = [];
    for (var id in pos) { var p = pos[id], st = buildStation({ id: id, x: p.x, y: p.y, status: p.n.status, nodeType: p.n.nodeType }); stations.push(st); stationRoot.add(st.g); }
    var beacons = [];
    for (id in pos) (pos[id].n.requires || []).forEach(function (rq) {
      var A = pos[rq], B = pos[id]; if (!A) return;
      var my = (A.y + B.y) / 2, st = linkState(A.n, B.n);
      var P = [[A.x, A.y], [A.x, my], [B.x, my], [B.x, B.y]];
      function at(t) { var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]]; }
      var pts = [], len = 0, i; for (i = 0; i <= 80; i++) { pts.push(at(i / 80)); if (i) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); }
      var n = Math.max(2, Math.round((len - 140) / 165)), acc = 0, next = 88, step = (len - 176) / (n - 1), made = 0, nb = 60;
      for (i = 1; i <= 80; i++) {
        var a = pts[i - 1], b = pts[i], dl = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / dl, ty = (b[1] - a[1]) / dl;
        while (made < n && acc + dl >= next - .01) {
          var f = clamp((next - acc) / dl, 0, 1);
          gates.push({ p: new V3(wx(lerp(a[0], b[0], f)), 4, wx(lerp(a[1], b[1], f))), t: new V3(tx, 0, ty), st: st, to: B.n, from: A.n, i: ++made, n: n, flash: 0 });
          next += step;
        }
        while (acc + dl >= nb && nb < len - 58) { f = (nb - acc) / dl; for (var s = -1; s <= 1; s += 2) beacons.push([lerp(a[0], b[0], f) - ty * s * 19, lerp(a[1], b[1], f) + tx * s * 19, Math.atan2(tx, ty), st]); nb += 15; }
        acc += dl;
      }
    });
    var o = new THREE.Object3D();
    ['open', 'locked', 'done'].forEach(function (st) {
      var g = gates.filter(function (x) { return x.st === st; }); if (!g.length) return;
      for (var m in gateGeo[st]) {
        var mat = MAT[m] || LAMP[m], im = new THREE.InstancedMesh(gateGeo[st][m], mat, g.length); im.userData.own = false;
        g.forEach(function (x, i) { o.position.copy(x.p); o.rotation.set(0, Math.atan2(x.t.x, x.t.z), 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
        im.frustumCulled = false; im.castShadow = im.receiveShadow = !!mat.isMeshStandardMaterial; gateRoot.add(im);
      }
    });
    if (beacons.length) {
      var bm = new THREE.InstancedMesh(beaconGeo, beaconMat, beacons.length), col = new THREE.Color(); bm.userData.own = false; bm.frustumCulled = false;
      beacons.forEach(function (b, i) {
        o.position.set(wx(b[0]), -34, wx(b[1])); o.rotation.set(0, b[2], 0); o.updateMatrix(); bm.setMatrixAt(i, o.matrix);
        if (b[3] === 'locked') col.setRGB(.55, .06, .04); else if (b[3] === 'done') col.copy(accent).multiplyScalar(4); else col.setRGB(4, 1.7, .35);
        bm.setColorAt(i, col);
      });
      gateRoot.add(bm);
    }
    gateRoot.add(flash);
  }
  // ring of light when a gate is cleared
  var flash = new THREE.Mesh(new THREE.TorusGeometry(GATE_R - 5, .7, 8, 72), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  flash.visible = false; flash.userData.own = false; flash.userData.a = 0;

  // ════════════════ SPACE OBJECTS from the existing game ═══════════════
  var objRoot = new THREE.Group(); scene.add(objRoot);
  var clusterGeo = [rockGeo(101, 9), rockGeo(102, 9), rockGeo(103, 9)];
  var clusterMat = new THREE.MeshStandardMaterial({ color: 0x9a8573, vertexColors: true, normalMap: rockTex, roughness: .9, metalness: .1, envMapIntensity: 1.2 });
  var objs = new Map();
  function makeObj(o) {
    var g = new THREE.Group(), q = rng(hash(o.type + (o.x | 0) + '_' + (o.y | 0))), i;
    if (o.type === 'asteroids') {
      for (i = 0; i < (o.hp || 6); i++) {
        var m = new THREE.Mesh(clusterGeo[i % 3], clusterMat), a = q() * TAU, r = Math.sqrt(q()) * 230 * S, s = 40 + q() * 105;
        m.position.set(Math.cos(a) * r, (q() - .5) * 90, Math.sin(a) * r); m.scale.setScalar(s); m.rotation.set(q() * 6, q() * 6, q() * 6); m.castShadow = m.receiveShadow = true; m.userData.spin = .05 + q() * .2; m.userData.own = false; g.add(m);
      }
    } else if (o.type === 'blackhole') {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(150, 48, 32), new THREE.MeshBasicMaterial({ color: 0, fog: false })));
      var disc = new THREE.Mesh(new THREE.RingGeometry(190, 620, 96, 1), new THREE.ShaderMaterial({
        side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: plasmaU.uT },
        vertexShader: 'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: NOISE + 'uniform float uT;varying vec2 vP;void main(){float r=length(vP);float a=atan(vP.y,vP.x)+uT*260./r+log(r)*3.;float n=fbm(vec3(cos(a)*3.,sin(a)*3.,r*.012));float k=smoothstep(190.,215.,r)*pow(1.-smoothstep(200.,620.,r),1.6);' +
          'gl_FragColor=vec4(mix(vec3(1.,.28,.05),vec3(1.,.9,.72),exp(-(r-190.)*.011))*k*pow(n*1.5,2.4)*6.,1.);}'
      })); disc.rotation.x = -Math.PI / 2 + .22; g.add(disc);
      var halo = glow(760, 1.8, .8, .3); g.add(halo);
    } else if (o.type === 'derelict') {
      var k = new Kit(); k.add('sHull', cyl(26, 26, 110, 10), null, [0, 0, 1.3]); k.box('sDark', 10, 6, 0, 60, 34, 44, .2, .3, 1.1);
      for (i = 0; i < 26; i++) k.box(q() < .5 ? 'sHull' : 'sDark', (q() - .5) * 110, (q() - .5) * 50, (q() - .5) * 60, 4 + q() * 22, 4 + q() * 12, 4 + q() * 18, q(), q(), q());
      g.add(k.build(1 / 60)); g.userData.lamp = glow(90, 7, 3, .6); g.userData.lamp.position.y = 46; g.add(g.userData.lamp);
    } else if (o.type === 'comet') {
      g.add(glow(300, 3, 5, 7)); var tail = new THREE.Mesh(new THREE.ConeGeometry(60, 1500, 20, 1, true), plasmaMat(.2)); g.userData.tail = tail; tail.geometry.translate(0, -750, 0); g.add(tail);
    } else return null;
    objRoot.add(g); return g;
  }
  function syncObjects(dt, T) {
    var live = new Set();
    (window.pflxSpaceObjects || []).forEach(function (o) {
      if (o.type === 'pirate') return;                    // pirates keep their DOM marker for now
      live.add(o); var g = objs.get(o);
      if (g === undefined) { g = makeObj(o); objs.set(o, g); }
      if (!g) return;
      g.position.set(wx(o.x), o.type === 'blackhole' ? -60 : 0, wx(o.y)); g.visible = !o.depleted && !o.collected;
      if (o.type === 'asteroids') { while (o.hp >= 0 && g.children.length > o.hp) g.remove(g.children[g.children.length - 1]); g.children.forEach(function (m) { m.rotation.y += m.userData.spin * dt; m.rotation.x += m.userData.spin * .6 * dt; }); }
      if (o.type === 'derelict') { g.rotation.y += .1 * dt; g.userData.lamp.material.opacity = .3 + .7 * Math.max(0, Math.sin(T * 3)); }
      if (o.type === 'comet') g.userData.tail.quaternion.setFromUnitVectors(new V3(0, 1, 0), new V3(o.vx, 0, o.vy).normalize());
    });
    objs.forEach(function (g, o) { if (!live.has(o)) { if (g) { objRoot.remove(g); g.traverse(function (m) { if (m.isMesh && m.userData.own !== false) m.geometry.dispose(); }); } objs.delete(o); } });
  }

  // sparks (replaces the classic burst while this renderer is up)
  var SP = 500, spark = { P: new Float32Array(SP * 3), C: new Float32Array(SP * 4), v: [], i: 0 };
  for (var si = 0; si < SP; si++) spark.v.push({ x: 0, y: 0, z: 0, l: 0, d: 1, r: 0, g: 0, b: 0 });
  var sparkG = new THREE.BufferGeometry(); sparkG.setAttribute('position', new THREE.BufferAttribute(spark.P, 3)); sparkG.setAttribute('c', new THREE.BufferAttribute(spark.C, 4));
  var sparkM = new THREE.Points(sparkG, new THREE.ShaderMaterial({ uniforms: { uD: starDpr }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute vec4 c;uniform float uD;varying vec3 vC;void main(){vC=c.rgb*c.a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(uD*2600./-mv.z,1.,16.);}',
    fragmentShader: 'varying vec3 vC;void main(){gl_FragColor=vec4(vC*pow(max(0.,1.-length(gl_PointCoord-.5)*2.),1.5),1.);}' }));
  sparkM.frustumCulled = false; scene.add(sparkM);
  if (window.pflxSpace) {
    var classicBurst = window.pflxSpace.burst;
    window.pflxSpace.burst = function (lx, ly, rgb, count, o) {
      if (!window.pflxRealActive) return classicBurst(lx, ly, rgb, count, o);
      o = o || {}; if (typeof o.dir === 'number') return;  // engine exhaust: the plasma covers it
      var c = String(rgb || '150,220,255').split(',').map(function (v) { return Math.pow(v / 255, 2.2) * 5; });
      for (var i = 0; i < Math.min(80, count || 16); i++) {
        var k = spark.i++ % SP, v = spark.v[k], a = Math.random() * TAU, e = Math.random() * 2 - 1, sp = (o.speed || 90) * S * (.35 + Math.random() * .9);
        spark.P[k * 3] = wx(lx); spark.P[k * 3 + 1] = 0; spark.P[k * 3 + 2] = wx(ly);
        v.x = Math.cos(a) * sp; v.y = e * sp * .7; v.z = Math.sin(a) * sp; v.l = v.d = o.dur || .8; v.r = c[0]; v.g = c[1]; v.b = c[2];
      }
    };
  }
  function stepSparks(dt) {
    for (var i = 0; i < SP; i++) { var v = spark.v[i]; if (v.l > 0) { v.l -= dt; spark.P[i * 3] += v.x * dt; spark.P[i * 3 + 1] += v.y * dt; spark.P[i * 3 + 2] += v.z * dt; v.x *= .985; v.y *= .985; v.z *= .985; } var a = Math.max(0, v.l / v.d); spark.C[i * 4] = v.r; spark.C[i * 4 + 1] = v.g; spark.C[i * 4 + 2] = v.b; spark.C[i * 4 + 3] = a; }
    sparkG.attributes.position.needsUpdate = sparkG.attributes.c.needsUpdate = true;
  }

  // ── hero ship ────────────────────────────────────────────────────────
  var ship = buildShip(), shipRig = new THREE.Group(); shipRig.add(ship); shipRig.rotation.order = 'YXZ'; scene.add(shipRig);
  var flames = [], flares = [];
  ship.userData.nozzles.forEach(function (n) {
    [[2.75, 1.5, 0], [1.7, .5, 1]].forEach(function (c) {
      var g = new THREE.CylinderGeometry(c[1], c[0], 1, 28, 20, true); g.rotateX(Math.PI / 2); g.translate(0, 0, .5);
      // rotateX(+90°) sends +y to +z: the narrow end trails behind the nozzle
      var m = new THREE.Mesh(g, plasmaMat(c[2])); m.position.set(n[0], n[1], n[2]); m.userData.core = c[2]; ship.add(m); flames.push(m);
    });
    var f = glow(16, 3, 5, 8); f.position.set(n[0], n[1], n[2] + .8); ship.add(f); flares.push(f);
  });
  var engLight = new THREE.PointLight(0x66ccff, 2.4, 60, 1.6); engLight.position.set(0, 3, 25); ship.add(engLight);
  var navL = glow(5, 9, .4, .3), navR = glow(5, .4, 8, 1.4); navL.position.set(-26.6, -.6, 12.6); navR.position.set(26.6, -.6, 12.6); ship.add(navL, navR);
  warpHooks.push(function () { engLight.color.copy(warp).lerp(new THREE.Color(1, 1, 1), .25); flares.forEach(function (f) { f.material.color.copy(warp).lerp(new THREE.Color(.7, .9, 1), .45).multiplyScalar(2.2); }); });
  onWarp(); readWarp();

  // ════════════════ POST — blur, bloom, grade ══════════════════════════
  var HF = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false };
  var rtScene, rtBlur, rtLdr, mips = [], W = 1, H = 1;
  function sm(uniforms, frag) { return new THREE.ShaderMaterial({ uniforms: uniforms, vertexShader: FSQ, fragmentShader: 'varying vec2 vU;' + frag, depthTest: false, depthWrite: false }); }
  var mBlur = sm({ tC: { value: null }, tD: { value: null }, uInv: { value: new THREE.Matrix4() }, uPrev: { value: new THREE.Matrix4() }, uNF: { value: new THREE.Vector2() }, uMask: { value: 150 }, uK: { value: 1 }, uN: { value: 10 } },
    'uniform sampler2D tC,tD;uniform mat4 uInv,uPrev;uniform vec2 uNF;uniform float uMask,uK;uniform int uN;' +
    'float lin(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}' +
    'void main(){vec4 c=texture2D(tC,vU);float d=texture2D(tD,vU).r;float z=lin(d);if(z<uMask){gl_FragColor=c;return;}' +
    'vec4 p=uInv*vec4(vU*2.-1.,d*2.-1.,1.);p/=p.w;vec4 q=uPrev*p;vec2 v=(vU*2.-1.-q.xy/q.w)*.5*uK;float l=length(v);if(q.w<=0.||l<.0004){gl_FragColor=c;return;}v*=min(l,.055)/l;' +
    'float j=ig(gl_FragCoord.xy)-.5;vec3 s=c.rgb;float w=1.;for(int i=0;i<16;i++){if(i>=uN)break;float t=(float(i)+.5+j)/float(uN)-.5;vec2 u=vU+v*t;float k=step(uMask,lin(texture2D(tD,u).r));s+=min(texture2D(tC,u).rgb,vec3(24.))*k;w+=k;}gl_FragColor=vec4(s/w,1.);}');
  var mPre = sm({ tC: { value: null }, uP: { value: new THREE.Vector2() } },
    'uniform sampler2D tC;uniform vec2 uP;vec3 f(vec2 o){vec3 c=min(texture2D(tC,vU+o*uP).rgb,vec3(40.));float b=max(c.r,max(c.g,c.b));float k=clamp(b-.7,0.,.6);k=k*k/1.2;c*=max(k,b-1.)/max(b,1e-4);return c/(1.+max(c.r,max(c.g,c.b))*.12);}' +
    'void main(){gl_FragColor=vec4((f(vec2(-1.,-1.))+f(vec2(1.,-1.))+f(vec2(-1.,1.))+f(vec2(1.,1.)))*.25,1.);}');
  var mDown = sm({ tC: { value: null }, uP: { value: new THREE.Vector2() } },
    'uniform sampler2D tC;uniform vec2 uP;vec3 f(float x,float y){return texture2D(tC,vU+vec2(x,y)*uP).rgb;}' +
    'void main(){vec3 c=f(0.,0.)*.125+(f(-2.,-2.)+f(2.,-2.)+f(-2.,2.)+f(2.,2.))*.03125+(f(0.,-2.)+f(0.,2.)+f(-2.,0.)+f(2.,0.))*.0625+(f(-1.,-1.)+f(1.,-1.)+f(-1.,1.)+f(1.,1.))*.125;gl_FragColor=vec4(c,1.);}');
  var mUp = sm({ tC: { value: null }, uP: { value: new THREE.Vector2() }, uK: { value: 1 } },
    'uniform sampler2D tC;uniform vec2 uP;uniform float uK;vec3 f(float x,float y){return texture2D(tC,vU+vec2(x,y)*uP).rgb;}' +
    'void main(){vec3 c=f(0.,0.)*4.+(f(0.,-1.)+f(0.,1.)+f(-1.,0.)+f(1.,0.))*2.+f(-1.,-1.)+f(1.,-1.)+f(-1.,1.)+f(1.,1.);gl_FragColor=vec4(c/16.*uK,1.);}');
  mUp.blending = THREE.AdditiveBlending; mUp.transparent = true;
  var mGrade = sm({ tC: { value: null }, tB: { value: null }, uT: plasmaU.uT, uExp: { value: .84 }, uB: { value: .16 }, uW: { value: warp }, uFast: { value: 0 }, uA: { value: 1 }, uFlat: { value: 0 } },
    'uniform sampler2D tC,tB;uniform float uT,uExp,uB,uFast,uA;uniform vec3 uW;' +
    'vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.);}' +
    'void main(){vec2 d=vU-.5;float r=dot(d*vec2(uA>1.?1.:uA,1.),d);vec2 ca=d*r*(.004+uFast*.006);vec3 c;c.r=texture2D(tC,vU+ca).r;c.g=texture2D(tC,vU).g;c.b=texture2D(tC,vU-ca).b;' +
    'vec3 b=texture2D(tB,vU).rgb;c+=b*uB;c*=uExp*1.35;c=aces(c);' +
    // split tone: cool shadows, warm highlights, a breath of the active Reality Warp
    'float l=dot(c,vec3(.2126,.7152,.0722));vec3 w=uW/max(max(uW.r,max(uW.g,uW.b)),.001);c=mix(vec3(l),c,1.13);' +
    'c+=(vec3(-.004,.001,.014)+w*.010)*(1.-smoothstep(0.,.35,l));c*=mix(vec3(1.),vec3(1.05,1.,.93),smoothstep(.25,.9,l));' +
    'c*=1.-smoothstep(.16,.62,r)*.55;c=pow(max(c,0.),vec3(.4545));c=mix(c,c*c*(3.-2.*c),.22);' +
    'float g=fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*.022*(1.-l*.6);gl_FragColor=vec4(c,dot(c,vec3(.299,.587,.114)));}');
  var mFxaa = sm({ tC: { value: null }, uP: { value: new THREE.Vector2() } },
    'uniform sampler2D tC;uniform vec2 uP;float L(vec2 o){return texture2D(tC,vU+o*uP).a;}void main(){float a=L(vec2(-1.,-1.)),b=L(vec2(1.,-1.)),c=L(vec2(-1.,1.)),d=L(vec2(1.,1.)),m=L(vec2(0.));' +
    'float lo=min(m,min(min(a,b),min(c,d))),hi=max(m,max(max(a,b),max(c,d)));vec3 o=texture2D(tC,vU).rgb;if(hi-lo<max(.03,hi*.08)){gl_FragColor=vec4(o,1.);return;}' +
    'vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float k=max((a+b+c+d)*.03125,.0078);g=clamp(g/(min(abs(g.x),abs(g.y))+k),-8.,8.)*uP;' +
    'vec3 A=.5*(texture2D(tC,vU+g*(1./3.-.5)).rgb+texture2D(tC,vU+g*(2./3.-.5)).rgb);vec3 B=A*.5+.25*(texture2D(tC,vU-g*.5).rgb+texture2D(tC,vU+g*.5).rgb);float l=dot(B,vec3(.299,.587,.114));gl_FragColor=vec4(l<lo||l>hi?A:B,1.);}');

  function resize() {
    var t = TIERS[gfx.tier], pr = Math.min(window.devicePixelRatio || 1, t.dpr) * gfx.scale;
    R.setPixelRatio(1); W = Math.max(2, Math.round(innerWidth * pr)); H = Math.max(2, Math.round(innerHeight * pr));
    R.setSize(W, H, false); cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; starDpr.value = Math.max(.8, pr);
    [rtScene, rtBlur, rtLdr].concat(mips).forEach(function (r) { if (r) { if (r.depthTexture) r.depthTexture.dispose(); r.dispose(); } });
    rtScene = new THREE.WebGLRenderTarget(W, H, Object.assign({}, HF, { depthBuffer: true }));
    rtScene.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType);
    rtBlur = t.blur ? new THREE.WebGLRenderTarget(W, H, HF) : null;
    rtLdr = t.fxaa ? new THREE.WebGLRenderTarget(W, H, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }) : null;
    mips = []; var w = W, h = H; for (var i = 0; i < t.bloom; i++) { w = Math.max(2, w >> 1); h = Math.max(2, h >> 1); mips.push(new THREE.WebGLRenderTarget(w, h, HF)); }
    lastPV = null;
  }
  function setTier(name) {
    gfx.tier = name; var t = TIERS[name];
    fields.forEach(function (f) { f.g.instanceCount = Math.max(6, Math.round(f.n * t.rocks)); });
    sun.castShadow = !!t.shadow;
    if (t.shadow && sun.shadow.mapSize.x !== t.shadow) { sun.shadow.mapSize.set(t.shadow, t.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
    resize(); hudGfx();
  }

  // ════════════════ CAMERA ═════════════════════════════════════════════
  // The overview looks straight down through a shifted lens: the map plane
  // lands exactly on the DOM map (drag, click and edit stay pixel-true)
  // while stations still show their sides.
  var LEAN = .62, BF = 38, mix = 0, bird = { x: 0, z: 0, zoom: .5 }, heading = null, roll = 0, speedN = 0, boost = 0;
  var Qb = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), Qc = new THREE.Quaternion(), Pb = new V3(), Pc = new V3(), tmp = new V3(), M4 = new THREE.Matrix4(), UP = new V3(0, 1, 0);
  function mode() { return pflxCamera.mode; }
  function layout(dt) {
    var flight = mode() !== 'birdseye';
    mix = REDUCED ? (flight ? 1 : 0) : clamp(mix + (flight ? 1 : -1) * dt / 1.25, 0, 1);
    var m = smooth(mix), vh = innerHeight, portrait = innerWidth < innerHeight;
    if (!flight) { bird.zoom = zoom; bird.x = (innerWidth / 2 - panX) / zoom; bird.z = (vh / 2 - panY) / zoom; }
    // overview pose
    var p11 = 1 / Math.tan(BF * Math.PI / 360), Hh = p11 * vh * S / (2 * bird.zoom);
    Pb.set(wx(bird.x), Hh, wx(bird.z) + Hh * LEAN);
    // chase pose
    var cock = mode() === 'cockpit', fx = Math.cos(heading), fz = Math.sin(heading), back = cock ? -10 : (portrait ? 150 : 104) + speedN * 10 + boost * 14, up = cock ? 5 : portrait ? 52 : 34;
    Pc.set(shipRig.position.x - fx * back, shipRig.position.y + up, shipRig.position.z - fz * back);
    if (!REDUCED && boost > .05) { Pc.x += (Math.random() - .5) * boost * 1.3; Pc.y += (Math.random() - .5) * boost * 1.3; }
    tmp.set(shipRig.position.x + fx * 240, shipRig.position.y + (cock ? 8 : portrait ? -30 : -42), shipRig.position.z + fz * 240);
    M4.lookAt(Pc, tmp, UP); Qc.setFromRotationMatrix(M4); Qc.multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 0, 1), roll * .16));
    cam.position.lerpVectors(Pb, Pc, m); cam.quaternion.copy(Qb).slerp(Qc, m);
    cam.fov = lerp(BF, (portrait ? 74 : 60) + speedN * 5 + boost * 11, m); cam.aspect = innerWidth / vh;
    cam.near = lerp(400, 3, Math.sqrt(m)); cam.far = 60000; cam.updateProjectionMatrix();
    cam.projectionMatrix.elements[9] += p11 * LEAN * (1 - m);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.updateMatrixWorld(true); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    skyCam.fov = lerp(62, cam.fov, m); skyCam.aspect = cam.aspect; skyCam.updateProjectionMatrix(); skyCam.quaternion.copy(cam.quaternion);
    skyCam.position.set(cam.position.x * .35, (cam.position.y - 40) * lerp(.2, 0, m), cam.position.z * .35);
     skyCam.updateMatrixWorld(true);
    rockU.uBird.value = 1 - m; rockMats.forEach(function (r) { r.color.copy(ROCK_DIM).lerp(ROCK_LIT, m); }); rockU.uC.value.set(lerp(wx(bird.x), cam.position.x, m), 0, lerp(wx(bird.z), cam.position.z, m));
    scene.fog.density = lerp(1.1e-5, 1.25e-4, m); dust.uniforms.uC.value.copy(cam.position); dust.uniforms.uA.value = m * (.25 + speedN * .8 + boost);
  }

  // ════════════════ DOM ON THE 3D MAP ══════════════════════════════════
  var css = document.createElement('style');
  css.textContent =
    'body.real-space .station-structure,body.real-flight #connectorSvg,body.real-space #chaseShip,body.real-space .chase-vignette{display:none !important}' +
    'body.real-space #pflxShip{opacity:0 !important}' +
    'body.real-space #speedStreaks::before{display:none}' +
    'body.real-flight #nodeLayer,body.real-flight #discoveryLayer{transform:none !important}' +
    'body.real-flight .skill-node{transform:translate(-50%,-50%) !important;transition:none !important}' +
    'body.real-flight .skill-node .station-orbit,body.real-flight .skill-node .station-lights,body.real-flight .space-sector{display:none !important}' +
    'body.real-flight .skill-node .node-label{text-shadow:0 1px 3px #000,0 0 12px #000}' +
    '#rx{position:fixed;left:50%;top:78px;transform:translateX(-50%);z-index:150;display:flex;flex-direction:column;align-items:center;gap:6px;font-family:Orbitron,sans-serif;color:#e8f6ff;pointer-events:none;max-width:96vw}' +
    '#rx .rx-spd{display:none;align-items:center;gap:10px;text-shadow:0 1px 4px #000}body.real-flight #rx .rx-spd{display:flex}' +
    '#rx .rx-seg{display:flex;gap:3px}#rx .rx-seg i{width:13px;height:5px;border-radius:1px;background:rgba(255,255,255,.16)}#rx .rx-seg i.on{background:#eaf7ff}#rx .rx-seg i.on.h{background:#ffab3d}#rx .rx-seg i.on.r{background:#ff5148}' +
    '#rx .rx-n{font-size:20px;font-weight:700;min-width:62px;text-align:right;font-variant-numeric:tabular-nums}#rx .rx-u{font-size:12px;opacity:.75}' +
    '#rx .rx-gate{font-size:13px;font-weight:600;opacity:0;transition:opacity .25s;text-shadow:0 1px 6px #000;color:var(--pflx-cyan,#00d4ff)}#rx .rx-gate.on{opacity:1}' +
    '#rxG{position:relative;display:flex;gap:6px;pointer-events:auto;order:-1}' +
    '#rxG button{font:600 12px Orbitron,sans-serif;min-height:32px;padding:0 12px;color:#d9f4ff;background:rgba(6,12,22,.82);border:1px solid rgba(0,212,255,.35);border-radius:8px;cursor:pointer;white-space:nowrap}' +
    '#rxG button:hover{background:rgba(0,212,255,.18);color:#fff}' +
    '#rxM{position:absolute;top:38px;left:0;display:none;flex-direction:column;gap:4px;padding:6px;background:rgba(6,12,22,.95);border:1px solid rgba(0,212,255,.35);border-radius:10px;min-width:190px}#rxM.on{display:flex}#rxM button{text-align:left;border-color:transparent}#rxM button[aria-checked=true]{border-color:var(--pflx-cyan,#00d4ff)}' +
    '@media (min-width:641px) and (max-width:1280px){body.real-flight #rx{left:58%}}@media (min-width:641px) and (max-width:1010px){body:not(.real-flight) #rx{top:auto;bottom:150px}body:not(.real-flight) #rxM{top:auto;bottom:38px}}@media (max-width:640px){#rx{top:112px}#rxG button{min-height:44px}#rxM{top:50px}#rx .rx-seg i{width:9px}}';
  document.head.appendChild(css);
  var P = new V3(), flightDom = false, touched = new Set();
  function untouch(el) { el.style.translate = el.style.scale = el.style.zIndex = el.style.visibility = ''; if (el.classList.contains('skill-node')) el.style.opacity = ''; }
  var VP = new THREE.Matrix4();
  function place(el, m) {
    if (el.id === 'connectorSvg' || el.id === 'pflxShip' || !el.style || el.style.left === '') return;
    var x = parseFloat(el.style.left), y = parseFloat(el.style.top); if (!isFinite(x) || !isFinite(y)) return;
    var node = el.classList.contains('skill-node');
    P.set(wx(x), node ? 104 * m : 0, wx(y)); var dist = P.distanceTo(cam.position); P.applyMatrix4(VP);
    touched.add(el);
    var bad = P.z > 1 || P.z < -1 || Math.abs(P.x) > 1.5 || Math.abs(P.y) > 1.5 || (m > .95 && dist > (node ? 9000 : 4200));
    if (bad) { el.style.visibility = 'hidden'; return; }
    el.style.visibility = '';
    var sx = (P.x * .5 + .5) * innerWidth, sy = (.5 - P.y * .5) * innerHeight, s = lerp(bird.zoom, node ? clamp(1050 / dist, .42, 1.05) : clamp(700 / dist, .16, 1.5), m);
    el.style.translate = (sx - x).toFixed(1) + 'px ' + (sy - y).toFixed(1) + 'px'; el.style.scale = s.toFixed(3);
    if (node) { el.style.zIndex = String(Math.max(1, 900 - (dist / 12 | 0))); el.style.opacity = (clamp(1.35 - dist / 7000, .22, 1) * lerp(1, clamp((dist - 130) / 260, 0, 1), m)).toFixed(2); }
  }
  function syncDom() {
    var on = mix > 0;
    if (on !== flightDom) {
      flightDom = on; document.body.classList.toggle('real-flight', on);
      if (!on) { touched.forEach(untouch); touched.clear(); applyTransform(); }
    }
    if (!on) return;
    VP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); var m = smooth(mix), i, c;
    c = nodeLayer.children; for (i = 0; i < c.length; i++) place(c[i], m);
    var dl = document.getElementById('discoveryLayer'); if (dl) { c = dl.children; for (i = 0; i < c.length; i++) place(c[i], m); }
    c = canvas2.children; for (i = 0; i < c.length; i++) if (c[i] !== nodeLayer) place(c[i], m);
  }
  var canvas2 = document.getElementById('nodeCanvas');

  // aiming: cursor → point on the flight plane
  var flatS2W = window.pflxScreenToWorld, ray = new THREE.Raycaster();
  window.pflxScreenToWorld = function (cx, cy) {
    if (mix < .5) return flatS2W(cx, cy);
    P.set(cx / innerWidth * 2 - 1, 1 - cy / innerHeight * 2, .5).applyMatrix4(cam.projectionMatrixInverse).applyMatrix4(cam.matrixWorld).sub(cam.position).normalize();
    var t = P.y < -.012 ? -cam.position.y / P.y : 2600; t = Math.min(t, 2600); P.multiplyScalar(t).add(cam.position);
    return { x: P.x / S + 1000, y: P.z / S + 1000 };
  };

  // ── HUD: speed, gate call-out, graphics picker ───────────────────────
  var hud = document.createElement('div'); hud.id = 'rx';
  hud.innerHTML = '<div class="rx-spd" aria-hidden="true"><div class="rx-seg">' + new Array(13).join('<i></i>') + '</div><span class="rx-n">0</span><span class="rx-u">km/h</span></div><div class="rx-gate" role="status"></div>' +
    '<div id="rxG"><button type="button" id="rxB" aria-haspopup="menu" aria-expanded="false"></button><button type="button" id="rxC">Classic look</button><div id="rxM" role="menu"></div></div>';
  document.body.appendChild(hud);
  var segs = hud.querySelectorAll('.rx-seg i'), spdEl = hud.querySelector('.rx-n'), gateEl = hud.querySelector('.rx-gate'), menu = hud.querySelector('#rxM'), btn = hud.querySelector('#rxB');
  for (var gi = 0; gi < segs.length; gi++) segs[gi].className = gi > 9 ? 'r' : gi > 6 ? 'h' : '';
  [['auto', 'Auto'], ['high', 'High'], ['medium', 'Medium'], ['light', 'Light']].forEach(function (o) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitemradio'); b.dataset.k = o[0]; b.textContent = o[1];
    b.onclick = function () { gfx.pick = o[0]; gfx.scale = 1; try { localStorage.setItem('pflx_real_gfx', o[0]); } catch (e) {} setTier(TIERS[o[0]] ? o[0] : guessTier()); perf.n = 0; toggleMenu(false); };
    menu.appendChild(b);
  });
  function toggleMenu(on) { menu.classList.toggle('on', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false'); }
  btn.onclick = function () { toggleMenu(!menu.classList.contains('on')); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggleMenu(false); });
  function hudGfx() {
    btn.textContent = 'Graphics: ' + (gfx.pick === 'auto' ? 'Auto (' + TIERS[gfx.tier].label + ')' : TIERS[gfx.tier].label);
    menu.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.k === gfx.pick ? 'true' : 'false'); });
  }
  var classic = false, lost = false; // lost = the graphics context went away: show classic now, but don't remember it as a choice
  hud.querySelector('#rxC').onclick = function () {
    classic = !classic; this.textContent = classic ? 'Realistic look' : 'Classic look'; if (!lost) saved(LS, LOOK, classic ? 'classic' : null); lost = false; btn.style.display = classic ? 'none' : '';
    window.pflxRealActive = !classic; cv.style.display = classic ? 'none' : 'block'; old.style.display = classic ? '' : 'none';
    document.body.classList.toggle('real-space', !classic);
    if (classic) { touched.forEach(untouch); touched.clear(); document.body.classList.remove('real-flight'); flightDom = false; }
    else mix = mode() === 'birdseye' ? 0 : 1;
    applyTransform._lastTiltKey = null; applyTransform();
  };
  var gateT = 0;
  function gateSay(g) {
    var name = g.to.title || 'next module';
    gateEl.textContent = 'Gate ' + g.i + ' of ' + g.n + (g.st === 'locked' ? ' · ' + name + ' is still locked' : ' · ' + name + ' ahead'); gateEl.classList.add('on'); gateT = 2.4;
  }

  // ── the lighter mode switches itself on: watch real frame times ──────
  var perf = { n: 0, sum: 0, good: 0 };
  function watch(raw) {
    if (gfx.pick !== 'auto' || raw > 2) return; // a pause (tab switch, dialog), not a slow frame
    perf.n++; perf.sum += raw; if (perf.n < 75 && !(perf.n > 7 && perf.sum > 4)) return;
    var ms = perf.sum / perf.n * 1000; perf.n = 0; perf.sum = 0;
    if (ms > 27) {
      if (gfx.tier === 'high') setTier('medium'); else if (gfx.tier === 'medium') setTier('light');
      else if (gfx.scale > .55) { gfx.scale = Math.max(.55, gfx.scale - .2); resize(); }
    }
  }

  // ════════════════ FRAME ══════════════════════════════════════════════
  var T = 0, lastPV = null, lastPos = new V3(), prevShip = null, netT = 0, warpT = 0, A1 = new THREE.Matrix4(), A2 = new THREE.Matrix4();
  function relPV(origin) {      // view-projection relative to a point: keeps far-out coordinates precise
    A1.copy(cam.matrixWorldInverse); A2.makeTranslation(origin.x, origin.y, origin.z); return new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, A1).multiply(A2);
  }
  function update(dt) {
    T += dt; plasmaU.uT.value = T;
    if ((netT -= dt) <= 0) { netT = .5; rebuildNetwork(); }
    if ((warpT -= dt) <= 0) { warpT = 1.5; readWarp(); }
    var flight = mode() !== 'birdseye', sx = wx(pflxShip.x), sz = wx(pflxShip.y), want = flight && !pflxShip.flying ? window.pflxShipHeading : (pflxShipAngle - 90) * Math.PI / 180;
    if (pflxShip.flying) want = Math.atan2(pflxShip.targetY - pflxShip.y, pflxShip.targetX - pflxShip.x);
    if (heading === null) heading = want;
    var dh = Math.atan2(Math.sin(want - heading), Math.cos(want - heading)); heading += dh * (1 - Math.pow(.0009, dt));
    var turn = flight ? (window._pflxLastTurn || 0) : 0; roll += (clamp(turn + dh * 1.5, -1, 1) - roll) * Math.min(1, dt * 3.4);
    // speed + gate boost
    var v = flight ? (pflxShip.flying ? 6 : pflxShipSpeed) : 0; speedN += (clamp(v / 4, 0, 1.2) - speedN) * Math.min(1, dt * 4);
    boost = Math.max(0, boost - dt * .72); window._pflxRealBoost = boost; var fast = clamp(boost + (pflxKeys.shift && v > 4.2 ? .7 : 0), 0, 1);
    // ship pose: lift over stations, shrink from overview marker to true size
    // station glow fades up close, where the flat sprite would be cut by the hull
    var m = smooth(mix), lift = 0; stations.forEach(function (s) { var d = Math.hypot(pflxShip.x - s.x, pflxShip.y - s.y); lift = Math.max(lift, 1 - smooth((d - 10) / 60)); s.ring.rotation.y += dt * (s.off ? .008 : .035); s.g.scale.setScalar(lerp(clamp(.8 / bird.zoom, 1, 4.4), 1, m)); s.glow.material.opacity = (s.off ? .5 : .65 + Math.sin(T * 2 + s.x) * .25) * lerp(1, clamp((s.g.position.distanceTo(cam.position) - 420) / 900, 0, 1), m); });
    var sc = lerp(clamp(30 * S / 26 / clamp(bird.zoom, .3, 1.2) * .8, 3, 8), 1, m);
    shipRig.position.set(sx, lerp(60, Math.sin(T * 1.3) * (REDUCED ? 0 : .9) + lift * 12, m), sz); shipRig.scale.setScalar(sc);
    shipRig.rotation.set(-speedN * .02, -want - Math.PI / 2, -roll * .62); shipRig.visible = !(mode() === 'cockpit' && mix > .6);
    var pw = clamp(.22 + speedN * .55 + fast * .6, 0, 1.4); plasmaU.uP.value = pw;
    flames.forEach(function (f) { f.scale.set(1, 1, (f.userData.core ? 8 + pw * 26 : 14 + pw * 46)); });
    flares.forEach(function (f) { var s = 4.5 + pw * 6 + Math.sin(T * 47) * .3; f.scale.set(s, s, 1); }); engLight.intensity = .5 + pw * 1.3;
    // gates
    if (flight && prevShip) gates.forEach(function (g) {
      var a = (prevShip.x - g.p.x) * g.t.x + (prevShip.z - g.p.z) * g.t.z, b = (sx - g.p.x) * g.t.x + (sz - g.p.z) * g.t.z;
      if (a * b >= 0 || Math.abs(a - b) > 900) return;
      if (Math.abs((sx - g.p.x) * g.t.z - (sz - g.p.z) * g.t.x) > GATE_R - 6) return;
      flash.position.copy(g.p); flash.rotation.set(0, Math.atan2(g.t.x, g.t.z), 0); flash.userData.a = 1;
      flash.userData.c = g.st === 'locked' ? [6, .5, .3] : [warp.r * 5 + .6, warp.g * 5 + .6, warp.b * 5 + .6];
      if (g.st !== 'locked') { boost = 1; window._pflxRealBoost = 1; }
      gateSay(g); try { if (typeof SFX !== 'undefined' && SFX.play) SFX.play(g.st === 'locked' ? 'click' : 'zoomIn'); } catch (e) {}
    });
    prevShip = { x: sx, z: sz };
    below.userData.body.material.uniforms.uDim.value = lerp(.42, 1, m); // keep the overview readable
    var fa = flash.userData.a = Math.max(0, flash.userData.a - dt * 1.6); flash.visible = fa > 0; if (fa > 0) { var fc = flash.userData.c; flash.material.color.setRGB(fc[0] * fa, fc[1] * fa, fc[2] * fa); flash.scale.setScalar(1 + (1 - fa) * .28); }
    sun.position.set(sx + SUN.x * 1300, SUN.y * 1300, sz + SUN.z * 1300); sun.target.position.set(sx, 0, sz);
    big.userData.body.rotation.y = T * .0016; below.userData.body.rotation.y = T * .001; moon.userData.body.rotation.y = T * .003;
    [big, moon, below].forEach(function (p) { p.userData.body.material.uniforms.uT.value = T; });
    syncObjects(dt, T); stepSparks(dt); layout(dt); syncDom();
    mGrade.uniforms.uExp.value = lerp(.5, .84, m); mGrade.uniforms.uFast.value = fast * m * (REDUCED ? 0 : 1);
    if (flight) {
      var kmh = Math.round((speedN * 1180 + fast * 920) / 1) + (speedN > .05 ? Math.round(Math.sin(T * 9) * 3) : 0); kmh = Math.max(0, kmh);
      spdEl.textContent = kmh.toLocaleString('en-US'); var lit = Math.round(clamp(kmh / 2300, 0, 1) * 12);
      for (var i = 0; i < segs.length; i++) segs[i].classList.toggle('on', i < lit);
    }
    if (gateT > 0 && (gateT -= dt) <= 0) gateEl.classList.remove('on');
  }
  function draw(dt) {
    var t = TIERS[gfx.tier];
    R.setRenderTarget(rtScene); R.clear(); R.render(sky, skyCam); R.clearDepth(); R.render(scene, cam);
    var src = rtScene.texture, pv = relPV(cam.position);
    if (t.blur && !REDUCED && lastPV && lastPos.distanceTo(cam.position) < 700 && mix > .02) {
      var u = mBlur.uniforms; u.tC.value = src; u.tD.value = rtScene.depthTexture; u.uInv.value.copy(pv).invert();
      A2.makeTranslation(cam.position.x - lastPos.x, cam.position.y - lastPos.y, cam.position.z - lastPos.z); u.uPrev.value.multiplyMatrices(lastPV, A2);
      u.uNF.value.set(cam.near, cam.far); u.uMask.value = lerp(1, mode() === 'cockpit' ? 6 : cam.position.distanceTo(shipRig.position) + 32, smooth(mix)); u.uK.value = clamp(.0135 / Math.max(dt, .004), .3, 1.4); u.uN.value = t.blur;
      pass(mBlur, rtBlur); src = rtBlur.texture;
    }
    lastPV = pv; lastPos.copy(cam.position);
    mPre.uniforms.tC.value = src; mPre.uniforms.uP.value.set(1 / W, 1 / H); pass(mPre, mips[0]);
    for (var i = 1; i < mips.length; i++) { mDown.uniforms.tC.value = mips[i - 1].texture; mDown.uniforms.uP.value.set(1 / mips[i - 1].width, 1 / mips[i - 1].height); pass(mDown, mips[i]); }
    for (i = mips.length - 1; i > 0; i--) { mUp.uniforms.tC.value = mips[i].texture; mUp.uniforms.uP.value.set(1 / mips[i].width, 1 / mips[i].height); mUp.uniforms.uK.value = .92; pass(mUp, mips[i - 1]); }
    mGrade.uniforms.tC.value = src; mGrade.uniforms.tB.value = mips[0].texture; mGrade.uniforms.uA.value = innerWidth / innerHeight; pass(mGrade, rtLdr);
    if (rtLdr) { mFxaa.uniforms.tC.value = rtLdr.texture; mFxaa.uniforms.uP.value.set(1 / W, 1 / H); pass(mFxaa, null); }
  }
  addEventListener('resize', resize);
  setTier(gfx.tier);
  var last = 0, manual = false, frames = 0;
  function loop(now) {
    requestAnimationFrame(loop); if (manual) return;
    var raw = (now - last) / 1000; last = now;
    if (document.hidden || classic || window.pflxGLPaused || raw <= 0) { lastPV = null; return; }
    var dt = Math.min(raw, .066); update(dt); draw(dt); watch(raw); if (++frames === 30) saved(SS, BOOT, null);
  }
  requestAnimationFrame(loop);
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (!classic) { lost = true; hud.querySelector('#rxC').click(); } });
  window.pflxReal = { step: function (dt, show) { manual = true; update(dt); if (show !== false) draw(dt); }, resume: function () { manual = false; }, setTier: setTier, gfx: gfx, gates: function () { return gates; }, cam: cam, canvas: cv, info: R.info };
})();
