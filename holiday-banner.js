(function () {
  var me = document.currentScript;
  if (new Date() >= new Date('2027-01-04T00:00:00-05:00')) return;
  var brands = {
    obsidian: { font: "'Cormorant Garamond', Georgia, serif",
                news: 'Watch for 2 newsletters: one this week and one the week of Dec. 28.' },
    gladian:  { font: "'Playfair Display', Georgia, serif",
                news: new Date() < new Date('2026-12-26T00:00:00-05:00')
                  ? 'A new podcast episode is coming Friday, Dec. 25.' : '' }
  };
  var b = brands[me && me.getAttribute('data-brand')] || brands.obsidian;
  b.bg = '#A4161A'; b.line = '#FFFFFF';
  if (new Date() >= new Date('2026-12-28T00:00:00-05:00') && b === brands.obsidian) {
    b.news = 'Watch for our newsletter this week.';
  }

  var bar = document.createElement('div');
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Holiday greeting');
  bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:9998;background:' + b.bg + ';color:#fff;text-align:center;' +
    'padding:16px 52px;font:600 20px/1.3 ' + b.font + ';border-top:2px solid ' + b.line;
  [['Happy Holidays and Happy New Year!', 'font-size:20px'],
   [b.news, 'font-size:15px;font-weight:500;margin-top:4px']].forEach(function (l) {
    var d = document.createElement('div');
    d.textContent = l[0];
    d.style.cssText = l[1];
    bar.appendChild(d);
  });
  ['left', 'right'].forEach(function (side) {
    var t = document.createElement('span');
    t.textContent = '\uD83C\uDF84';
    t.setAttribute('aria-hidden', 'true');
    t.style.cssText = 'position:absolute;bottom:14px;font-size:32px;' + side + ':10px';
    bar.appendChild(t);
  });
  var x = document.createElement('button');
  x.textContent = '\u00d7';
  x.setAttribute('aria-label', 'Close holiday banner');
  x.style.cssText = 'position:absolute;right:8px;top:2px;' +
    'background:none;border:0;color:#fff;font-size:24px;cursor:pointer';
  bar.appendChild(x);
  document.body.appendChild(bar);

  var sky = document.createElement('div');
  sky.setAttribute('aria-hidden', 'true');
  sky.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9999';
  x.onclick = function () { bar.remove(); sky.remove(); };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sky.animate) return;
  document.body.appendChild(sky);
  var colors = ['#FFFFFF', '#E5383B', '#D4A5A5'];
  for (var i = 0; i < 40; i++) {
    var s = document.createElement('span');
    s.textContent = i % 5 === 0 ? '\uD83C\uDF84' : '\u2726';
    s.style.cssText = 'position:absolute;top:-30px;left:' + Math.random() * 100 + '%;color:' +
      colors[i % 3] + ';font-size:' + (10 + Math.random() * 14) + 'px';
    sky.appendChild(s);
    s.animate([{ transform: 'translateY(0) rotate(0)' },
               { transform: 'translateY(110vh) rotate(360deg)' }],
      { duration: 1500 + Math.random() * 1500, delay: Math.random() * 1500, fill: 'forwards' });
  }
  setTimeout(function () { sky.remove(); }, 4800);
})();
