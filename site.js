/* Nothing here is saved, and nothing is asked from any other site. */
(function () {
  var all = function (q, f) { Array.prototype.forEach.call(document.querySelectorAll(q), f); };
  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (ios) { all('.only', function (e) { e.hidden = true; }); all('.ios', function (e) { e.hidden = false; }); }

  /* the button comes when app.json says that the app is in the store; ?i= is the code of the person who sent the link */
  fetch('app.json').then(function (r) { return r.json(); }).then(function (c) {
    if (!c.store) return;
    var m = /^[a-z0-9]{8}$/.exec(new URLSearchParams(location.search).get('i') || '');
    all('.play', function (a) { a.href = 'https://play.google.com/store/apps/details?id=app.muqeem' + (m ? '&referrer=i_' + m[0] : ''); a.hidden = ios; });
    all('.soon,.soon-en', function (e) { e.hidden = true; });
  }).catch(function () {});

  /* s1.webp to s5.webp: only the pictures that are there are shown */
  all('.row li', function (li) {
    var i = li.querySelector('img');
    i.onload = function () { li.hidden = false; document.getElementById('shots').hidden = false; };
    i.src = i.getAttribute('data-src');
  });
})();
