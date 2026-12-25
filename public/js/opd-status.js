// Live OPD status line. Progressive enhancement: the element stays hidden without JS,
// and the full timetable is always in the HTML. Times are evaluated in IST (UTC+5:30).
(function () {
  var DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var DAY_HI = { sun: 'रविवार', mon: 'सोमवार', tue: 'मंगलवार', wed: 'बुधवार', thu: 'गुरुवार', fri: 'शुक्रवार', sat: 'शनिवार' };
  function mins(hhmm) { var p = hhmm.split(':'); return +p[0] * 60 + +p[1]; }
  function t12(hhmm) { var p = hhmm.split(':'), h = +p[0]; return (h % 12 || 12) + ':' + p[1] + '\u00a0' + (h >= 12 ? 'PM' : 'AM'); }
  var els = document.querySelectorAll('[data-opd]');
  if (!els.length) return;
  var ist = new Date(Date.now() + (new Date().getTimezoneOffset() + 330) * 60000);
  var today = ist.getDay(), now = ist.getHours() * 60 + ist.getMinutes();
  for (var i = 0; i < els.length; i++) {
    var el = els[i], sessions;
    try { sessions = JSON.parse(el.getAttribute('data-opd')); } catch (e) { continue; }
    var msg = null, live = false;
    for (var d = 0; d < 8 && !msg; d++) {
      var day = DAYS[(today + d) % 7];
      var todays = sessions.filter(function (s) { return s.days.indexOf(day) !== -1; })
        .sort(function (a, b) { return mins(a.start) - mins(b.start); });
      for (var j = 0; j < todays.length && !msg; j++) {
        var s = todays[j], st = mins(s.start), en = mins(s.end);
        if (d === 0 && now >= st && now < en) { msg = 'अभी OPD चल रहा है: ' + s.area + ', ' + t12(s.end) + ' तक'; live = true; }
        else if (d === 0 && now < st) msg = 'आज OPD: ' + s.area + ', ' + t12(s.start) + ' से';
        else if (d === 1) msg = 'अगला OPD: कल (' + DAY_HI[day] + '), ' + s.area + ', ' + t12(s.start) + ' से';
        else if (d > 1) msg = 'अगला OPD: ' + DAY_HI[day] + ', ' + s.area + ', ' + t12(s.start) + ' से';
      }
    }
    if (!msg) continue;
    var t = el.querySelector('[data-opd-text]') || el;
    t.textContent = msg;
    if (live) el.classList.add('is-live');
    el.hidden = false;
  }
})();
