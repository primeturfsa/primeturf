/* Conversion events for Google Analytics 4: WhatsApp, phone and email clicks, and lead form sends.
   In GA4, mark whatsapp_click, phone_click, email_click and generate_lead as key events. */
(function () {
  function send(name, params) {
    if (typeof window.gtag !== 'function') return;
    params = params || {}; params.page_path = location.pathname;
    window.gtag('event', name, params);
  }
  window.ptTrack = send;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/^https?:\/\/wa\.me\//i.test(href)) send('whatsapp_click', { link_text: (a.textContent || '').trim().slice(0, 60) });
    else if (/^tel:/i.test(href)) send('phone_click', { link_text: (a.textContent || '').trim().slice(0, 60) });
    else if (/^mailto:/i.test(href)) send('email_click', { link_text: (a.textContent || '').trim().slice(0, 60) });
  }, true);
})();
