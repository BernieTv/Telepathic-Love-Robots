/*
 * analytics.js — self-hosted Umami, the same server MPATIA and Lisan al-Gaib Games use.
 *
 * - Page views, referrers, devices, countries: Umami tracker (/m.js), cookieless.
 * - Session replay + heatmaps: Umami recorder (/recorder.js), loaded only once the page is idle.
 *   Sample rates and masking are set in the dashboard (Websites → Telepathic Love Robots → Settings).
 * - Events: which dance is picked, own audio files loaded, servo scripts copied.
 *   The page calls window.LGTrack(name, data); it is a no-op when tracking is off.
 * Tracking runs only on the production domain (add ?lg_analytics=1 to test elsewhere),
 * and stays off until WEBSITE_ID is filled in.
 */
(function () {
   'use strict';
   var HOST = 'https://lisan-al-gaib-analytics.vercel.app';
   var WEBSITE_ID = 'fd09ee98-aae7-482a-bedf-ecff1ec534c4'; // Umami → Websites → Telepathic Love Robots → Website ID
   var DOMAINS = ['telepathy-love-robots.vercel.app'];
   if (!WEBSITE_ID) return;
   if (DOMAINS.indexOf(location.hostname) < 0 && !/[?&]lg_analytics=1\b/.test(location.search)) return;

   var queue = [];
   function track(name, data) {
      if (window.umami && window.umami.track) window.umami.track(name, data);
      else queue.push([name, data]);
   }
   window.LGTrack = track;

   function inject(src, attrs, onload) {
      var s = document.createElement('script');
      s.src = HOST + src; s.async = true; s.defer = true;
      for (var k in attrs) s.setAttribute(k, attrs[k]);
      if (onload) s.onload = onload;
      document.head.appendChild(s);
   }
   inject('/m.js', { 'data-website-id': WEBSITE_ID, 'data-domains': DOMAINS.join(',') }, function () {
      var q = queue; queue = [];
      q.forEach(function (e) { track(e[0], e[1]); });
   });
   function loadRecorder() { inject('/recorder.js', { 'data-website-id': WEBSITE_ID }); }
   function idle(fn) { (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(fn, { timeout: 4000 }); }
   if (document.readyState === 'complete') idle(loadRecorder); else window.addEventListener('load', function () { idle(loadRecorder); });
})();
