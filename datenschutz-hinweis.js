/* datenschutz-hinweis.js – kleiner Verweis auf die Datenschutzseite am Seitenende; lädt außerdem bti-seite.js nach (Navigation) */
(function(){
'use strict';
const me = document.currentScript && document.currentScript.src; if (!me) return;
const basis = me.replace(/datenschutz-hinweis\.js(\?.*)?$/, '');
function einsetzen(){
  if (document.querySelector('.dsh')) return;
  const p = document.createElement('p'); p.className = 'dsh'; p.style.cssText = 'font:14px/1.5 system-ui,"Segoe UI",sans-serif;margin:16px 0 8px;color:#4a5160';
  p.innerHTML = '🔒 <a href="' + basis + 'datenschutz.html" style="color:#0b57d0">Datenschutz: Was passiert mit meiner Abgabe?</a>';
  (document.querySelector('main') || document.body).appendChild(p);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', einsetzen); else einsetzen();
if (!window.__btiSeite && !document.querySelector('script[src$="bti-seite.js"]')) { const sc = document.createElement('script'); sc.src = basis + 'bti-seite.js'; document.head.appendChild(sc); }
})();
