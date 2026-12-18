/* abgabe-wahl.js – Wahl der Abgabeart auf allen Lernseiten (seit 16.12.2026)
 *
 * Lernende wählen bei jeder Abgabe aktiv (nichts vorausgewählt):
 *   „Mit Abgabecode“  – nur mit unterschriebener Einwilligung. Die Abgabe bekommt einen zufälligen Code
 *                       (z. B. K7M-4QA). Die KI-Vorbewertung sieht nur Code und Antworten, nie den Namen.
 *   „Ohne KI“         – die Lehrkraft bewertet von Hand. Die Abgabe wird trotzdem erfasst (Pflicht).
 * Bewusst KEIN Drucken/PDF/Herunterladen der Antworten (sonst werden Lösungen per Handy geteilt).
 * Bei „Ohne KI“ meldet sich die/der Lernende bei der Lehrkraft und sagt, wo sie/er gesessen hat.
 *
 * Jede Abgabe-JSON (bti-abgabe/1) bekommt dadurch die Felder
 *   abgabe_weg: "code" | "ohne-ki",  ki_einwilligung: true | false,  abgabecode: "K7M-4QA" | ""
 * Fehlt die Wahl (z. B. automatische Abgabe am Stundenende), gilt immer „ohne-ki“.
 * Regel für den Abgabejob: Nur Abgaben mit ki_einwilligung === true dürfen (ohne Namen) zur KI.
 * „Mit Abgabecode“ zählt nur, wenn bei DIESER Abgabe das Kästchen „Ich stimme freiwillig zu“ angehakt ist
 * (wird nicht gespeichert, also bei jeder Abgabe neu). Sonst gilt „ohne-ki“.
 *
 * Seit 16.12.2026 außerdem: Abgabe in 3 farbigen Schritten (nur mit Forms-Briefkasten):
 *   ① grün „Abgabe abschicken“ → ② gelb „Formular öffnen“ (erscheint rechts daneben) → ③ blau: im Forms-Formular „Absenden“.
 *   Unten auf der Seite steht dieselbe Legende.
 *
 * Code-Verfahren wie Abgabecode.html / abgabecode.py: 5 Zufallszeichen + Prüfzeichen aus
 * 23456789ABCDEFGHJKMNPQRSTUVWXYZ, Prüfzeichen = Summe((Position 1..5) * Zeichenwert) mod 31.
 */
(function(){
'use strict';
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

function zufallszeichen(){
  const buf = new Uint32Array(1); let x;
  do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= Math.floor(2 ** 32 / 31) * 31);
  return ALPHABET[x % 31];
}
function pruefzeichen(fuenf){ let s = 0; for (let i = 0; i < 5; i++) s += (i + 1) * ALPHABET.indexOf(fuenf[i]); return ALPHABET[s % 31]; }
function neuerCode(){ let r = ''; for (let i = 0; i < 5; i++) r += zufallszeichen(); const c = r + pruefzeichen(r); return c.slice(0, 3) + '-' + c.slice(3); }

const g = (k, d) => (typeof lsGet === 'function' ? lsGet(k, d) : d);
const s = (k, v) => { if (typeof lsSet === 'function') lsSet(k, v); };
const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const gewaehlt = () => { const r = document.querySelector('input[name="abgWeg"]:checked'); return r ? r.value : ''; };

/* ---------- Oberfläche ---------- */
const css = document.createElement('style');
css.textContent = `
#abgWeg{border:2px solid #1971c2;border-radius:10px;padding:10px 14px;margin:10px 0;background:#f4f9ff}
#abgWeg legend{font-weight:700;padding:0 6px}
#abgWeg label.weg{display:block;padding:8px 10px;margin:6px 0;border-radius:8px;border:1px solid #c5cad3;background:#fff;cursor:pointer}
#abgWeg label.weg:hover{background:#eef5ff}#abgWeg label.weg input{margin-right:8px;transform:scale(1.25)}
#abgWeg label.weg.an{border:2px solid #1971c2;background:#e7f5ff}
#abgWeg .erkl{display:block;margin:2px 0 0 28px;font-size:.9rem;color:#5c6475}
.abgcode{font:800 1.6rem ui-monospace,Consolas,monospace;letter-spacing:.08em;background:#fff;border:2px dashed #1971c2;border-radius:8px;padding:2px 12px;display:inline-block}
#abgKiOk{display:block;margin:8px 0 2px;padding:8px 10px;border:2px solid #e8590c;border-radius:8px;background:#fff4e6;cursor:pointer}
#abgKiOk input{margin-right:8px;transform:scale(1.3)}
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
.abgLegende b.g{color:#2E7D32}.abgLegende b.y{color:#b35c00}.abgLegende b.b{color:#1c5fd6}`;
document.head.appendChild(css);

function einbauen(){
  const los = document.getElementById('abgLos'); if (!los || document.getElementById('abgWeg')) return;
  const box = document.createElement('div');
  box.innerHTML = `<fieldset id="abgWeg"><legend>Wie soll Ihre Abgabe bewertet werden? (bitte wählen)</legend>
    <label class="weg"><input type="radio" name="abgWeg" value="code"><b>🔑 Mit Abgabecode</b> – KI-Vorbewertung ohne Namen (<b>freiwillig</b>)
      <span class="erkl"><b>Ganz freiwillig</b> und nur, wenn Sie die <b>Einwilligung unterschrieben</b> haben. Ihre Antworten bekommen einen zufälligen Code
      (z. B. K7M-4QA) statt Ihres Namens. Eine KI macht einen Bewertungsvorschlag, die Note setzt die Lehrkraft.
      Ihr Vorteil: ein ausführlicher Kommentar mit Verbesserungstipps zum Lernen.</span></label>
    <label class="weg"><input type="radio" name="abgWeg" value="ohne-ki"><b>✍ Ohne KI</b> – die Lehrkraft bewertet von Hand
      <span class="erkl">Ihre Antworten gehen an keine KI. Die Lehrkraft korrigiert nach demselben Schema, Sie bekommen genau die gleichen Punkte, nur mit kürzerem Kommentar. Fragen zur Bewertung jederzeit gern. Sie geben hier ganz normal ab und gehen danach
      <b>nach vorne zur Lehrkraft</b> und sagen, <b>wo Sie gesessen haben</b>.</span></label>
    <p class="klein" style="margin:6px 0 0">Beide Wege: <b>gleiche Frist, gleiches Bewertungsschema, genau die gleichen Punkte – nichts wird schlechter korrigiert.</b> Der einzige Unterschied: Mit KI bekommen Sie zusätzlich ausführliche Verbesserungstipps. Ohne KI erklärt Herr Sagorski Ihnen Ihre Bewertung gern, wenn Sie nachfragen.
      Abgeben müssen Sie in jedem Fall. Die KI-Bewertung ist eine <b>rein freiwillige</b> Möglichkeit – Sie müssen sie nicht nutzen. Ohne Wahl gilt automatisch „Ohne KI“. Einwilligung zurückziehen? Einfach „Ohne KI“ wählen und der Lehrkraft Bescheid sagen.</p>
    <label id="abgKiOk" hidden><input type="checkbox" id="abgKiJa"><b>Ja, ich stimme freiwillig zu</b>, dass meine Antworten bei dieser Abgabe –
      nur mit Code, ohne meinen Namen – von einer KI vorbewertet werden. Ich weiß: Das ist freiwillig, ich muss das nicht,
      und ohne Zustimmung habe ich keinerlei Nachteil.</label>
    </fieldset>`;
  while (box.firstChild) los.parentNode.insertBefore(box.firstChild, los);

  const radios = Array.from(document.querySelectorAll('input[name="abgWeg"]'));
  const kiOk = document.getElementById('abgKiOk');
  const markieren = () => { radios.forEach(r => r.closest('label').classList.toggle('an', r.checked));
    if (kiOk) kiOk.hidden = gewaehlt() !== 'code'; };
  const alt = g('weg', ''); radios.forEach(r => { r.checked = r.value === alt; });
  radios.forEach(r => r.addEventListener('change', () => { s('weg', gewaehlt()); markieren(); }));
  markieren();
  /* seiteLeeren() leert Radiokästchen – Markierung nachziehen */
  document.addEventListener('click', () => setTimeout(markieren, 900), true);


  /* Nach erfolgreichem Absenden: Code bzw. „Ohne KI“-Hinweis zeigen */
  const s2 = document.getElementById('abgSchritt2');
  const vorher = { html: '' };
  los.addEventListener('click', () => { vorher.html = s2 ? s2.innerHTML : ''; }, true);
  if (s2) new MutationObserver(() => {
    if (!s2.innerHTML || s2.innerHTML === vorher.html || s2.querySelector('.abgWegInfo') || !window.btiLetzterWeg) return;
    const w = window.btiLetzterWeg; vorher.html = s2.innerHTML;
    s2.insertAdjacentHTML('afterbegin', w.abgabe_weg === 'code'
      ? `<div class="schritt abgWegInfo" style="border-color:#1971c2;background:#e7f5ff"><b>🔑 Ihr Abgabecode:</b> <span class="abgcode">${esc(w.abgabecode)}</span>
         <p class="klein" style="margin:6px 0 0">Die KI sieht nur diesen Code, nicht Ihren Namen. <b>Merken oder notieren Sie ihn:</b> Am Ende der Stunde bekommen Sie Ihr Ergebnisblatt – darauf steht nur dieser Code. Mit dem Code können Sie auch zur Bewertung nachfragen oder widersprechen.</p></div>`
      : `<div class="schritt abgWegInfo" style="border-color:#2b8a3e;background:#ebfbee"><b>✍ Ohne KI:</b> Ihre Abgabe wird von der Lehrkraft von Hand bewertet und geht an keine KI.
         <p style="font-size:1.2rem;margin:8px 0 0"><b>👉 Gehen Sie jetzt nach vorne zur Lehrkraft und sagen Sie, wo Sie gesessen haben.</b></p></div>`);
  }).observe(s2, { childList: true, subtree: true });
}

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
    setTimeout(() => { if (typeof seiteLeeren === 'function') seiteLeeren();
      const m = document.getElementById('abgMeld');
      if (m) m.innerHTML = '<div class="meld info">Die Eingaben auf dieser Seite wurden gelöscht – der nächste kann hier frisch anfangen. Jetzt im Formular <b>③ „Absenden“</b> klicken!</div>';
      const g2 = document.getElementById('abgGelb'); if (g2){ const p = document.createElement('span'); p.className = 'gelb aus'; p.id = 'abgGelb'; p.textContent = '② Formular öffnen'; g2.replaceWith(p); }
    }, 800);
  });
}

/* ---------- Abgabeart für die Abgabe-JSON ----------
   interaktiv = true: Klick auf „Abgabe abschicken“ – ohne Wahl kommt ein Hinweis, es wird nichts geschickt.
   interaktiv = false: automatische Abgabe am Stundenende – ohne Wahl immer „ohne-ki“. */
window.btiAbgabeWeg = function(interaktiv){
  /* Seit 18.12.2026: keine KI-Bewertung mehr – jede Abgabe ist „ohne-ki“, keine Wahl mehr nötig. */
  window.btiLetzterWeg = { abgabe_weg: 'ohne-ki', ki_einwilligung: false, abgabecode: '' };
  return window.btiLetzterWeg;
  const weg = gewaehlt();
  if (interaktiv && !weg){
    if (typeof meldA === 'function') meldA('Bitte oben wählen: <b>🔑 Mit Abgabecode</b> oder <b>✍ Ohne KI</b>.', 'schlecht');
    const f = document.getElementById('abgWeg'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return null;
  }
  const ja = document.getElementById('abgKiJa');
  if (weg === 'code' && !(ja && ja.checked)){
    if (interaktiv){
      if (typeof meldA === 'function') meldA('Sie haben „Mit Abgabecode“ gewählt: Bitte das Kästchen <b>„Ja, ich stimme freiwillig zu“</b> anhaken – oder <b>✍ Ohne KI</b> wählen. Beides ist in Ordnung.', 'schlecht');
      const k = document.getElementById('abgKiOk'); if (k) k.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return null;
    }
  }
  let w;
  if (weg === 'code' && ja && ja.checked){
    let code = g('abgabecode', ''); if (!code){ code = neuerCode(); s('abgabecode', code); }
    w = { abgabe_weg: 'code', ki_einwilligung: true, abgabecode: code };
  } else w = { abgabe_weg: 'ohne-ki', ki_einwilligung: false, abgabecode: '', weg_gewaehlt: weg === 'ohne-ki' };
  window.btiLetzterWeg = w;
  return w;
};


/* Datenschutz-Hinweis (gleicher Ordner wie diese Datei) */
(function(){ const me = document.currentScript && document.currentScript.src; if (!me || document.querySelector('script[src$="datenschutz-hinweis.js"]')) return;
  const sc = document.createElement('script'); sc.src = me.replace(/abgabe-wahl\.js(\?.*)?$/, 'datenschutz-hinweis.js'); document.head.appendChild(sc); })();

const start = () => { dreiSchritte(); };   /* einbauen() (Wahl Abgabecode/Ohne KI) seit 18.12.2026 aus */
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
