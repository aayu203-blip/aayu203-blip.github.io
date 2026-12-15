/* Records enquiry clicks (WhatsApp, phone, email) in Google Analytics. Safe to load twice. */
(function () {
  if (window.__ptcTrack) return;
  window.__ptcTrack = true;

  var GA_ID = 'G-9S54H015YY';
  if (typeof window.gtag !== 'function') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function kind(url) {
    if (/^(https?:)?\/\/(wa\.me|api\.whatsapp\.com)\//i.test(url) || /^whatsapp:/i.test(url)) return 'whatsapp_click';
    if (/^tel:/i.test(url)) return 'phone_click';
    if (/^mailto:/i.test(url)) return 'email_click';
    return null;
  }

  function record(name) {
    window.gtag('event', name, { event_category: 'lead', page_path: location.pathname });
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    var name = a && kind(a.getAttribute('href'));
    if (name) record(name);
  }, true);

  // forms that open WhatsApp from a script rather than a link
  var open = window.open;
  window.open = function (url) {
    var name = typeof url === 'string' && kind(url);
    if (name) record(name);
    return open.apply(window, arguments);
  };
})();
