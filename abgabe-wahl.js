/* abgabe-wahl.js – Abgabe in 3 farbigen Schritten auf allen Lernseiten (nur mit Forms-Formular)
 *   ① grün „Abgabe abschicken“ → ② gelb „Formular öffnen“ → ③ blau: im Formular „Absenden“.
 * An den Klassen-Pis (seit 25.12.2026) steht darüber ein Knopf „Jetzt abgeben“: direkt an den Klassenraum, ohne Formular.
 *   Die 3 Schritte bleiben dort als zweiter Weg „Über das Internet abgeben“. Gegenstück auf dem Pi: saggi-dienst, Anschluss 8795.
 * Bewertet wird ohne KI: feste Antworten rechnet ein Skript aus, offene Sätze bewertet die Lehrkraft. */
(function(){
'use strict';
/* ---------- Direkter Weg an den Klassen-Pis ---------- */
const PI = 'http://127.0.0.1:8795';
const pause = ms => new Promise(ok => setTimeout(ok, ms));
async function piFragen(weg, daten, sek){
  const ab = new AbortController(), uhr = setTimeout(() => ab.abort(), sek * 1000);
  try {
    const r = await fetch(PI + weg, { signal: ab.signal, cache: 'no-store', ...(daten ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(daten) } : {}) });
    return await r.json();
  } finally { clearTimeout(uhr); }
}
/* Nur Raspberry Pis fragen: Auf eigenen Geräten würde der Browser sonst eine Erlaubnis für „lokales Netzwerk“ verlangen. */
async function istPi(){
  const u = navigator.userAgent, n = navigator.userAgentData;
  if (!/X11/.test(u) || /CrOS|Android/.test(u)) return false;
  if (/aarch64|armv/.test(u + navigator.platform)) return true;
  try { return (await n.getHighEntropyValues(['architecture'])).architecture === 'arm'; } catch(x){ return false; }
}
const direkt = window.btiDirekt = {
  da: false,
  /* -> {stand: 'angekommen' | 'wartet' | 'abgelehnt: …', id} oder {fehler} */
  async senden(d, sek){ try { return await piFragen('/abgabe', d, sek || 40); } catch(x){ return { fehler: 'Dieser PC antwortet nicht' }; } },
  /* Startsignal und Pflicht-Abgabe: true, wenn der Pi es sicher hat (auch wenn er es erst später weitergibt) */
  async still(d, sek){ if (!direkt.da) return false; const r = await direkt.senden(d, sek); return r.stand === 'angekommen' || r.stand === 'wartet'; },
  async abgeben(d){
    const b = document.getElementById('abgDirekt'); if (b) b.disabled = true;
    const zeigen = (t, art) => { const m = document.getElementById('abgMeld'); m.innerHTML = `<div class="meld ${art}" role="status">${t}</div>`; m.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    const fertig = () => { const zeit = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); if (window.btiSeiteLeeren) btiSeiteLeeren();
      zeigen(`<b style="font-size:1.3rem">✅ Ihre Abgabe ist angekommen</b> (${zeit} Uhr).<br>Sie sind fertig. Die Seite ist wieder leer, die nächste Person kann hier anfangen.`, 'gut'); };
    zeigen('Ihre Abgabe wird übertragen …', 'info');
    let r = await direkt.senden(d);
    if (b) b.disabled = false;
    if (r.stand === 'angekommen') return fertig();
    if (r.stand !== 'wartet') return zeigen('<b>Das direkte Abgeben hat nicht geklappt.</b> Ihre Eingaben sind noch da. Bitte jetzt <b>„Über das Internet abgeben“</b> anklicken.<br><span class="klein"></span>', 'schlecht'),
      void (document.querySelector('#abgMeld .klein').textContent = String(r.fehler || r.stand || '').replace(/^abgelehnt: /, ''));
    zeigen('<b>💾 Ihre Abgabe ist auf diesem PC gespeichert.</b> Der Klassenraum antwortet gerade nicht. Sie geht von selbst raus, sobald er wieder da ist.<br>Sie müssen nichts mehr tun. Bitte sagen Sie Herrn Sagorski kurz Bescheid.', 'info');
    const stelle = document.querySelector('#abgMeld .meld');
    for (let n = 0; n < 200 && stelle.isConnected; n++){
      await pause(3000); let s = {}; try { s = await piFragen('/stand/' + r.id, null, 5); } catch(x){}
      if (!stelle.isConnected) return;
      if (s.stand === 'angekommen') return fertig();
      if (/^abgelehnt/.test(s.stand || '')) return zeigen('<b>Ihre Abgabe konnte nicht angenommen werden.</b> Bitte <b>„Über das Internet abgeben“</b> anklicken.', 'schlecht');
    }
  }
};
function direktKnopf(){
  const los = document.getElementById('abgLos'), stelle = document.querySelector('.abgSchritte') || los;
  if (!los || document.getElementById('abgDirekt') || typeof absenden !== 'function') return;
  const k = document.createElement('div'); k.className = 'abgPi';
  k.innerHTML = '<button type="button" id="abgDirekt">📨 Jetzt abgeben</button><p>Geht direkt an Herrn Sagorski. Kein Formular, keine Anmeldung.</p><p class="oder">Klappt das nicht?</p>';
  stelle.parentNode.insertBefore(k, stelle);
  k.querySelector('button').onclick = () => absenden('direkt');
  document.body.classList.add('abgAmPi');
  const text = '🌐 Über das Internet abgeben', setzen = () => { if (los.textContent !== text) los.textContent = text; };
  setzen(); new MutationObserver(setzen).observe(los, { childList: true, characterData: true, subtree: true });
  const hin = document.querySelector('#abgabe p.klein'); if (hin) hin.innerHTML = 'Erst alles bearbeiten, dann Klasse wählen, Namen eintippen und <b>Jetzt abgeben</b> drücken.';
  los.addEventListener('click', () => document.body.classList.add('abgNetz'));
}
direkt.bereit = (async () => {
  if (!(await istPi())) return false;
  for (let n = 0; n < 40; n++){      /* der Dienst startet vielleicht gerade erst */
    try { if ((await piFragen('/da', null, 4)).saggi === 1){ direkt.da = true; break; } } catch(x){}
    await pause(n < 5 ? 1500 : 15000);
  }
  if (direkt.da){ if (document.readyState === 'loading') await new Promise(ok => document.addEventListener('DOMContentLoaded', ok)); setTimeout(direktKnopf, 50); }
  return direkt.da;
})();

/* ---------- Oberfläche ---------- */
const css = document.createElement('style');
css.textContent = `
.abg3 #abgLos{background:#2E7D32!important;color:#fff!important;margin-top:0}
.abg3 #abgLos::before{content:"① "}
.abgSchritte{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:10px 0 4px}
.abgSchritte .pfeil{font-size:2rem;line-height:1;color:#444}
.abgSchritte .pfeil small{display:block;font-size:.75rem;color:#444;max-width:9em;line-height:1.2}
.abgSchritte .gelb{display:inline-block;text-decoration:none;background:#FFD43B;color:#111;border:3px solid #E67700;border-radius:8px;font-size:1.15rem;font-weight:800;padding:10px 22px}
.abgSchritte .gelb.aus{background:#f1f3f5;color:#868e96;border:3px dashed #ced4da;font-weight:600;cursor:default}
.abgSchritte .blau{display:inline-block;background:#1c5fd6;color:#fff;border-radius:8px;font-size:1.05rem;font-weight:700;padding:10px 18px}
.abgSchritte .blau.aus{background:#e7f0ff;color:#1c5fd6;border:2px dashed #1c5fd6}
@keyframes abgBlink{50%{box-shadow:0 0 0 6px rgba(230,119,0,.35)}}.abgSchritte .gelb:not(.aus){animation:abgBlink 1.2s ease-in-out 6}
.abgLegende{margin:18px 0 6px;padding:8px 12px;border-radius:8px;background:#f8f9fa;border:1px solid #dee2e6;font-size:.95rem}
.abgPi #abgDirekt{font:800 1.35rem/1.2 system-ui,"Segoe UI",sans-serif;background:#2E7D32;color:#fff;border:0;border-radius:10px;padding:16px 30px;cursor:pointer}
.abgPi #abgDirekt:disabled{background:#5c6475;cursor:progress}.abgPi #abgDirekt:focus-visible{outline:3px solid #E67700;outline-offset:2px}
.abgPi p{margin:6px 0 0}.abgPi .oder{margin:22px 0 0;padding-top:12px;border-top:1px solid #dee2e6;font-weight:700}
.abgAmPi #abgLos{background:#fff!important;color:#1c5fd6!important;border:2px solid #1c5fd6!important;font-size:1rem!important}.abgAmPi #abgLos::before{content:""!important}
.abgAmPi:not(.abgNetz) .abgSchritte>:not(#abgLos),.abgAmPi .abgLegende{display:none}
.abgLegende b.g{color:#2E7D32}.abgLegende b.y{color:#b35c00}.abgLegende b.b{color:#1c5fd6}`;
document.head.appendChild(css);

/* ---------- Abgabe in 3 Schritten: ① grün → ② gelb → ③ blau (Forms) ---------- */
function dreiSchritte(){
  const los = document.getElementById('abgLos'), s2 = document.getElementById('abgSchritt2');
  if (!los || !s2 || !window.FORMS_ZIEL || document.querySelector('.abgSchritte')) return;
  document.body.classList.add('abg3');
  const zeile = document.createElement('div'); zeile.className = 'abgSchritte';
  los.parentNode.insertBefore(zeile, los); zeile.appendChild(los);
  zeile.insertAdjacentHTML('beforeend', `<span class="pfeil">➡<small>danach gleich den gelben Knopf drücken</small></span>
    <span class="gelb aus" id="abgGelb">② Formular öffnen</span>
    <span class="pfeil">➡<small>im Formular unten</small></span>
    <span class="blau aus">③ dann im Formular: „Absenden“</span>`);
  const legende = document.createElement('div'); legende.className = 'abgLegende';
  legende.innerHTML = '📨 <b>Abgeben in 3 Schritten:</b> <b class="g">① grün</b> „Abgabe abschicken“ → <b class="y">② gelb</b> „Formular öffnen“ → <b class="b">③ blau</b> im Forms-Formular „Absenden“. Erst nach ③ ist Ihre Abgabe angekommen.';
  const main = document.querySelector('main') || document.body; main.appendChild(legende);

  /* Hinweis nach Schritt ①: „grünen Knopf“ → „gelben Knopf ②“ */
  const meld = document.getElementById('abgMeld');
  if (meld) new MutationObserver(() => {
    if (meld.innerHTML.includes('grünen Knopf drücken'))
      meld.innerHTML = meld.innerHTML.replace('grünen Knopf drücken', 'rechts den <b>gelben Knopf ②</b> drücken').replace('Schritt 2', 'Schritt ②');
  }).observe(meld, { childList: true, subtree: true });

  /* Formular-Link aus Schritt 2 als gelben Knopf rechts neben den grünen setzen */
  new MutationObserver(() => {
    const a = s2.querySelector('a.gross[href*="forms"]'); if (!a) return;
    const kasten = a.closest('.schritt');
    const neu = document.createElement('a'); neu.className = 'gelb'; neu.id = 'abgGelb';
    neu.href = a.href; neu.target = '_blank'; neu.rel = 'noopener'; neu.textContent = '② 📝 Formular öffnen';
    const alt = document.getElementById('abgGelb'); if (alt) alt.replaceWith(neu);
    if (kasten) kasten.outerHTML = `<div class="schritt" style="border:3px solid #E67700;background:#fff9db"><b>Jetzt noch 2 Klicks:</b>
      <ol style="margin:6px 0 0"><li><b>② Oben den gelben Knopf „Formular öffnen“</b> drücken. Es öffnet sich das Microsoft-Formular, <b>schon ausgefüllt</b> – nichts ändern, keine Anmeldung nötig.</li>
      <li><b>③ Im Formular unten auf den blauen Knopf „Absenden“</b> klicken. Erst wenn „Ihre Antwort wurde gesendet“ erscheint, ist Ihre Abgabe angekommen.</li></ol>
      <p class="klein">Etwas geändert? Einfach noch einmal abgeben – die neueste Abgabe zählt.</p></div>`;
    else a.remove();
    neu.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }).observe(s2, { childList: true, subtree: true });

  /* Klick auf ②: Seite leeren wie beim bisherigen Formular-Knopf */
  zeile.addEventListener('click', e => {
    const a = e.target.closest('a.gelb'); if (!a) return;
    setTimeout(() => { if (window.btiSeiteLeeren) btiSeiteLeeren();
      const m = document.getElementById('abgMeld');
      if (m) m.innerHTML = '<div class="meld info">Die Eingaben auf dieser Seite wurden gelöscht – der nächste kann hier frisch anfangen. Jetzt im Formular <b>③ „Absenden“</b> klicken!</div>';
      const g2 = document.getElementById('abgGelb'); if (g2){ const p = document.createElement('span'); p.className = 'gelb aus'; p.id = 'abgGelb'; p.textContent = '② Formular öffnen'; g2.replaceWith(p); }
    }, 800);
  });
}

/* Felder der Abgabe-Datei bleiben aus Gründen der Verträglichkeit erhalten; jede Abgabe ist „ohne-ki“ (seit 18.12.2026 keine KI-Bewertung) */
window.btiAbgabeWeg = function(){ return window.btiLetzterWeg = { abgabe_weg: 'ohne-ki', ki_einwilligung: false, abgabecode: '' }; };

/* Datenschutz-Hinweis (gleicher Ordner wie diese Datei) */
(function(){ const me = document.currentScript && document.currentScript.src; if (!me || document.querySelector('script[src$="datenschutz-hinweis.js"]')) return;
  const sc = document.createElement('script'); sc.src = me.replace(/abgabe-wahl\.js(\?.*)?$/, 'datenschutz-hinweis.js'); document.head.appendChild(sc); })();

const start = dreiSchritte;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
