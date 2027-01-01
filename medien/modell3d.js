/* Drehbare 3D-Modelle ohne fremde Bibliothek: Stationen, Rechner mit Balken, Steckplatine.
   Daten: window.LERN_MODELLE (modelle.js). Aufruf: <div class="m3d" data-modell="name"></div> */
(function () {
  function hell(f, k) { var n = parseInt(f.slice(1), 16); return 'rgb(' + [n >> 16, n >> 8 & 255, n & 255].map(function (c) { return Math.round(Math.min(255, k > 1 ? c + (255 - c) * (k - 1) : c * k)); }) + ')'; }
  function el(t, k, h) { var e = document.createElement(t); if (k) e.className = k; if (h != null) e.innerHTML = h; return e; }
  function Buehne(cv, breit, hoch, neu, mitte) {
    var g = cv.getContext('2d'), B = this; B.dreh = -.35; B.neig = .32; B.g = g;
    B.p = function (x, y, z) {
      var c = Math.cos(B.dreh), s = Math.sin(B.dreh), X = x * c + z * s, Z = -x * s + z * c, cy = Math.cos(B.neig), sy = Math.sin(B.neig);
      y -= mitte; var Y = y * cy + Z * sy, T = Z * cy - y * sy, m = 420 / (420 + T), w = cv.clientWidth, h = cv.clientHeight, e = Math.min(h / (hoch * 1.35), w / (breit * 1.12));
      return [w / 2 + X * m * e, h * .5 - Y * m * e, T, m * e];
    };
    B.poly = function (ps, f, rand) { g.beginPath(); ps.forEach(function (q, i) { i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = f; g.fill(); if (rand) { g.strokeStyle = rand; g.lineWidth = 1; g.stroke(); } };
    /* Quader: Mitte x,z; Unterkante y; Groessen b,h,t */
    B.quader = function (x, y, z, b, h, t, f, rand) {
      var P = [], i; for (i = 0; i < 8; i++) P.push(B.p(x + (i & 1 ? b : -b) / 2, y + (i & 2 ? h : 0), z + (i & 4 ? t : -t) / 2));
      [[0, 1, 3, 2, 1], [5, 4, 6, 7, .5], [4, 0, 2, 6, .62], [1, 5, 7, 3, .78], [2, 3, 7, 6, 1.35], [0, 4, 5, 1, .4]].map(function (q) {
        var e = q.slice(0, 4).map(function (n) { return P[n]; }); return { e: e, k: q[4], a: e.reduce(function (s, p, n) { var r = e[(n + 1) % 4]; return s + p[0] * r[1] - r[0] * p[1]; }, 0) };
      }).filter(function (q) { return q.a < 0; }).forEach(function (q) { B.poly(q.e, hell(f, q.k), rand); });
      return P;
    };
    B.wort = function (t, x, y, z, f, gr, al) { var q = B.p(x, y, z); g.font = '700 ' + (gr || 14) + 'px system-ui,"Segoe UI",sans-serif'; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = 'rgba(8,16,36,.88)'; g.strokeText(t, q[0], q[1]); g.fillStyle = f || '#fff'; g.fillText(t, q[0], q[1]); return q; };
    B.licht = function (x, y, z, r, f, an) {
      var q = B.p(x, y, z), R = r * q[3], v;
      if (an) { v = g.createRadialGradient(q[0], q[1], R * .3, q[0], q[1], R * 4); v.addColorStop(0, f); v.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = .55; g.fillStyle = v; g.beginPath(); g.arc(q[0], q[1], R * 4, 0, 7); g.fill(); g.globalAlpha = 1; }
      v = g.createRadialGradient(q[0] - R * .35, q[1] - R * .4, R * .1, q[0], q[1], R); v.addColorStop(0, an ? '#fff' : hell(f, .75)); v.addColorStop(.5, an ? f : hell(f, .38)); v.addColorStop(1, hell(f, an ? .75 : .2)); g.fillStyle = v; g.beginPath(); g.arc(q[0], q[1], R, 0, 7); g.fill();
    };
    B.start = function () { var r = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); } g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); };
    var a = null, weg = 0, grenz = function () { B.dreh = Math.max(-1, Math.min(1, B.dreh)); B.neig = Math.max(.05, Math.min(.9, B.neig)); neu(); };
    cv.addEventListener('pointerdown', function (e) { a = [e.clientX, e.clientY]; weg = 0; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', function (e) { if (!a) return; var dx = e.clientX - a[0], dy = e.clientY - a[1]; weg += Math.abs(dx) + Math.abs(dy); B.dreh += dx * .008; if (e.pointerType === 'mouse') B.neig += dy * .006; a = [e.clientX, e.clientY]; grenz(); });
    cv.addEventListener('pointerup', function (e) { if (a && weg < 6 && B.tipp) { var k = cv.getBoundingClientRect(); B.tipp((e.clientX - k.left) * cv.clientWidth / k.width, (e.clientY - k.top) * cv.clientHeight / k.height); } a = null; });
    cv.addEventListener('pointercancel', function () { a = null; });
    cv.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-.1, 0], ArrowRight: [.1, 0], ArrowUp: [0, -.08], ArrowDown: [0, .08] }[e.key]; if (!d) return; e.preventDefault(); B.dreh += d[0]; B.neig += d[1]; grenz(); });
    if (window.ResizeObserver) new ResizeObserver(neu).observe(cv); else window.addEventListener('resize', neu);
  }
  var ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function gleiten(werte, ziel, mal) { var an = false; function s() { var d = 0, z = ziel(); z.forEach(function (v, i) { var a = v - werte[i]; d += Math.abs(a); werte[i] = ruhig ? v : werte[i] + a * .18; }); if (d < .2 || ruhig) { z.forEach(function (v, i) { werte[i] = v; }); an = false; mal(); return; } mal(); requestAnimationFrame(s); } return function () { if (!an) { an = true; requestAnimationFrame(s); } }; }
  function knopf(t, k, f) { var b = el('button', k, t); b.type = 'button'; b.addEventListener('click', f); return b; }
  function zahl(v, n) { return Number(v).toLocaleString('de-DE', { minimumFractionDigits: n || 0, maximumFractionDigits: n || 0 }); }

  function stationen(box, M, cv) {
    var n = M.punkte.length, wahl = 0, farben = ['#2f74d6', '#e06a1b', '#2b9a4b', '#c23b4e', '#8a4bc4', '#13909b'], S = 34, form = M.form || 'reihe';
    var grund = M.punkte.map(function (q, i) { return form === 'treppe' ? 16 + i * (n > 4 ? 13 : 16) : form === 'saeulen' ? 58 : form === 'ampel' ? 30 : 30; });
    var h = grund.map(function (v, i) { return v + (i ? 0 : 10); }), tr = [], B = new Buehne(cv, n * S + 14, form === 'treppe' ? 118 : form === 'saeulen' ? 104 : 84, male, form === 'treppe' ? 46 : form === 'saeulen' ? 40 : 28), los = gleiten(h, function () { return grund.map(function (v, i) { return v + (i === wahl ? 10 : 0); }); }, male);
    if (form === 'treppe') B.dreh = -.25;
    var tafel = el('div', 'stand'); tafel.setAttribute('aria-live', 'polite'); var leiste = el('div', 'faelle');
    M.punkte.forEach(function (q, i) { leiste.appendChild(knopf((form === 'treppe' ? (i + 1) + '. ' : '') + q.t, 'sek', function () { waehle(i); })); });
    function male() {
      B.start(); B.quader(0, -5, 0, n * S + 8, 5, 46, '#33507f'); tr = [];
      var o = M.punkte.map(function (q, i) { return i; }).sort(function (a, b) { return B.p((b - (n - 1) / 2) * S, 0, 0)[2] - B.p((a - (n - 1) / 2) * S, 0, 0)[2]; });
      o.forEach(function (i) { var q = M.punkte[i], x = (i - (n - 1) / 2) * S, P = B.quader(x, 0, 0, form === 'treppe' ? S : S - 7, h[i], form === 'treppe' ? 30 : 26, q.f || farben[i % 6], i === wahl ? 'rgba(255,255,255,.9)' : null); tr.push([i, P]); });
      if (form === 'saeulen') B.quader(0, 71, 0, n * S + 6, 7, 36, '#d9cfae');
      M.punkte.forEach(function (q, i) { var x = (i - (n - 1) / 2) * S, klein = cv.clientWidth < 520; B.wort(q.i || String(i + 1), x, form === 'saeulen' ? h[i] * .6 : h[i] + 9, form === 'saeulen' ? -14 : 0, '#fff', klein ? 20 : 30); if (!klein || i === wahl) B.wort(q.k || q.t, x, klein ? h[i] + 24 : 5, klein ? 0 : -24, i === wahl ? '#ffd35c' : '#fff', klein ? 14 : (n > 5 ? 12 : 14)); });
    }
    function waehle(i) { wahl = i; tafel.innerHTML = '<b>' + (M.punkte[i].i || '') + ' ' + M.punkte[i].t + ':</b> ' + M.punkte[i].x; Array.prototype.forEach.call(leiste.children, function (b, k) { b.className = k === i ? '' : 'sek'; b.setAttribute('aria-pressed', k === i); }); los(); }
    B.tipp = function (x, y) { for (var k = tr.length - 1; k >= 0; k--) { var P = tr[k][1], xs = P.map(function (q) { return q[0]; }), ys = P.map(function (q) { return q[1]; }); if (x > Math.min.apply(0, xs) && x < Math.max.apply(0, xs) && y > Math.min.apply(0, ys) && y < Math.max.apply(0, ys)) return waehle(tr[k][0]); } };
    box.appendChild(tafel); box.appendChild(leiste); waehle(0); male();
  }

  function rechner(box, M, cv) {
    var w = {}, eing = {}, n = M.balken.length, S = 42, max = M.max, B = new Buehne(cv, n * S + 26, 118, male, 38), akt = M.balken.map(function () { return 0; });
    var tafel = el('div', 'stand'); tafel.setAttribute('aria-live', 'polite'); var rg = el('div', 'regler'), kn = el('div', 'faelle');
    M.regler.forEach(function (r) { w[r.id] = r.w; var l = el('label', '', r.t + ': <span></span>'), i = el('input'); i.type = 'range'; i.min = r.min; i.max = r.max; i.step = r.step; i.value = r.w; l.appendChild(i); rg.appendChild(l); eing[r.id] = [i, l.querySelector('span'), r]; i.addEventListener('input', function () { w[r.id] = +i.value; neu(); }); });
    (M.faelle || []).forEach(function (f, k) { kn.appendChild(knopf(f.t, k === M.faelle.length - 1 && k ? 'sek' : '', function () { for (var q in f.w) { w[q] = f.w[q]; eing[q][0].value = f.w[q]; } neu(); })); });
    function wert(i) { return M.balken[i].w(w); }
    var los = gleiten(akt, function () { return M.balken.map(function (b, i) { return Math.max(-20, Math.min(100, wert(i) / max * 84)); }); }, male);
    function male() {
      B.start(); B.quader(0, -4, 0, n * S + 16, 4, 44, '#33507f');
      if (M.linie) { var ln = M.linie(w) / max * 84, a = B.p(-n * S / 2 - 6, ln, 13), b = B.p(n * S / 2 + 6, ln, 13); }
      M.balken.map(function (q, i) { return i; }).sort(function (a, b) { return B.p((b - (n - 1) / 2) * S, 0, 0)[2] - B.p((a - (n - 1) / 2) * S, 0, 0)[2]; }).forEach(function (i) { var x = (i - (n - 1) / 2) * S, v = akt[i]; B.quader(x, v < 0 ? v : 0, 0, 20, Math.max(.8, Math.abs(v)), 20, v < 0 ? '#c23b4e' : (M.balken[i].f || '#2f74d6')); });
      if (a) { B.g.beginPath(); B.g.setLineDash([8, 6]); B.g.moveTo(a[0], a[1]); B.g.lineTo(b[0], b[1]); B.g.strokeStyle = '#ffd35c'; B.g.lineWidth = 3; B.g.stroke(); B.g.setLineDash([]); }
      M.balken.forEach(function (q, i) { var x = (i - (n - 1) / 2) * S, klein = cv.clientWidth < 520; B.wort(zahl(wert(i), q.n) + (q.e || ''), x, Math.max(akt[i], 0) + 8, 0, '#ffd35c', klein ? 13 : 17); B.wort(klein && q.k ? q.k : q.t, x, -11 + (klein && n > 3 && i % 2 ? -8 : 0), -22, '#fff', klein ? 11 : 13); });
    }
    function neu() { for (var q in eing) eing[q][1].textContent = zahl(w[q], eing[q][2].n) + (eing[q][2].e || ''); tafel.innerHTML = M.satz(w, zahl); los(); }
    box.appendChild(tafel); box.appendChild(rg); if (kn.children.length) box.appendChild(kn); neu(); male();
  }

  function platine(box, M, cv) {
    var n = M.leds.length, B = new Buehne(cv, 150, 80, male, 12), an = M.leds.map(function () { return 0; }), T = 0, t0 = 0, laeuft = false, taste = -1, modus = 0, zeile = -1; B.neig = .62; B.dreh = -.22;
    var tafel = el('div', 'stand'), kn = el('div', 'faelle'), code = el('pre', 'code3d'); tafel.setAttribute('aria-live', 'off');
    var st = knopf('▶ Start', '', function () { laeuft = !laeuft; st.textContent = laeuft ? '⏸ Pause' : '▶ Start'; if (laeuft) { t0 = performance.now() - T * 1000; requestAnimationFrame(lauf); } }); kn.appendChild(st);
    if (M.taster) kn.appendChild(knopf('🔘 ' + M.taster, '', function () { taste = T; if (!laeuft) st.click(); }));
    (M.modi || []).forEach(function (m, i) { kn.appendChild(knopf(m, 'sek', function () { modus = i; T = 0; t0 = performance.now(); if (!laeuft) st.click(); else schritt(); })); });
    function schritt() { var r = M.lauf(T, taste, modus); if (r.an.join() !== an.join() || r.z !== zeile) { an = r.an; zeile = r.z; tafel.innerHTML = r.s; codeMalen(); male(); } }
    function lauf(j) { if (!laeuft) return; T = (j - t0) / 1000; schritt(); requestAnimationFrame(lauf); }
    function codeMalen() { code.innerHTML = M.code.map(function (c, i) { return '<span' + (i === zeile || (zeile && zeile.indexOf && zeile.indexOf(i) >= 0) ? ' class="an"' : '') + '>' + c.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'; }).join('\n'); }
    function draht(a, b, f) { var p = B.p.apply(0, a), q = B.p.apply(0, b), g = B.g; g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo((p[0] + q[0]) / 2, Math.min(p[1], q[1]) - 34, q[0], q[1]); g.strokeStyle = f; g.lineWidth = 3.5; g.lineCap = 'round'; g.stroke(); }
    function male() {
      B.start(); var i, k, q, b = Math.min(18, 76 / n);
      B.quader(-50, 0, 0, 34, 4, 56, '#1f7a43'); B.quader(-54, 4, 6, 12, 3, 12, '#2a2f3a'); B.quader(-37, 4, 0, 4, 4, 50, '#1b1e27'); B.quader(24, 0, 0, 96, 6, 56, '#e9edf3');
      B.g.fillStyle = '#9aa5b8'; for (i = 0; i < 22; i++) for (k = 0; k < 8; k++) { if (k === 4) continue; q = B.p(-18 + i * 4, 6.2, -22 + k * 6); B.g.fillRect(q[0] - 1.2, q[1] - 1.2, 2.4, 2.4); }
      M.leds.forEach(function (l, i) { var x = 24 + (i - (n - 1) / 2) * b; draht([-37, 8, -20 + i * 40 / Math.max(1, n - 1 || 1)], [x, 7, -17], l.f); });
      M.leds.map(function (l, i) { return i; }).forEach(function (i) { var l = M.leds[i], x = 24 + (i - (n - 1) / 2) * b; B.quader(x, 6, -8, 3, 3, 10, '#c9a36a'); B.quader(x, 6, 8, 1.5, 7, 1.5, '#b9bfca'); B.licht(x, 17, 8, Math.min(5.2, b * .4), l.f, an[i]); });
      M.leds.forEach(function (l, i) { var x = 24 + (i - (n - 1) / 2) * b; if (l.t) B.wort(l.t, x, 28, 8, an[i] ? '#fff' : '#b8c4da', n > 5 ? 11 : 13); });
      if (M.taster) { B.quader(62, 6, -14, 10, 4, 10, '#3a4252'); B.quader(62, 10, -14, 6, taste >= 0 && T - taste < .4 ? 1 : 3, 6, '#d6363e'); }
      B.wort('Raspberry Pi', -50, 12, -14, '#fff', 13);
    }
    box.appendChild(tafel); box.appendChild(kn); box.appendChild(code); schritt(); male();
  }

  document.querySelectorAll('.m3d[data-modell]').forEach(function (box) {
    var M = (window.LERN_MODELLE || {})[box.dataset.modell]; if (!M) { box.hidden = true; return; }
    box.appendChild(el('h2', '', '🧊 ' + M.titel)); box.appendChild(el('p', '', (M.text || 'Tippen Sie auf die Blöcke oder Knöpfe.') + ' <span class="klein">Drehen: mit Maus, Finger oder Pfeiltasten.</span>'));
    var cv = el('canvas'); cv.tabIndex = 0; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Drehbares 3D-Modell: ' + M.titel + '. Der Inhalt steht darunter als Text.'); box.appendChild(cv);
    if (!cv.getContext) return;
    (M.punkte ? stationen : M.leds ? platine : rechner)(box, M, cv);
  });
})();
