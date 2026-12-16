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
.abgcode{font:800 1.6rem ui-monospace,Consolas,monospace;letter-spacing:.08em;background:#fff;border:2px dashed #1971c2;border-radius:8px;padding:2px 12px;display:inline-block}`;
document.head.appendChild(css);

function einbauen(){
  const los = document.getElementById('abgLos'); if (!los || document.getElementById('abgWeg')) return;
  const box = document.createElement('div');
  box.innerHTML = `<fieldset id="abgWeg"><legend>Wie soll Ihre Abgabe bewertet werden? (bitte wählen)</legend>
    <label class="weg"><input type="radio" name="abgWeg" value="code"><b>🔑 Mit Abgabecode</b> – KI-Vorbewertung ohne Namen
      <span class="erkl">Nur wenn Sie die <b>Einwilligung unterschrieben</b> haben. Ihre Antworten bekommen einen zufälligen Code
      (z. B. K7M-4QA) statt Ihres Namens. Eine KI macht einen Bewertungsvorschlag, die Note setzt die Lehrkraft.
      Ihr Vorteil: ein ausführlicher Kommentar mit Verbesserungstipps zum Lernen.</span></label>
    <label class="weg"><input type="radio" name="abgWeg" value="ohne-ki"><b>✍ Ohne KI</b> – die Lehrkraft bewertet von Hand
      <span class="erkl">Ihre Antworten gehen an keine KI. Die Lehrkraft korrigiert nach demselben Schema, Sie bekommen genau die gleichen Punkte, nur mit kürzerem Kommentar. Fragen zur Bewertung jederzeit gern. Sie geben hier ganz normal ab und gehen danach
      <b>nach vorne zur Lehrkraft</b> und sagen, <b>wo Sie gesessen haben</b>.</span></label>
    <p class="klein" style="margin:6px 0 0">Beide Wege: <b>gleiche Frist, gleiches Bewertungsschema, genau die gleichen Punkte – nichts wird schlechter korrigiert.</b> Der einzige Unterschied: Mit KI bekommen Sie zusätzlich ausführliche Verbesserungstipps. Ohne KI erklärt Herr Sagorski Ihnen Ihre Bewertung gern, wenn Sie nachfragen.
      Abgeben müssen Sie in jedem Fall. Ohne Wahl gilt automatisch „Ohne KI“. Einwilligung zurückziehen? Einfach „Ohne KI“ wählen und der Lehrkraft Bescheid sagen.</p>
    </fieldset>`;
  while (box.firstChild) los.parentNode.insertBefore(box.firstChild, los);

  const radios = Array.from(document.querySelectorAll('input[name="abgWeg"]'));
  const markieren = () => radios.forEach(r => r.closest('label').classList.toggle('an', r.checked));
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
         <p class="klein" style="margin:6px 0 0">Die KI sieht nur diesen Code, nicht Ihren Namen. Notieren Sie ihn, falls Sie zur Bewertung nachfragen möchten.</p></div>`
      : `<div class="schritt abgWegInfo" style="border-color:#2b8a3e;background:#ebfbee"><b>✍ Ohne KI:</b> Ihre Abgabe wird von der Lehrkraft von Hand bewertet und geht an keine KI.
         <p style="font-size:1.2rem;margin:8px 0 0"><b>👉 Gehen Sie jetzt nach vorne zur Lehrkraft und sagen Sie, wo Sie gesessen haben.</b></p></div>`);
  }).observe(s2, { childList: true, subtree: true });
}

/* ---------- Abgabeart für die Abgabe-JSON ----------
   interaktiv = true: Klick auf „Abgabe abschicken“ – ohne Wahl kommt ein Hinweis, es wird nichts geschickt.
   interaktiv = false: automatische Abgabe am Stundenende – ohne Wahl immer „ohne-ki“. */
window.btiAbgabeWeg = function(interaktiv){
  const weg = gewaehlt();
  if (interaktiv && !weg){
    if (typeof meldA === 'function') meldA('Bitte oben wählen: <b>🔑 Mit Abgabecode</b> oder <b>✍ Ohne KI</b>.', 'schlecht');
    const f = document.getElementById('abgWeg'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return null;
  }
  let w;
  if (weg === 'code'){
    let code = g('abgabecode', ''); if (!code){ code = neuerCode(); s('abgabecode', code); }
    w = { abgabe_weg: 'code', ki_einwilligung: true, abgabecode: code };
  } else w = { abgabe_weg: 'ohne-ki', ki_einwilligung: false, abgabecode: '', weg_gewaehlt: weg === 'ohne-ki' };
  window.btiLetzterWeg = w;
  return w;
};


/* Datenschutz-Hinweis (gleicher Ordner wie diese Datei) */
(function(){ const me = document.currentScript && document.currentScript.src; if (!me || document.querySelector('script[src$="datenschutz-hinweis.js"]')) return;
  const sc = document.createElement('script'); sc.src = me.replace(/abgabe-wahl\.js(\?.*)?$/, 'datenschutz-hinweis.js'); document.head.appendChild(sc); })();

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', einbauen); else einbauen();
})();
