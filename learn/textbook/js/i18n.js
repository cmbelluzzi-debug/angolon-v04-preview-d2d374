/* i18n: UI strings live in i18n/<lang>.json (bundled into data/bundle.js as AP_DATA.i18n).
   Use t('key', 'English fallback'). Lesson content uses stable ids (lesson.<ID>) so a translated
   lesson file data/lessons/<lang>/<ID>.json can be added later without code changes. */
window.AP = window.AP || {};
(function(){
  const store = () => (window.AP_DATA && AP_DATA.i18n) || {};
  let lang = (function(){ try { return localStorage.getItem('angolon.lang') || localStorage.getItem('ap.lang') || ((window.ANGOLON_CONFIG||{}).defaultLanguage) || 'en'; } catch(e){ return 'en'; } })(); /* unified site: shares angolon.lang */
  AP.lang = () => lang;
  AP.setLang = (l) => { lang = l; localStorage.setItem('ap.lang', l); AP.applyI18n(); };
  AP.t = (key, fallback) => { const d = store()[lang] || {}; return d[key] || (store().en||{})[key] || fallback || key; };
  AP.applyI18n = () => { document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = AP.t(el.dataset.i18n, el.textContent); });
    document.documentElement.lang = lang; const b = document.getElementById('btn-lang'); if (b) b.textContent = lang.toUpperCase(); };
})();
