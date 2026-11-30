/* Adaptador de alojamiento. No modifica React, la gramática ni el validador. */
(function () {
  'use strict';
  if (window.parent === window) return;
  var parentOrigin = '';
  var previousHash = '';
  function route(value) {
    return typeof value === 'string' && value.length <= 2048 && /^#\/[A-Za-z0-9_/?=&%.+\-]*$/.test(value) ? value : '#/';
  }
  function send(type) {
    if (!parentOrigin) return;
    window.parent.postMessage({ type: type, version: 1, route: route(window.location.hash), theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark' }, parentOrigin);
  }
  window.addEventListener('message', function (event) {
    if (event.source !== window.parent || !event.data || event.data.type !== 'zyntar:connect' || event.data.version !== 1) return;
    var origin;
    try { origin = new URL(event.origin); } catch (_) { return; }
    if (origin.protocol !== 'https:') return; // HTTPS_PARENT_REQUIRED
    if (parentOrigin && event.origin !== parentOrigin) return;
    parentOrigin = event.origin;
    if (event.data.route && route(event.data.route) !== window.location.hash) window.location.hash = route(event.data.route);
    previousHash = window.location.hash;
    send('zyntar:ready');
  });
  function notifyRoute() {
    if (window.location.hash !== previousHash) {
      previousHash = window.location.hash;
      send('zyntar:route');
    }
  }
  window.addEventListener('hashchange', notifyRoute);
  window.addEventListener('popstate', notifyRoute);
  // HashRouter uses the History API, which does not emit hashchange.
  ['pushState', 'replaceState'].forEach(function (method) {
    if (!window.history || typeof window.history[method] !== 'function') return;
    var original = window.history[method];
    window.history[method] = function () {
      var value = original.apply(this, arguments);
      notifyRoute();
      return value;
    };
  });
  new MutationObserver(function () { send('zyntar:theme'); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
