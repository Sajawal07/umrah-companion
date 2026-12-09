/* Legacy compatibility loader.
   Older cached pages referencing app.js will boot the current companion build. */
(function () {
  'use strict';
  if (!document.querySelector('script[src*="app-v2.js"]')) {
    var script = document.createElement('script');
    script.src = 'app-v2.js';
    script.defer = true;
    document.head.appendChild(script);
  }
})();
