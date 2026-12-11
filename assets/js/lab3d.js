/* Lab 3D — sel kerja robot las interaktif (three.js, dimuat saat terlihat).
   Empat mode: Smart Monitoring, Smart Automation, Reverse Engineering, Advanced Tools.
   Semua angka di layar adalah contoh simulasi, bukan data pabrik mana pun. */
(function () {
  'use strict';
  var host = document.getElementById('lab3d'); if (!host) return;
  var API = function () { return window.SiteAPI; };
  var tx = function (o) { return API() ? API().tx(o) : o.id; };
  var L = function (id, en) { return { id: id, en: en }; };
  var MODES = [
    { k: 'monitor', n: L('Smart Monitoring', 'Smart Monitoring'), d: L('Sensor di robot, konveyor, dan meja mengirim data ke dashboard: OEE, stop time, energi per unit.', 'Sensors on the robot, conveyor and table feed a dashboard: OEE, stop time, energy per unit.') },
    { k: 'auto', n: L('Smart Automation', 'Smart Automation'), d: L('Langkah manual dipangkas: part datang sendiri, robot mulai otomatis, laporan tersusun tanpa ketik ulang.', 'Manual steps removed: parts arrive on their own, the robot starts automatically, reports build without retyping.') },
    { k: 'reverse', n: L('Reverse Engineering', 'Reverse Engineering'), d: L('Part lama diukur ulang menjadi titik-titik (point cloud), lalu model 3D dan gambar kerja berdimensi.', 'An old part is re-measured into a point cloud, then a 3D model and a dimensioned drawing.') },
    { k: 'tools', n: L('Advanced Tools', 'Advanced Tools'), d: L('Dari model 3D langsung terhitung deposit las, menit busur, dan luas cat untuk estimasi biaya.', 'Weld deposit, arc minutes and paint area computed straight from the 3D model for costing.') }
  ];
  var mode = 'monitor', T, scene, cam, ren, clock, parts = {}, labels = [], visible = false, started = false, yaw = 0.75, pitch = 0.36, dist = 6.6, drag = null, autoSpin = true;

  function ui() {
    host.innerHTML = '<div class="l3-stage"><canvas class="l3-c" aria-label="Sel kerja robot las 3D"></canvas><div class="l3-labels"></div><div class="l3-hint">' + tx(L('Geser untuk memutar', 'Drag to rotate')) + '</div><div class="l3-load">' + tx(L('Memuat 3D…', 'Loading 3D…')) + '</div></div>' +
      '<div class="l3-side"><div class="l3-tabs" role="tablist">' + MODES.map(function (m) { return '<button type="button" role="tab" data-l3="' + m.k + '" aria-selected="' + (m.k === mode) + '">' + tx(m.n) + '</button>'; }).join('') + '</div><p class="l3-desc" id="l3desc"></p><div class="l3-read" id="l3read"></div><p class="l3-note">' + tx(L('Simulasi ilustrasi · angka contoh', 'Illustrative simulation · sample numbers')) + '</p></div>';
    setDesc();
  }
  function setDesc() { var m = MODES.filter(function (x) { return x.k === mode; })[0]; var d = document.getElementById('l3desc'); if (d) d.textContent = tx(m.d); }

  function mat(c, o) { return new T.MeshStandardMaterial(Object.assign({ color: c, metalness: 0.35, roughness: 0.55 }, o || {})); }
  function box(w, h, d, m) { return new T.Mesh(new T.BoxGeometry(w, h, d), m); }
  function cyl(r1, r2, h, m, s) { return new T.Mesh(new T.CylinderGeometry(r1, r2, h, s || 28), m); }
  function build() {
    scene = new T.Scene();
    cam = new T.PerspectiveCamera(38, 1, 0.1, 100);
    scene.add(new T.HemisphereLight(0xffffff, 0x334455, 0.9));
    var sun = new T.DirectionalLight(0xffffff, 0.9); sun.position.set(5, 9, 6); scene.add(sun);
    var rim = new T.PointLight(0xff7a3d, 0.8, 20); rim.position.set(-4, 3, -3); scene.add(rim);
    var steel = mat(0x9aa3ad, { metalness: 0.6, roughness: 0.4 }), dark = mat(0x2b3138), orange = mat(0xff6a2b, { metalness: 0.2, roughness: 0.45 }), grey = mat(0x5d6670);
    /* lantai grid */
    var grid = new T.GridHelper(16, 32, 0x8892a0, 0x8892a0); grid.material.opacity = 0.25; grid.material.transparent = true; scene.add(grid);
    /* meja kerja */
    var table = new T.Group(); var top = box(2.6, 0.12, 1.6, grey); top.position.y = 0.9; table.add(top);
    [[-1.15, -0.65], [1.15, -0.65], [-1.15, 0.65], [1.15, 0.65]].forEach(function (p) { var l = box(0.1, 0.9, 0.1, dark); l.position.set(p[0], 0.45, p[1]); table.add(l); });
    table.position.set(0.6, 0, 0); scene.add(table);
    /* benda kerja: bracket L berlubang */
    var wp = new T.Group(); var base = box(1.2, 0.08, 0.8, steel); var wall = box(1.2, 0.7, 0.08, steel); wall.position.set(0, 0.39, -0.36); wp.add(base, wall);
    [-0.35, 0.35].forEach(function (x) { var h = cyl(0.07, 0.07, 0.1, dark, 20); h.position.set(x, 0.01, 0.15); wp.add(h); var h2 = cyl(0.07, 0.07, 0.1, dark, 20); h2.rotation.x = Math.PI / 2; h2.position.set(x, 0.45, -0.36); wp.add(h2); });
    wp.position.set(0.6, 1.0, 0); scene.add(wp); parts.wp = wp;
    /* jalur las (kampuh sudut) */
    var seamA = new T.Vector3(0.6 - 0.6, 1.06, -0.31), seamB = new T.Vector3(0.6 + 0.6, 1.06, -0.31);
    parts.seam = [seamA, seamB];
    var bead = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 1, 12), mat(0xffb36b, { emissive: 0x552200, metalness: 0.5 }));
    bead.rotation.z = Math.PI / 2; scene.add(bead); parts.bead = bead;
    /* titik awan (reverse engineering) */
    var pts = [], rng = 7, r = function () { rng = (rng * 16807) % 2147483647; return rng / 2147483647; };
    for (var i = 0; i < 2600; i++) { var f = r(); if (f < 0.55) pts.push(-0.6 + r() * 1.2, 0.04 * (r() > 0.5 ? 1 : -1), -0.4 + r() * 0.8); else pts.push(-0.6 + r() * 1.2, r() * 0.74, -0.36 + (r() > 0.5 ? 0.04 : -0.04)); }
    var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
    var cloud = new T.Points(pg, new T.PointsMaterial({ color: 0x4fd1ff, size: 0.025 })); cloud.position.copy(wp.position); scene.add(cloud); parts.cloud = cloud;
    /* garis dimensi */
    var dimMat = new T.LineBasicMaterial({ color: 0xffd166 }), dims = new T.Group();
    var line = function (a, b) { var g = new T.BufferGeometry().setFromPoints([a, b]); dims.add(new T.Line(g, dimMat)); };
    line(new T.Vector3(-0.6, -0.15, 0.55), new T.Vector3(0.6, -0.15, 0.55)); line(new T.Vector3(0.75, 0, -0.4), new T.Vector3(0.75, 0.75, -0.4)); line(new T.Vector3(-0.75, -0.15, -0.4), new T.Vector3(-0.75, -0.15, 0.4));
    dims.position.copy(wp.position); scene.add(dims); parts.dims = dims;
    /* robot las 6 sumbu (disederhanakan) */
    var robot = new T.Group(); robot.position.set(-1.6, 0, 0); scene.add(robot);
    var pedestal = cyl(0.42, 0.5, 0.35, dark); pedestal.position.y = 0.175; robot.add(pedestal);
    var turret = new T.Group(); turret.position.y = 0.35; robot.add(turret);
    var tb = cyl(0.32, 0.36, 0.35, orange); tb.position.y = 0.17; turret.add(tb);
    var shoulder = new T.Group(); shoulder.position.y = 0.42; turret.add(shoulder);
    var upper = box(0.22, 1.25, 0.26, orange); upper.position.y = 0.62; shoulder.add(upper);
    var elbow = new T.Group(); elbow.position.y = 1.25; shoulder.add(elbow);
    var jointE = cyl(0.16, 0.16, 0.3, dark); jointE.rotation.x = Math.PI / 2; elbow.add(jointE);
    var fore = box(1.15, 0.18, 0.2, orange); fore.position.x = 0.55; elbow.add(fore);
    var wrist = new T.Group(); wrist.position.x = 1.15; elbow.add(wrist);
    var torch = cyl(0.04, 0.07, 0.45, dark); torch.position.set(0.05, -0.2, 0); torch.rotation.z = 0.35; wrist.add(torch);
    var tip = new T.Object3D(); tip.position.set(0.12, -0.42, 0); wrist.add(tip);
    parts.robot = { turret: turret, shoulder: shoulder, elbow: elbow, wrist: wrist, tip: tip };
    /* percikan */
    var sp = new T.BufferGeometry(), spN = 60, spPos = new Float32Array(spN * 3); sp.setAttribute('position', new T.BufferAttribute(spPos, 3));
    var sparks = new T.Points(sp, new T.PointsMaterial({ color: 0xffd28a, size: 0.05 })); scene.add(sparks); parts.sparks = { obj: sparks, pos: spPos, vel: new Float32Array(spN * 3), life: new Float32Array(spN) };
    var glow = new T.PointLight(0xffa040, 0, 3); scene.add(glow); parts.glow = glow;
    /* konveyor + part bergerak */
    var conv = new T.Group(); conv.position.set(0.6, 0, 2.1); scene.add(conv);
    var belt = box(5, 0.08, 0.7, mat(0x222831, { roughness: 0.9 })); belt.position.y = 0.62; conv.add(belt);
    [-2.3, 2.3].forEach(function (x) { var leg = box(0.1, 0.6, 0.6, dark); leg.position.set(x, 0.3, 0); conv.add(leg); });
    var boxes = []; for (var k = 0; k < 5; k++) { var b = box(0.35, 0.22, 0.35, steel); b.position.set(-2.2 + k, 0.77, 0); conv.add(b); boxes.push(b); }
    parts.conv = { group: conv, boxes: boxes };
    /* node sensor */
    var sm = new T.MeshBasicMaterial({ color: 0x34e0a1 });
    parts.sensors = [[-1.6, 0.6, 0.45], [0.6, 1.0, 0.75], [0.6, 0.75, 2.5], [-1.9, 0.2, -0.5]].map(function (p) { var s = new T.Mesh(new T.SphereGeometry(0.06, 16, 16), sm.clone()); s.position.set(p[0], p[1], p[2]); scene.add(s); return s; });
    /* label HTML */
    var lab = host.querySelector('.l3-labels');
    labels = [
      { m: 'monitor', p: new T.Vector3(-1.6, 2.4, 0.4), f: function (t) { return 'OEE ' + (76 + Math.round(Math.sin(t / 3) * 3)) + '%'; } },
      { m: 'monitor', p: new T.Vector3(0.6, 1.9, 0.8), f: function (t) { return tx(L('Stop time ', 'Stop time ')) + (12 + Math.round(Math.sin(t / 4) * 2)) + tx(L(' mnt/shift', ' min/shift')); } },
      { m: 'monitor', p: new T.Vector3(0.6, 1.3, 2.6), f: function (t) { return (7.6 + Math.sin(t / 5) * 0.2).toFixed(1) + ' kWh/unit'; } },
      { m: 'monitor', p: new T.Vector3(-2.2, 0.9, -0.6), f: function () { return tx(L('Alarm: 0 aktif', 'Alarms: 0 active')); } },
      { m: 'auto', p: new T.Vector3(0.6, 1.5, 2.1), f: function () { return tx(L('Siklus 58 dtk → 42 dtk', 'Cycle 58 s → 42 s')); } },
      { m: 'auto', p: new T.Vector3(-1.6, 2.5, 0.2), f: function () { return tx(L('Mulai otomatis saat part tiba', 'Auto-start when the part arrives')); } },
      { m: 'auto', p: new T.Vector3(2.6, 1.3, 2.1), f: function (t) { return tx(L('Unit hari ini: ', 'Units today: ')) + (120 + Math.floor(t / 2)); } },
      { m: 'reverse', p: new T.Vector3(0.6, 0.72, 0.8), f: function () { return '120 mm'; } },
      { m: 'reverse', p: new T.Vector3(1.6, 1.4, -0.4), f: function () { return '75 mm'; } },
      { m: 'reverse', p: new T.Vector3(-0.3, 0.7, 0), f: function () { return 'Ø 14 mm · 4×'; } },
      { m: 'tools', p: new T.Vector3(0.6, 1.55, -0.3), f: function () { return tx(L('Deposit las 0,42 kg · 6,8 mnt busur', 'Weld deposit 0.42 kg · 6.8 arc min')); } },
      { m: 'tools', p: new T.Vector3(1.9, 1.0, 0.3), f: function () { return tx(L('Luas cat 0,186 m²', 'Paint area 0.186 m²')); } },
      { m: 'tools', p: new T.Vector3(-0.4, 1.3, 0.6), f: function () { return tx(L('Machining 4 lubang · 3,2 mnt', 'Machining 4 holes · 3.2 min')); } }
    ];
    labels.forEach(function (l) { l.el = document.createElement('span'); l.el.className = 'l3-tag'; lab.appendChild(l.el); });
  }
  function resize() { var c = ren.domElement, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * ren.getPixelRatio()) || c.height !== Math.round(h * ren.getPixelRatio())) { ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); } }
  function readout(t) {
    var el = document.getElementById('l3read'); if (!el) return;
    var rows = mode === 'monitor' ? [['OEE', (76 + Math.round(Math.sin(t / 3) * 3)) + '%'], [tx(L('Energi', 'Energy')), (7.6 + Math.sin(t / 5) * 0.2).toFixed(1) + ' kWh/unit'], [tx(L('Status', 'Status')), tx(L('Mengelas', 'Welding'))]]
      : mode === 'auto' ? [[tx(L('Waktu siklus', 'Cycle time')), '42 ' + tx(L('dtk', 's'))], [tx(L('Langkah manual', 'Manual steps')), '5 → 2'], [tx(L('Laporan', 'Report')), tx(L('otomatis', 'automatic'))]]
      : mode === 'reverse' ? [[tx(L('Titik terukur', 'Measured points')), '2.600'], [tx(L('Keluaran', 'Output')), tx(L('Model 3D + gambar 2D', '3D model + 2D drawing'))], [tx(L('Toleransi', 'Tolerance')), '±0,5 mm']]
      : [[tx(L('Deposit las', 'Weld deposit')), '0,42 kg'], [tx(L('Luas cat', 'Paint area')), '0,186 m²'], [tx(L('Estimasi biaya', 'Cost estimate')), tx(L('otomatis ke Excel', 'straight to Excel'))]];
    el.innerHTML = rows.map(function (r) { return '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('');
  }
  var lastRead = 0, beadLen = 0;
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    resize();
    var t = clock.getElapsedTime(), rb = parts.robot;
    if (autoSpin && !drag) yaw += 0.0018;
    cam.position.set(Math.sin(yaw) * Math.cos(pitch) * dist + 0.2, Math.sin(pitch) * dist + 0.6, Math.cos(yaw) * Math.cos(pitch) * dist);
    cam.lookAt(0.1, 0.85, 0.5);
    /* robot menyapu kampuh */
    var welding = mode !== 'reverse', s = (Math.sin(t * 0.7) + 1) / 2;
    rb.turret.rotation.y = -0.18 + s * 0.36;
    rb.shoulder.rotation.z = -0.32 + Math.sin(t * 0.7) * 0.05;
    rb.elbow.rotation.z = -0.5 + Math.cos(t * 0.7) * 0.06;
    var tipW = new T.Vector3(); rb.tip.getWorldPosition(tipW);
    /* manik las tumbuh mengikuti robot */
    beadLen = welding ? Math.min(1.2, beadLen + 0.004) : beadLen;
    if (beadLen >= 1.2 && welding) beadLen = 0.02;
    parts.bead.scale.y = Math.max(0.01, beadLen); parts.bead.position.set(parts.seam[0].x + beadLen / 2, parts.seam[0].y, parts.seam[0].z);
    parts.bead.visible = mode !== 'reverse';
    /* percikan */
    var S = parts.sparks, active = welding && mode !== 'tools';
    for (var i = 0; i < S.life.length; i++) {
      if (S.life[i] <= 0 && active && Math.random() < 0.3) { S.pos[i * 3] = tipW.x; S.pos[i * 3 + 1] = tipW.y; S.pos[i * 3 + 2] = tipW.z; S.vel[i * 3] = (Math.random() - 0.5) * 0.06; S.vel[i * 3 + 1] = Math.random() * 0.05; S.vel[i * 3 + 2] = (Math.random() - 0.5) * 0.06; S.life[i] = 1; }
      if (S.life[i] > 0) { S.vel[i * 3 + 1] -= 0.003; S.pos[i * 3] += S.vel[i * 3]; S.pos[i * 3 + 1] += S.vel[i * 3 + 1]; S.pos[i * 3 + 2] += S.vel[i * 3 + 2]; S.life[i] -= 0.04; if (S.life[i] <= 0) S.pos[i * 3 + 1] = -10; }
    }
    S.obj.geometry.attributes.position.needsUpdate = true; S.obj.visible = active;
    parts.glow.position.copy(tipW); parts.glow.intensity = active ? 0.8 + Math.random() * 0.6 : 0;
    /* konveyor */
    parts.conv.boxes.forEach(function (b) { if (mode === 'auto' || mode === 'monitor') { b.position.x += mode === 'auto' ? 0.012 : 0.004; if (b.position.x > 2.3) b.position.x = -2.3; } });
    /* sensor berdenyut */
    parts.sensors.forEach(function (sn, k) { sn.visible = mode === 'monitor' || mode === 'auto'; var p = 1 + Math.sin(t * 4 + k) * 0.25; sn.scale.set(p, p, p); });
    /* reverse: point cloud ↔ solid */
    var rev = mode === 'reverse', ph = (Math.sin(t * 0.8) + 1) / 2;
    parts.cloud.visible = rev; parts.dims.visible = rev || mode === 'tools';
    parts.wp.children.forEach(function (c) { if (c.material && c.material.transparent !== true) { c.material = c.material.clone(); c.material.transparent = true; } if (c.material) c.material.opacity = rev ? ph : 1; });
    ren.render(scene, cam);
    /* label */
    var rect = ren.domElement.getBoundingClientRect();
    labels.forEach(function (l) { var show = l.m === mode; l.el.style.display = show ? '' : 'none'; if (!show) return; var v = l.p.clone().project(cam); l.el.style.transform = 'translate(-50%,-100%) translate(' + ((v.x + 1) / 2 * rect.width) + 'px,' + ((1 - v.y) / 2 * rect.height) + 'px)'; if (t - lastRead > 0.5) l.el.textContent = l.f(t); });
    if (t - lastRead > 0.5) { readout(t); lastRead = t; }
  }
  function start() {
    if (started) return; started = true;
    var s = document.createElement('script'); s.src = 'assets/vendor/three-0.149.0.min.js';
    s.onload = function () {
      T = window.THREE; clock = new T.Clock();
      var c = host.querySelector('.l3-c');
      try { ren = new T.WebGLRenderer({ canvas: c, antialias: true, alpha: true }); } catch (e) { host.querySelector('.l3-load').textContent = tx(L('Perangkat ini tidak mendukung WebGL.', 'This device does not support WebGL.')); return; }
      ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); ren.setClearColor(0x000000, 0);
      build(); host.querySelector('.l3-load').remove(); readout(0); tick();
      c.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, yaw: yaw, pitch: pitch }; autoSpin = false; c.setPointerCapture(e.pointerId); });
      c.addEventListener('pointermove', function (e) { if (!drag) return; yaw = drag.yaw - (e.clientX - drag.x) * 0.008; pitch = Math.max(0.12, Math.min(1.1, drag.pitch + (e.clientY - drag.y) * 0.006)); });
      c.addEventListener('pointerup', function () { drag = null; });
      c.addEventListener('wheel', function (e) { e.preventDefault(); dist = Math.max(4.5, Math.min(12, dist + e.deltaY * 0.004)); }, { passive: false });
    };
    document.head.appendChild(s);
  }
  ui();
  host.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-l3]'); if (!b) return; mode = b.getAttribute('data-l3'); host.querySelectorAll('[data-l3]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); setDesc(); if (started && ren) readout(clock.getElapsedTime()); });
  window.Lab3D = { mode: function (m) { var b = host.querySelector('[data-l3="' + m + '"]'); if (b) b.click(); } };
  document.addEventListener('site:lang', function () { var m = mode; var had = started; if (!had) { ui(); return; } host.querySelectorAll('[data-l3]').forEach(function (b) { var x = MODES.filter(function (q) { return q.k === b.getAttribute('data-l3'); })[0]; b.textContent = tx(x.n); }); setDesc(); mode = m; });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { visible = e.isIntersecting; if (visible) start(); }); }, { rootMargin: '200px' }).observe(host);
  else { visible = true; start(); }
})();
