/* bti-seite.js – gemeinsame Extras für alle Seiten von realsaggi.github.io/unterricht
 *
 *  1. Navigation:  ◀ Zurück · 🏠 Alle Klassen › Klasse › Seite · Vor ▶  (oben und unten auf jeder Seite)
 *  2. Weihnachtsmodus: Startseite kleiner Hinweis (Matrix bleibt), Klassenseiten festlicher Hintergrund
 *     mit „Frohe Weihnachten“, Lern- und Erklärseiten nur eine Lichterkette (damit man ungestört arbeitet).
 *  3. Hinweis „Sie verlassen diese Seite“ vor jedem externen Link.
 *  4. Startseite: Kacheln „Lernspiele“ und „Lern-/Erklärvideos“ (falls die Startseite neu erzeugt wurde und sie fehlen).
 *
 *  Keine Cookies, kein Speichern, keine externen Dateien, keine Tracker. Alles läuft nur im Browser.
 *
 *  WEIHNACHTSMODUS AN/AUS – nur die Zeile WEIHNACHTEN.an ändern:
 *    'auto'  = automatisch zwischen von und bis (Standard)
 *    true    = immer an
 *    false   = aus
 *  Zum Testen ohne Änderung: Adresse mit ?weihnachten=an oder ?weihnachten=aus aufrufen.
 */
(function () {
'use strict';
if (window.__btiSeite) return; window.__btiSeite = true;

const WEIHNACHTEN = {
  an: 'auto',
  von: '2026-12-01',            // ab diesem Tag festlich
  bis: '2027-01-06',            // bis einschließlich (letzter Ferientag NRW)
  letzteStunde: 'Dienstag, 22.12.',
  wiederAb: 'Donnerstag, 7.1.2027'
};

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
const q = new URLSearchParams(location.search).get('weihnachten');
const xmas = q === 'an' ? true : q === 'aus' ? false :
  WEIHNACHTEN.an === 'auto' ? (heute >= WEIHNACHTEN.von && heute <= WEIHNACHTEN.bis) : !!WEIHNACHTEN.an;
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
@media print{.btinav,.btixban,.btilicht,#btischnee,.btiweg{display:none!important}}

/* Weihnachten */
.btilicht{height:18px;position:relative;z-index:5;pointer-events:none;
  background:radial-gradient(circle at 50% 70%,#ff4d4d 0 4px,transparent 5px) 0 0/48px 18px repeat-x,
             radial-gradient(circle at 50% 70%,#ffd43b 0 4px,transparent 5px) 12px 0/48px 18px repeat-x,
             radial-gradient(circle at 50% 70%,#51cf66 0 4px,transparent 5px) 24px 0/48px 18px repeat-x,
             radial-gradient(circle at 50% 70%,#4dabf7 0 4px,transparent 5px) 36px 0/48px 18px repeat-x,
             linear-gradient(transparent 0 5px,#2b2b2b 5px 6px,transparent 6px)}
.btilicht.an{animation:btiflacker 2.4s steps(2) infinite}@keyframes btiflacker{50%{filter:brightness(1.35) saturate(1.2)}}
body.btixmas{background:#0f3d2e url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='.16' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M30 18v24M18 30h24M21 21l18 18M39 21L21 39'/%3E%3Cpath d='M118 98v20M108 108h20M111 101l14 14M125 101l-14 14'/%3E%3C/g%3E%3Cg fill='%23ffd43b' fill-opacity='.22'%3E%3Cpath d='M92 30l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'/%3E%3Ccircle cx='40' cy='120' r='3'/%3E%3Ccircle cx='140' cy='40' r='2'/%3E%3C/g%3E%3C/svg%3E") repeat fixed!important}
body.btixmas main{background:rgba(246,247,249,.96);border-radius:16px;margin-top:14px!important;margin-bottom:14px!important;box-shadow:0 6px 30px rgba(0,0,0,.35);position:relative;z-index:1}
body.btixmas header{position:relative;z-index:2}
#btischnee{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
.btixban{position:relative;overflow:hidden;border-radius:14px;padding:16px 18px 14px 92px;margin:0 0 14px;color:#fff;
  background:linear-gradient(135deg,#b3001b,#7a0013 60%,#0f3d2e);box-shadow:0 2px 10px rgba(0,0,0,.2);font:16px/1.45 system-ui,"Segoe UI",Roboto,Arial,sans-serif}
.btixban h2{margin:0 0 4px;font:800 1.45rem/1.2 Georgia,"Times New Roman",serif;letter-spacing:.3px}
.btixban p{margin:2px 0}.btixban .baum{position:absolute;left:16px;top:50%;transform:translateY(-50%);font-size:3.4rem;line-height:1}
.btixban .klein{opacity:.9;font-size:.88rem}
.btixban:after{content:"❄  ✦  ❄  ✧  ❄";position:absolute;right:14px;top:8px;opacity:.35;font-size:1.1rem;letter-spacing:4px}
.btixban.start{background:linear-gradient(135deg,rgba(179,0,27,.92),rgba(15,61,46,.92));border:1px solid rgba(255,212,59,.5);padding:12px 16px 12px 70px}
.btixban.start h2{font-size:1.15rem}.btixban.start .baum{font-size:2.4rem;left:14px}
@media(max-width:560px){.btixban:after{display:none}.btixban{padding-left:70px}.btixban .baum{font-size:2.4rem;left:12px}}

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

/* ---------- 2. Weihnachtsmodus ---------- */
function weihnachten() {
  const main = document.querySelector('main');
  if (art === 'start') {
    if (!main || document.querySelector('.btixban')) return;
    const b = el('section', { class: 'btixban start', role: 'note' },
      `<span class="baum" aria-hidden="true">🎄</span><h2>Frohe Weihnachten!</h2>
       <p>Letzter Unterricht vor den Ferien: <b>${WEIHNACHTEN.letzteStunde}</b> Danach: schöne Ferien und einen guten Rutsch.
       Weiter geht es ab <b>${WEIHNACHTEN.wiederAb}</b>.</p>`);
    main.insertBefore(b, main.firstChild);
    return;
  }
  // Lichterkette unter dem Kopf (alle anderen Seiten)
  const kopf = document.querySelector('header');
  if (kopf && !document.querySelector('.btilicht')) kopf.after(el('div', { class: 'btilicht' + (ruhig ? '' : ' an'), 'aria-hidden': 'true' }));
  if (art !== 'klasse') return;

  document.body.classList.add('btixmas');
  if (main && !document.querySelector('.btixban')) {
    const b = el('section', { class: 'btixban', role: 'note' },
      `<span class="baum" aria-hidden="true">🎄</span><h2>Frohe Weihnachten, ${KLASSE}!</h2>
       <p>Danke für ein starkes Halbjahr bis hierhin. Letzter Unterricht vor den Ferien: <b>${WEIHNACHTEN.letzteStunde}</b></p>
       <p>Erholen Sie sich gut, feiern Sie schön und kommen Sie gesund ins neue Jahr. Weiter geht es ab <b>${WEIHNACHTEN.wiederAb}</b>.</p>
       <p class="klein">🎁 Lust auf etwas Lockeres? Auf der Startseite gibt es jetzt <a href="${BASIS}lernspiele/" style="color:#fff">Lernspiele</a> und <a href="${BASIS}videos/" style="color:#fff">Erklärvideos</a>.</p>`);
    main.insertBefore(b, main.firstChild);
  }
  // leiser Schneefall (bei „weniger Bewegung“ nur stehende Flocken)
  const c = el('canvas', { id: 'btischnee', 'aria-hidden': 'true' });
  document.body.insertBefore(c, document.body.firstChild);
  const x = c.getContext('2d'); let fl = [];
  const neu = () => { c.width = innerWidth; c.height = innerHeight;
    fl = Array.from({ length: Math.min(90, Math.round(innerWidth / 14)) }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: 1 + Math.random() * 2.6, v: .3 + Math.random() * .9, w: Math.random() * 6.28 })); };
  const mal = () => { x.clearRect(0, 0, c.width, c.height); x.fillStyle = 'rgba(255,255,255,.8)';
    for (const f of fl) { x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill(); } };
  const schritt = () => { for (const f of fl) { f.y += f.v; f.w += .01; f.x += Math.sin(f.w) * .4; if (f.y > c.height + 4) { f.y = -4; f.x = Math.random() * c.width; } } mal(); };
  neu(); addEventListener('resize', () => { neu(); mal(); });
  if (ruhig) mal(); else (function lauf() { if (!document.hidden) schritt(); requestAnimationFrame(lauf); })();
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
  if (xmas) weihnachten();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
})();
