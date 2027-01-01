/* Drehbares Marktmodell ohne fremde Bibliothek.
   Nachfrage: P = 100 - Q + f   Angebot: P = 20 + 0,6 Q + k */
(function () {
  document.querySelectorAll('.m3d').forEach(function (box) {
    var cv = box.querySelector('canvas'), g = cv.getContext && cv.getContext('2d');
    if (!g) return;
    var ku = box.querySelector('[data-r=kupfer]'), fo = box.querySelector('[data-r=foerder]'), stand = box.querySelector('.stand');
    var dreh = -0.5, neig = 0.34, k = 0, f = 0, laeuft = false;
    function ziel() { return [ku.value * 0.64, fo.value * 16 / 500]; }
    function proj(p) {
      var x = p[0] - 42, y = p[1] - 50, z = p[2], c = Math.cos(dreh), s = Math.sin(dreh);
      var X = x * c + z * s, Z = -x * s + z * c, cy = Math.cos(neig), sy = Math.sin(neig);
      var Y = y * cy + Z * sy, T = Z * cy - y * sy, m = 260 / (260 + T);
      var b = cv.clientWidth, h = cv.clientHeight, e = Math.min(h / 142, b / 128);
      return [b / 2 + X * m * e, h / 2 - Y * m * e, T];
    }
    function flaeche(ps, farbe) {
      g.beginPath(); ps.map(proj).forEach(function (q, i) { i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); });
      g.closePath(); g.fillStyle = farbe; g.fill();
    }
    function band(a, b, dick, tief, hell, mittel, dunkel) {
      var l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * dick, ny = (b[0] - a[0]) / l * dick;
      function p(q, s, z) { return [q[0] + nx * s, q[1] + ny * s, z]; }
      var fl = [
        [[p(a, -1, tief), p(b, -1, tief), p(b, 1, tief), p(a, 1, tief)], dunkel],
        [[p(a, 1, -tief), p(b, 1, -tief), p(b, 1, tief), p(a, 1, tief)], mittel],
        [[p(a, -1, -tief), p(b, -1, -tief), p(b, -1, tief), p(a, -1, tief)], dunkel],
        [[p(a, -1, -tief), p(a, 1, -tief), p(a, 1, tief), p(a, -1, tief)], dunkel],
        [[p(b, -1, -tief), p(b, 1, -tief), p(b, 1, tief), p(b, -1, tief)], mittel],
        [[p(a, -1, -tief), p(b, -1, -tief), p(b, 1, -tief), p(a, 1, -tief)], hell]];
      fl.forEach(function (x) { x[2] = x[0].reduce(function (s, q) { return s + proj(q)[2]; }, 0); });
      fl.sort(function (x, y) { return y[2] - x[2]; }).forEach(function (x) { flaeche(x[0], x[1]); });
    }
    function linie(a, b, farbe, w, strich) {
      a = proj(a); b = proj(b); g.beginPath(); g.setLineDash(strich || []); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]);
      g.strokeStyle = farbe; g.lineWidth = w; g.stroke(); g.setLineDash([]);
    }
    function wort(t, p, farbe, al) {
      p = proj(p); g.font = '700 15px system-ui,"Segoe UI",sans-serif'; g.textAlign = al || 'center';
      g.lineWidth = 4; g.strokeStyle = 'rgba(8,16,36,.85)'; g.strokeText(t, p[0], p[1]); g.fillStyle = farbe; g.fillText(t, p[0], p[1]);
    }
    function gerade(steig, c) { return function (x) { return [x, steig * x + c]; }; }
    function male() {
      var r = Math.min(window.devicePixelRatio || 1, 2), b = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== Math.round(b * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(b * r); cv.height = Math.round(h * r); }
      g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, b, h);
      for (var i = 0; i <= 80; i += 20) { linie([i, 0, -22], [i, 0, 22], 'rgba(160,190,240,.28)', 1); }
      [-22, 0, 22].forEach(function (z) { linie([0, 0, z], [80, 0, z], 'rgba(160,190,240,.28)', 1); });
      var V = -7.5, q = (80 + f - k) / 1.6, p = 100 - q + f, A = gerade(.6, 20 + k), N = gerade(-1, 100 + f), A0 = gerade(.6, 20), N0 = gerade(-1, 100);
      linie([0, 0, V], [84, 0, V], '#eef3ff', 4); linie([0, 0, V], [0, 102, V], '#eef3ff', 4);
      if (Math.abs(k) > .3) linie(A0(8).concat(V), A0(74).concat(V), 'rgba(255,190,140,.75)', 2.5, [7, 6]);
      if (f > .3) linie(N0(8).concat(V), N0(74).concat(V), 'rgba(150,195,255,.8)', 2.5, [7, 6]);
      band(N(Math.max(8, f)), N(76), 1.5, 7, '#5aa2ff', '#2f74d6', '#173f80'); band(A(8), A(74), 1.5, 7, '#ff9a4d', '#dd6413', '#7e3406');
      linie([0, p, V], [q, p, V], '#ffd35c', 2.5); linie([q, 0, V], [q, p, V], '#ffd35c', 2.5);
      var m = proj([q, p, V]), v = g.createRadialGradient(m[0] - 4, m[1] - 5, 1, m[0], m[1], 12);
      v.addColorStop(0, '#fffbe6'); v.addColorStop(.45, '#ffc83a'); v.addColorStop(1, '#a86a00');
      g.beginPath(); g.arc(m[0], m[1], 11, 0, 7); g.fillStyle = v; g.fill();
      wort('Angebot', [A(74)[0], A(74)[1] + 5, V], '#ffb27a'); wort('Nachfrage', [N(24)[0] + 4, N(24)[1] + 2, V], '#8fc0ff', 'left');
      wort('Preis', [0, 105, V], '#fff'); wort('Menge', [80, -9, V], '#fff');
      wort(String(Math.round(p)), [-4, p - 2, V], '#ffd35c', 'right'); wort(String(Math.round(q)), [q, -9, V], '#ffd35c');
    }
    function text() {
      var z = ziel(), q = Math.round((80 + z[1] - z[0]) / 1.6), p = Math.round(100 - (80 + z[1] - z[0]) / 1.6 + z[1]);
      function vgl(a) { return a > 50 ? 'höher als vorher' : a < 50 ? 'niedriger als vorher' : 'wie vorher'; }
      box.querySelector('[data-a=kupfer]').textContent = (ku.value > 0 ? '+' : '') + ku.value + ' %';
      box.querySelector('[data-a=foerder]').textContent = fo.value + ' €';
      stand.innerHTML = 'Neues Gleichgewicht: <b>Preis ' + p + '</b> (' + vgl(p) + ') · <b>Menge ' + q + '</b> (' + vgl(q) + ')';
    }
    var ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function schritt() {
      var z = ziel(), a = z[0] - k, b = z[1] - f;
      if (ruhig || Math.abs(a) + Math.abs(b) < .05) { k = z[0]; f = z[1]; laeuft = false; male(); return; }
      k += a * .16; f += b * .16; male(); requestAnimationFrame(schritt);
    }
    function los() { text(); if (!laeuft) { laeuft = true; requestAnimationFrame(schritt); } }
    ku.addEventListener('input', los); fo.addEventListener('input', los);
    box.querySelectorAll('[data-fall]').forEach(function (kn) {
      kn.addEventListener('click', function () { var w = kn.dataset.fall.split(','); ku.value = w[0]; fo.value = w[1]; dreh = -.5; neig = .34; los(); });
    });
    var x0 = null, y0;
    cv.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', function (e) {
      if (x0 === null) return;
      dreh = Math.max(-1.1, Math.min(1.1, dreh + (e.clientX - x0) * .008));
      if (e.pointerType === 'mouse') neig = Math.max(-.05, Math.min(.8, neig + (e.clientY - y0) * .006));
      x0 = e.clientX; y0 = e.clientY; male();
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { x0 = null; }); });
    cv.addEventListener('keydown', function (e) {
      var d = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, -.08], ArrowDown: [0, .08] }[e.key]; if (!d) return;
      e.preventDefault(); dreh = Math.max(-1.1, Math.min(1.1, dreh + d[0])); neig = Math.max(-.05, Math.min(.8, neig + d[1])); male();
    });
    if (window.ResizeObserver) new ResizeObserver(male).observe(cv); else window.addEventListener('resize', male);
    text(); male();
  });
})();
