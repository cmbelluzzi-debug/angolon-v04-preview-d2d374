/* Integration bridge: AP.emit(type, payload)
   - always dispatches window event "angolonplus" (detail = {type, payload, ts})
   - if AP_CONFIG.parentOrigin is set and the page is inside an iframe, also postMessage to that origin only.
   Events: lesson:open, lesson:complete, quiz:complete, words:export. Payloads never contain personal data. */
(function(){
  AP.emit = (type, payload={}) => {
    const msg = {source:'angolon-plus', version:1, type, payload, ts:new Date().toISOString()};
    try { window.dispatchEvent(new CustomEvent('angolonplus',{detail:msg})); } catch(e){}
    const o = (window.AP_CONFIG||{}).parentOrigin;
    if (o && window.parent && window.parent !== window) { try { window.parent.postMessage(msg, o); } catch(e){} }
  };
  if ((window.AP_CONFIG||{}).embed) document.documentElement.classList.add('embed');
})();
