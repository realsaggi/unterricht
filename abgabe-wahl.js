/* abgabe-wahl.js – Wahl der Abgabeart auf allen Lernseiten (seit 16.12.2026)
 *
 * Lernende wählen bei jeder Abgabe aktiv (nichts vorausgewählt):
 *   „Mit Abgabecode“  – nur mit unterschriebener Einwilligung. Die Abgabe bekommt einen zufälligen Code
 *                       (z. B. K7M-4QA). Die KI-Vorbewertung sieht nur Code und Antworten, nie den Namen.
 *   „Ohne KI“         – die Lehrkraft bewertet von Hand. Die Abgabe wird trotzdem erfasst (Pflicht).
 * Zusätzlich gibt es immer: Drucken / als PDF speichern und „Antworten herunterladen“ (HTML-Datei),
 * um auf Papier, per E-Mail oder auf dem Stick abzugeben.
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
const MAIL = 'sag@btineuss.de';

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
#abgAnders{margin:8px 0 4px}#abgAnders button{background:#e9ecef;color:#222;font-weight:600}
.abgcode{font:800 1.6rem ui-monospace,Consolas,monospace;letter-spacing:.08em;background:#fff;border:2px dashed #1971c2;border-radius:8px;padding:2px 12px;display:inline-block}`;
document.head.appendChild(css);

function einbauen(){
  const los = document.getElementById('abgLos'); if (!los || document.getElementById('abgWeg')) return;
  const box = document.createElement('div');
  box.innerHTML = `<fieldset id="abgWeg"><legend>Wie soll Ihre Abgabe bewertet werden? (bitte wählen)</legend>
    <label class="weg"><input type="radio" name="abgWeg" value="code"><b>🔑 Mit Abgabecode</b> – KI-Vorbewertung ohne Namen
      <span class="erkl">Nur wenn Sie die <b>Einwilligung unterschrieben</b> haben. Ihre Antworten bekommen einen zufälligen Code
      (z. B. K7M-4QA) statt Ihres Namens. Eine KI macht einen Bewertungsvorschlag, die Note setzt die Lehrkraft.</span></label>
    <label class="weg"><input type="radio" name="abgWeg" value="ohne-ki"><b>✍ Ohne KI</b> – die Lehrkraft bewertet von Hand
      <span class="erkl">Ihre Antworten gehen an keine KI. Sie geben hier ganz normal ab. Wenn Sie möchten, können Sie
      zusätzlich ausdrucken oder die Datei herunterladen und auf Papier, per E-Mail oder auf dem Stick abgeben.</span></label>
    <p class="klein" style="margin:6px 0 0">Beide Wege: <b>gleiche Frist, gleiche Bewertungskriterien, kein Nachteil.</b>
      Abgeben müssen Sie in jedem Fall. Ohne Wahl gilt automatisch „Ohne KI“. Einwilligung zurückziehen? Einfach „Ohne KI“ wählen und der Lehrkraft Bescheid sagen.</p>
    </fieldset>
    <div id="abgAnders" class="knoepfe">
      <button type="button" id="abgDruck" title="Aufgaben mit Ihren Antworten drucken oder im Druckfenster „Als PDF speichern“ wählen">🖨 Drucken / als PDF</button>
      <button type="button" id="abgHtml" title="Aufgaben mit Ihren Antworten als Datei speichern – z. B. für E-Mail oder Stick">⬇ Antworten herunterladen</button>
    </div>`;
  while (box.firstChild) los.parentNode.insertBefore(box.firstChild, los);

  const radios = Array.from(document.querySelectorAll('input[name="abgWeg"]'));
  const markieren = () => radios.forEach(r => r.closest('label').classList.toggle('an', r.checked));
  const alt = g('weg', ''); radios.forEach(r => { r.checked = r.value === alt; });
  radios.forEach(r => r.addEventListener('change', () => { s('weg', gewaehlt()); markieren(); }));
  markieren();
  /* seiteLeeren() leert Radiokästchen – Markierung nachziehen */
  document.addEventListener('click', () => setTimeout(markieren, 900), true);

  document.getElementById('abgDruck').onclick = () => {
    const w = window.open('', '_blank');
    if (!w) { alert('Das Druckfenster wurde blockiert. Bitte „⬇ Antworten herunterladen“ nutzen und die Datei öffnen.'); return; }
    w.document.open(); w.document.write(druckHtml(true)); w.document.close();
  };
  document.getElementById('abgHtml').onclick = () => {
    const p = personRoh(); const u = (typeof umlaute === 'function') ? umlaute : (x => x);
    const name = [heute().slice(2), p.klasse || 'Klasse', u(p.nachname) || 'Nachname', u(p.vorname) || 'Vorname',
      (typeof SEITE !== 'undefined' && SEITE.kurz) || 'Abgabe'].join('_') + '_Antworten.html';
    if (typeof herunterladen === 'function') herunterladen(name, druckHtml(false), 'text/html');
    if (typeof meldA === 'function') meldA('⬇ Gespeichert im Ordner <b>Downloads</b>: <code>' + esc(name) + '</code>. Sie können die Datei per E-Mail an <b>'
      + MAIL + '</b> schicken oder auf den Stick der Lehrkraft kopieren. <b>Bitte trotzdem unten „Abgabe abschicken“ drücken</b>, damit Ihre Abgabe erfasst ist.', 'info');
  };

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
         <p class="klein" style="margin:6px 0 0">Sie möchten zusätzlich auf Papier oder per E-Mail abgeben? Oben „🖨 Drucken / als PDF“ oder „⬇ Antworten herunterladen“ nutzen.</p></div>`);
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

/* ---------- Druck- und Download-Fassung ---------- */
function heute(){ const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function personRoh(){
  const v = id => { const e = document.getElementById(id); return e ? e.value.trim() : ''; };
  let kl = v('abgKl'); if (kl === 'andere') kl = g('kl2', '');
  let nn = v('abgNn'), vn = v('abgVn'); const nm = v('abgName');
  if (nm && nm !== 'frei' && nm.includes('|')) [nn, vn] = nm.split('|');
  return { klasse: kl.toUpperCase(), nachname: nn, vorname: vn };
}
function druckHtml(sofortDrucken){
  const main = document.querySelector('main'); const kopie = main.cloneNode(true);
  /* Feldinhalte übernehmen (cloneNode kopiert getippte Werte nicht) */
  const orig = Array.from(main.querySelectorAll('textarea, input, select')), neu = Array.from(kopie.querySelectorAll('textarea, input, select'));
  neu.forEach((el, i) => {
    const o = orig[i]; if (!o) return;
    if (el.tagName === 'TEXTAREA'){ const d = document.createElement('div'); d.className = 'antw'; d.textContent = o.value || ' '; el.replaceWith(d); }
    else if (el.tagName === 'SELECT'){ const t = o.selectedIndex >= 0 && o.value ? o.options[o.selectedIndex].text : ''; const sp = document.createElement('span'); sp.className = 'antw kurz'; sp.textContent = t || ' '; el.replaceWith(sp); }
    else if (el.type === 'checkbox' || el.type === 'radio'){ if (o.checked) el.setAttribute('checked', ''); else el.removeAttribute('checked'); el.setAttribute('disabled', ''); }
    else if (el.type === 'file'){ const sp = document.createElement('span'); sp.className = 'antw kurz'; sp.textContent = o.files && o.files[0] ? 'Datei: ' + o.files[0].name : '(keine Datei)'; el.replaceWith(sp); }
    else { el.setAttribute('value', o.value); el.setAttribute('readonly', ''); }
  });
  kopie.querySelectorAll('#abgabe, nav, script, button, .vorab, [id^="vm-"]').forEach(e => e.remove());
  const stil = Array.from(document.querySelectorAll('head style')).map(x => x.textContent).join('\n');
  const p = personRoh(); const S = (typeof SEITE !== 'undefined' && SEITE) || {};
  const kopf = `<section class="karte" style="border-left-color:#333"><h2>${esc(S.titel || document.title)}</h2>
    <table style="width:100%"><tr><th style="width:9em">Nachname</th><td>${esc(p.nachname) || '&nbsp;'}</td><th style="width:6em">Vorname</th><td>${esc(p.vorname) || '&nbsp;'}</td></tr>
    <tr><th>Klasse</th><td>${esc(p.klasse) || '&nbsp;'}</td><th>Datum</th><td>${new Date().toLocaleDateString('de-DE')}</td></tr></table>
    <p class="klein">${esc(S.fach || '')} · Abgabe <b>ohne KI</b> – von der Lehrkraft von Hand bewertet. Abgabe auf Papier, per E-Mail an ${MAIL} oder auf dem Stick.</p></section>`;
  return `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>${esc(S.titel || document.title)} – Antworten</title>
<style>${stil}
header,#btiUhr{display:none}body{background:#fff}.karte{box-shadow:none;border:1px solid #ccc;break-inside:avoid}
.antw{white-space:pre-wrap;border:1px solid #888;border-radius:6px;padding:6px 8px;min-height:3em;background:#fff;font:15px/1.45 system-ui,Arial,sans-serif}
.antw.kurz{display:inline-block;min-height:0;min-width:6em;padding:1px 6px}
@media print{body{font-size:13px}main{max-width:none;padding:0}.karte{margin:6px 0}}</style></head>
<body><main>${kopf}${kopie.innerHTML}</main>${sofortDrucken ? '<script>window.onload=()=>setTimeout(()=>print(),300)<\/script>' : ''}</body></html>`;
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', einbauen); else einbauen();
})();
