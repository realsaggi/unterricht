/* datenschutz-hinweis.js – Hinweis zu Datenschutz und Einwilligung (KI-Vorkorrektur mit Abgabecode)
 * Bis einschließlich OBEN_BIS steht der Hinweis groß oben auf der Seite, danach klein unten.
 * Eingebunden auf der Startseite, den Klassenseiten und (über abgabe-wahl.js) auf allen Lernseiten. */
(function(){
'use strict';
const SICHTBAR = false;   /* 18.12.2026: keine KI-Bewertung mehr – Hinweis aus */
const OBEN_BIS = '2027-01-31';
const src = (document.currentScript && document.currentScript.src) || '';
const BASIS = src ? src.replace(/datenschutz-hinweis\.js(\?.*)?$/, '') : '';
const INFO = BASIS + 'datenschutz.html', PDF = BASIS + 'datenschutz/Einwilligung_KI-Korrektur_Abgabecode.pdf';
const d = new Date(), heute = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const oben = heute <= OBEN_BIS;

const css = document.createElement('style');
css.textContent = `.dsh{background:#fff;color:#1d2330;border-radius:12px;padding:12px 16px;margin:12px 0;border-left:6px solid #7048e8;
box-shadow:0 1px 4px rgba(0,0,0,.1);font:15px/1.5 system-ui,"Segoe UI",Roboto,Arial,sans-serif;position:relative;z-index:1}
.dsh h2{margin:0 0 6px;font-size:1.08rem}.dsh p{margin:6px 0}.dsh a{color:#5f3dc4;font-weight:600}
.dsh.klein{font-size:13px;padding:8px 14px;border-left-width:4px;opacity:.95}
.dsh .dsk{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.dsh .dsk a{background:#7048e8;color:#fff;border-radius:8px;padding:6px 12px;text-decoration:none}
.dsh .dsk a.zwei{background:#f3f0ff;color:#5f3dc4;border:1px solid #b197fc}`;
document.head.appendChild(css);

const box = document.createElement('section');
box.className = 'dsh' + (oben ? '' : ' klein');
box.innerHTML = oben
  ? `<h2>🔒 Neu: Ihre Abgaben und Ihr Datenschutz</h2>
     <p>Ab jetzt können Ihre Abgaben von einer KI <b>vorkorrigiert</b> werden. Dann bekommen Sie Ihre Rückmeldung schneller und ausführlicher.
     Dabei sieht die KI <b>nie Ihren Namen</b>: Auf dem Dienstgerät der Lehrkraft wird Ihr Name automatisch durch einen zufälligen <b>Code</b> ersetzt (z. B. K7M-4QA).
     Nur der Code und Ihre Antworten gehen an die KI. Erst danach ordnet die Lehrkraft das Ergebnis wieder Ihrem Namen zu. Die Note setzt immer die Lehrkraft.</p>
     <p><b>Das ist freiwillig</b> und gilt erst, wenn Sie die <b>Einwilligung unterschrieben</b> haben. Ohne Unterschrift wählen Sie bei der Abgabe „✍ Ohne KI“.
     Dann korrigiert die Lehrkraft von Hand, nach demselben Schema und mit genau den gleichen Punkten. Nichts wird schlechter korrigiert; mit KI gibt es nur zusätzlich ausführliche Verbesserungstipps. Sie können Ihre Meinung jederzeit ändern:
     einfach Herrn Sagorski ansprechen oder an sag@btineuss.de schreiben.</p>
     <p class="klein" style="color:#5c6475">Herr Sagorski hält sich nach bestem Wissen an die Datenschutz-Grundverordnung (DSGVO) und verarbeitet Ihre Daten so wenig wie möglich mit Ihrem Namen.</p>
     <div class="dsk"><a href="${INFO}">So funktioniert es genau</a><a class="zwei" href="${PDF}" target="_blank" rel="noopener">📄 Einwilligung als PDF</a></div>`
  : `🔒 <b>Datenschutz:</b> Mit Ihrer unterschriebenen Einwilligung werden Abgaben pseudonymisiert vorkorrigiert. Die KI sieht nur einen Code, nie Ihren Namen. Ohne Einwilligung: „Ohne KI“.
     Widerruf jederzeit bei Herrn Sagorski. <a href="${INFO}">Mehr dazu</a> · <a href="${PDF}" target="_blank" rel="noopener">Einwilligung (PDF)</a>`;

function einsetzen(){
  if (!SICHTBAR) return;
  if (document.querySelector('.dsh')) return;
  const main = document.querySelector('main') || document.body;
  if (oben) main.insertBefore(box, main.firstChild); else main.appendChild(box);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', einsetzen); else einsetzen();
})();
/* Navigation und Weihnachtsmodus (bti-seite.js) mitladen, falls eine Seite neu erzeugt wurde und den Verweis nicht hat */
(function(){ if (window.__btiSeite || document.querySelector('script[src$="bti-seite.js"]')) return; const me = document.currentScript && document.currentScript.src; if (!me) return;
  const sc = document.createElement('script'); sc.src = me.replace(/datenschutz-hinweis\.js(\?.*)?$/, 'bti-seite.js'); document.head.appendChild(sc); })();
