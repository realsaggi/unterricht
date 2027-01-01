/* bti-seite.js – gemeinsame Extras für alle Seiten von realsaggi.github.io/unterricht
 *
 *  1. Navigation:  ◀ Zurück · 🏠 Alle Klassen › Klasse › Seite · Vor ▶  (oben und unten auf jeder Seite)
 *  2. Neujahrshinweis auf Startseite und Klassenseiten, blendet sich nach NEUJAHR.bis selbst aus.
 *  3. Hinweis „Sie verlassen diese Seite“ vor jedem externen Link.
 *  4. Startseite: Kacheln „Lernspiele“ und „Lern-/Erklärvideos“ (falls die Startseite neu erzeugt wurde und sie fehlen).
 *
 *  Keine Cookies, kein Speichern, keine externen Dateien, keine Tracker. Alles läuft nur im Browser.
 */
(function () {
'use strict';
if (window.__btiSeite) return; window.__btiSeite = true;

const NEUJAHR = { jahr: 2027, von: '2027-01-01', bis: '2027-01-15', start: '2027-01-07', startText: 'Donnerstag, 7.1.2027' };

/* ---------- Grundlagen: wo bin ich? ---------- */
const meinSrc = (document.currentScript && document.currentScript.src) ||
  [...document.scripts].map(s => s.src).find(s => /bti-seite\.js/.test(s)) || '';
const BASIS = meinSrc.replace(/bti-seite\.js(\?.*)?$/, '');            // z. B. https://realsaggi.github.io/unterricht/
const rel = decodeURIComponent(location.href.split('#')[0].split('?')[0]).replace(decodeURIComponent(BASIS), '');
const teile = rel.split('/');                                           // ['BSEH5B','datei.html'] oder ['']
const datei = teile[teile.length - 1];
const ordner = teile.length > 1 ? teile[0] : '';
const KLASSE = /^[A-Z0-9]{4,9}$/.test(ordner) ? ordner : '';

let art = 'sonst';
if (!ordner && (datei === '' || datei === 'index.html')) art = 'start';
else if (KLASSE && (datei === '' || datei === 'index.html')) art = 'klasse';
else if (/_Lernseite_/i.test(datei)) art = 'aufgabe';
else if (/_Erklaerung\.html$/i.test(datei)) art = 'erklaerung';
else if (ordner === 'lernspiele' || ordner === 'videos') art = 'extra';

const heute = (() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })();
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, attr, html) => { const e = document.createElement(tag); if (attr) for (const k in attr) e.setAttribute(k, attr[k]); if (html != null) e.innerHTML = html; return e; };

/* ---------- Stil ---------- */
const css = `
.btinav{position:relative;z-index:6;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;justify-content:space-between;
  max-width:980px;margin:0 auto;padding:8px 14px;font:600 14px/1.3 system-ui,"Segoe UI",Roboto,Arial,sans-serif;color:#1d2330}
.btinav.oben{max-width:none;background:#eef1f5;border-bottom:1px solid #d6d9df}
.btinav.unten{margin:18px auto 8px;border-top:1px solid #d6d9df;padding-top:12px}
.btinav .pfad{display:flex;flex-wrap:wrap;gap:4px;align-items:center;flex:1 1 auto;justify-content:center;min-width:0}
.btinav .pfad span.trenn{color:#8a93a3}.btinav .pfad .hier{color:#5c6475;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:46vw}
.btinav a,.btinav button{font:inherit;color:#0b57d0;text-decoration:none;background:#fff;border:1px solid #c5cad3;border-radius:999px;padding:5px 12px;cursor:pointer;
  display:inline-flex;gap:4px;align-items:center;min-height:32px}
.btinav a:hover,.btinav button:hover,.btinav a:focus-visible,.btinav button:focus-visible{background:#e7f0ff;border-color:#0b57d0;outline:none}
.btinav button[disabled]{opacity:.35;cursor:default;background:#fff;border-color:#c5cad3}
.btinav .pfad a{border:0;background:none;padding:3px 4px;min-height:0}.btinav .pfad a:hover{text-decoration:underline;background:none}
@media(max-width:560px){.btinav .pfad{order:3;flex-basis:100%;justify-content:flex-start}.btinav .pfad .hier{max-width:60vw}}
@media print{.btinav,.btijahr,.btiweg{display:none!important}}

/* Neujahrshinweis */
.btijahr{display:flex;gap:18px;align-items:center;border-radius:12px;padding:14px 20px;margin:0 0 14px;color:#fff;background:#12305c;border-left:6px solid #ffc928;font:16px/1.45 system-ui,"Segoe UI",Roboto,Arial,sans-serif}
.btijahr .zahl{font-size:2.5rem;line-height:1;font-weight:800;color:#ffc928;letter-spacing:-.02em}.btijahr h2{margin:0 0 2px;font-size:1.2rem;line-height:1.25;color:#fff;border:0;padding:0}.btijahr p{margin:0;color:#fff}
@media(max-width:560px){.btijahr{gap:14px;padding:12px 14px}.btijahr .zahl{font-size:1.9rem}}

/* Hinweis beim Verlassen */
.btiweg{position:fixed;inset:0;z-index:50;background:rgba(10,14,22,.6);display:flex;align-items:center;justify-content:center;padding:16px}
.btiweg>div{background:#fff;color:#1d2330;max-width:460px;width:100%;border-radius:14px;padding:18px 20px;box-shadow:0 10px 40px rgba(0,0,0,.35);
  font:16px/1.5 system-ui,"Segoe UI",Roboto,Arial,sans-serif}
.btiweg h2{margin:0 0 6px;font-size:1.15rem}.btiweg p{margin:6px 0}.btiweg .ziel{word-break:break-all;background:#f1f3f6;border-radius:8px;padding:4px 8px;font-size:.92rem}
.btiweg .knoepfe{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.btiweg .knoepfe a,.btiweg .knoepfe button{font:inherit;font-weight:700;border-radius:10px;padding:8px 14px;cursor:pointer;text-decoration:none;border:0}
.btiweg .knoepfe a{background:#0b57d0;color:#fff}.btiweg .knoepfe button{background:#e9ecef;color:#222}
`;
document.head.appendChild(el('style', { id: 'bti-seite-stil' }, css));

/* ---------- 1. Navigation ---------- */
function seitenName() {
  if (art === 'aufgabe') return 'Aufgabe';
  if (art === 'erklaerung') return 'Erklärung';
  const h1 = document.querySelector('h1');
  return (h1 ? h1.textContent : document.title).replace(/\s+/g, ' ').trim();
}
function hochZiel() {               // eine Ebene nach oben
  if (art === 'aufgabe' || art === 'erklaerung') return BASIS + KLASSE + '/';
  if (ordner === 'lernspiele' && teile.length > 2) return BASIS + 'lernspiele/';
  return BASIS;
}
function navBauen(lage) {
  const n = el('nav', { class: 'btinav ' + lage, 'aria-label': lage === 'oben' ? 'Navigation' : 'Navigation unten' });
  const zur = el('button', { type: 'button', title: 'Eine Seite zurück' }, '◀ Zurück');
  zur.onclick = () => {
    const vonHier = document.referrer && BASIS && document.referrer.indexOf(BASIS) === 0;
    if (vonHier && history.length > 1) history.back(); else location.href = hochZiel();
  };
  const vor = el('button', { type: 'button', title: 'Eine Seite vor (wenn Sie vorher zurück gegangen sind)' }, 'Vor ▶');
  const nav = window.navigation;
  if (nav && 'canGoForward' in nav) {
    const pruefe = () => { vor.disabled = !nav.canGoForward; };
    pruefe(); addEventListener('pageshow', pruefe);
  }
  vor.onclick = () => history.forward();

  const pfad = el('span', { class: 'pfad' });
  const teil = (html, href) => { pfad.appendChild(href ? el('a', { href }, html) : el('span', { class: 'hier', 'aria-current': 'page' }, html)); };
  const trenn = () => pfad.appendChild(el('span', { class: 'trenn', 'aria-hidden': 'true' }, '›'));
  teil('🏠 Alle Klassen', BASIS);
  if (KLASSE) { trenn(); teil(KLASSE, art === 'klasse' ? null : BASIS + KLASSE + '/'); }
  if (ordner === 'lernspiele') { trenn(); teil('🎮 Lernspiele', teile.length > 2 || (datei && datei !== 'index.html') ? BASIS + 'lernspiele/' : null); }
  if (ordner === 'videos') { trenn(); teil('🎬 Videos', null); }
  if (art === 'aufgabe' || art === 'erklaerung' || (ordner === 'lernspiele' && teile.length > 2)) { trenn(); teil(seitenName(), null); }
  if (art === 'sonst' && !KLASSE) { trenn(); teil(seitenName(), null); }

  n.append(zur, pfad, vor);
  if (lage === 'unten') {
    const hoch = el('button', { type: 'button', title: 'Zum Seitenanfang' }, '⬆ Nach oben');
    hoch.onclick = () => scrollTo({ top: 0, behavior: ruhig ? 'auto' : 'smooth' });
    n.insertBefore(hoch, vor);
  }
  return n;
}

/* ---------- 2. Neujahrshinweis (Startseite und Klassenseiten) ---------- */
function neujahr() {
  const main = document.querySelector('main');
  if (!main || (art !== 'start' && art !== 'klasse') || document.querySelector('.btijahr')) return;
  main.insertBefore(el('section', { class: 'btijahr', role: 'note' },
    `<span class="zahl" aria-hidden="true">${NEUJAHR.jahr}</span><div><h2>Frohes neues Jahr${KLASSE ? ', ' + KLASSE : ''}!</h2><p>${heute < NEUJAHR.start ? `Der Unterricht beginnt wieder am <b>${NEUJAHR.startText}</b>.` : 'Schön, dass Sie wieder da sind. Viel Erfolg im neuen Jahr.'}</p></div>`), main.firstChild);
}

/* ---------- 3. Externe Links: kurzer Hinweis ---------- */
let wegBox = null;
function wegZu() { if (wegBox) { wegBox.remove(); wegBox = null; } }
function wegZeigen(a) {
  wegZu();
  const ziel = new URL(a.href);
  wegBox = el('div', { class: 'btiweg', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'btiwegt' });
  const box = el('div', null,
    `<h2 id="btiwegt">↗ Sie verlassen jetzt die Unterrichtsseite</h2>
     <p>Der Link führt zu einem anderen Anbieter:</p><p class="ziel">${ziel.hostname.replace(/^www\./, '')}</p>
     <p>Dort gelten die Datenschutzregeln dieses Anbieters. Geben Sie dort <b>keine echten Namen</b> oder privaten Daten ein. Wird nach einem Namen gefragt: einfach einen Spitznamen ausdenken.</p>`);
  const k = el('div', { class: 'knoepfe' });
  const los = el('a', { href: a.href, target: '_blank', rel: 'noopener noreferrer' }, 'Weiter ↗');
  los.addEventListener('click', () => setTimeout(wegZu, 50));
  const bleib = el('button', { type: 'button' }, 'Hier bleiben');
  bleib.onclick = wegZu;
  k.append(los, bleib); box.appendChild(k); wegBox.appendChild(box);
  wegBox.addEventListener('click', e => { if (e.target === wegBox) wegZu(); });
  document.body.appendChild(wegBox); los.focus();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') wegZu(); });
document.addEventListener('click', e => {
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a || a.closest('.btiweg') || a.hasAttribute('data-ohne-hinweis')) return;
  let u; try { u = new URL(a.href, location.href); } catch (_) { return; }
  if (!/^https?:$/.test(u.protocol)) return;
  const eigen = BASIS ? new URL(BASIS).origin : location.origin;
  if (u.origin === eigen || u.origin === location.origin) return;
  e.preventDefault(); wegZeigen(a);
});

/* ---------- 4. Startseite: Kacheln für Lernspiele und Videos ---------- */
function startKacheln() {
  if (document.getElementById('bti-extras')) return;
  const gitter = document.querySelector('main .gitter');
  if (!gitter) return;
  const s = el('section', { id: 'bti-extras', class: 'extras', 'aria-label': 'Lernspiele und Videos' },
    `<a class="xkachel spiel" href="lernspiele/"><span class="sym">🎮</span><span><b>Lernspiele</b><small>Quiz mit dem Handy, Spiele nach Fach und eigene Spiele aus dem Unterricht</small></span></a>
     <a class="xkachel video" href="videos/"><span class="sym">🎬</span><span><b>Lern- &amp; Erklärvideos</b><small>Nach Thema und Länge aussuchen: unter 5, 5–15 oder über 15 Minuten</small></span></a>`);
  gitter.after(s);
  if (!document.getElementById('bti-extras-stil')) document.head.appendChild(el('style', { id: 'bti-extras-stil' },
    `.extras{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}@media(max-width:640px){.extras{grid-template-columns:1fr}}
     .xkachel{display:flex;gap:12px;align-items:center;text-decoration:none;color:#e2e8f0;border-radius:14px;padding:14px 16px;background:rgba(11,18,32,.92);
     border:1px solid rgba(52,211,153,.35);transition:transform .15s}.xkachel:hover,.xkachel:focus{transform:translateY(-3px)}
     .xkachel .sym{font-size:2.2rem}.xkachel b{display:block;font-size:1.1rem;color:#38bdf8}.xkachel small{color:#cbd5e1;font-size:.85rem}`));
}

/* ---------- Start ---------- */
function los() {
  if (art !== 'start' && !document.querySelector('.btinav.oben')) {
    document.body.insertBefore(navBauen('oben'), document.body.firstChild);
    const main = document.querySelector('main');
    if (main) main.appendChild(navBauen('unten')); else document.body.appendChild(navBauen('unten'));
  }
  if (art === 'start') startKacheln();
  if (heute >= NEUJAHR.von && heute <= NEUJAHR.bis) neujahr();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
})();
