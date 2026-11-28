/* Angolon Plus — deployment configuration. Edit this file only; no secrets belong here.
   parentOrigin: set to e.g. "https://learn.angoloniskola.hu" to let the textbook post progress events
   to a parent page that embeds it in an iframe. null = never post anything outside the page. */
window.AP_CONFIG = Object.assign({
  parentOrigin: null,
  embed: /[?&]embed=1/.test(location.search),   // ?embed=1 hides the top bar for iframe use
  storagePrefix: 'ap.'
}, window.AP_CONFIG || {});
