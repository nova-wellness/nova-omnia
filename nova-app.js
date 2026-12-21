/* Nova Wellness — app shell (nova-app.js)
   Turns the existing Nova page into an app: a home of coloured cards,
   one screen per section, and a bottom tab bar. The sections themselves,
   their markup and their scripts stay exactly as they are. */
(function () {
  'use strict';
  var D = document;

  var MAP = {
    courses: 'courses', 'courses-sec': 'courses',
    diets: 'diets', track: 'track', fit: 'fit', water: 'water',
    pcos: 'pcos', fibro: 'fibro', 'fibro-follow': 'fibro',
    insulin: 'insulin', sleep: 'sleep', anemia: 'anemia', calm: 'calm',
    aware: 'aware', features: 'aware', usage: 'usage', online: 'online', how: 'online',
    games: 'games', adhkar: 'adhkar', tasbeeh: 'tasbeeh', booking: 'booking',
    delivery: 'info', pay: 'info', contact: 'info', faq: 'info'
  };

  var TITLES = {
    courses: 'الكورسات والباقات', diets: 'الأنظمة الغذائية', track: 'متابعاتي اليومية',
    fit: 'الرياضة والتمارين', water: 'حاسبة الماء', pcos: 'تكيس المبايض',
    fibro: 'الفايبروميالجيا', insulin: 'مقاومة الأنسولين', sleep: 'النوم والأرق',
    anemia: 'نقص الحديد', calm: 'القلق والهدوء', aware: 'التوعية',
    usage: 'طريقة استخدام الكورس', online: 'حجز المتابعات', games: 'العب وخد خصم',
    adhkar: 'الأذكار والأدعية', tasbeeh: 'المسبحة الإلكترونية', booking: 'استمارة الحجز',
    info: 'الأسعار والتواصل', account: 'حسابي'
  };

  var HIDE = ['instSheet', 'sheet', 'done', 'picks', 'uLight', 'benmsg', 'mpeek'];
  var OLD_HOME = ['top', 'tiles', 'services', 'ihero', 'offer', 'slogan', 'inst-top'];

  var ICON = {
    lock: '<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    box: '<path d="M12 3 3 7.5v9L12 21l9-4.5v-9z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
    leaf: '<path d="M20 4C9 4 4 9 4 16c0 2 1 4 1 4s2-9 15-12"/><path d="M5 20c3-6 8-9 12-10"/>',
    check: '<rect x="3.5" y="4.5" width="17" height="16" rx="3"/><path d="M8 3v3M16 3v3M3.5 10h17"/><path d="m8.5 15 2 2 4-4"/>',
    run: '<circle cx="15" cy="5" r="2"/><path d="M9 20l2-5-3-2 1-4 4 2 3 1"/><path d="M4 13h3"/>',
    drop: '<path d="M12 3.5s5 5.6 5 9a5 5 0 0 1-10 0c0-3.4 5-9 5-9z"/>',
    flower: '<path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/>',
    heart: '<path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5z"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5A1.5 1.5 0 0 0 20 18.5z"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4 9 9 0 0 1-3.7-.8L3 21l1.9-5.3a8.2 8.2 0 0 1-1-4A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z"/>',
    game: '<path d="M7 4h10v3a5 5 0 0 1-10 0z"/><path d="M12 12v5M8 20h8"/>',
    star: '<path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z"/>',
    beads: '<path d="M12 3.5s5 5.6 5 9a5 5 0 0 1-10 0c0-3.4 5-9 5-9z"/>',
    form: '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.2"/>',
    home: '<path d="M4 11 12 4l8 7"/><path d="M6.5 9.6V20h11V9.6"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4"/>',
    wa: '<path d="M12 21a9 9 0 1 0-7.6-4.2L3 21l4.3-1.2A9 9 0 0 0 12 21z"/><path d="M8.7 9.4c.3 2 2 3.7 4 4l1.2-1.2 1.6.9c-.2.9-.9 1.4-1.8 1.4-2.6 0-4.9-2.3-4.9-4.9 0-.9.5-1.6 1.4-1.8l.9 1.6z"/>',
    arrow: '<path d="M9 6l6 6-6 6"/>',
    down: '<path d="M12 3v11m0 0-4-4m4 4 4-4M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"/>'
  };

  var CARDS = [
    { s: 'members', t: 'متابعتك مع د. أمنية', d: 'سمنة أو نحافة · ٣٠ يوم متابعة', c: 'c-navy', i: 'lock', wide: true, href: './members.html' },
    { s: 'courses', t: 'الكورسات والباقات', d: '٤ كورسات مع متابعة', c: 'c-gold', i: 'box' },
    { s: 'diets', t: 'الأنظمة الغذائية', d: 'نماذج يوم كامل', c: 'c-leaf', i: 'leaf' },
    { s: 'track', t: 'متابعاتي اليومية', d: 'ماء وخطوات ونوم وستريك', c: 'c-sky', i: 'check' },
    { s: 'fit', t: 'الرياضة والتمارين', d: 'حركة تناسب يومك', c: 'c-teal', i: 'run' },
    { s: 'water', t: 'حاسبة الماء', d: 'احسبي احتياجك في ثانية', c: 'c-sky', i: 'drop' },
    { s: 'pcos', t: 'تكيس المبايض', d: 'الأعراض واللي بيساعد', c: 'c-rose', i: 'flower' },
    { s: 'fibro', t: 'الفايبروميالجيا', d: 'القلق والأعراض والأكل', c: 'c-lilac', i: 'heart' },
    { s: 'insulin', t: 'مقاومة الأنسولين', d: 'الأعراض واللي بيساعد', c: 'c-amber', i: 'drop' },
    { s: 'sleep', t: 'النوم والأرق', d: 'كام ساعة وروتين قبل النوم', c: 'c-slate', i: 'moon' },
    { s: 'anemia', t: 'نقص الحديد', d: 'الأكل وحبوب الحديد', c: 'c-rose', i: 'drop' },
    { s: 'calm', t: 'القلق والهدوء', d: '٥ خطوات وقت النوبة', c: 'c-teal', i: 'leaf' },
    { s: 'aware', t: 'التوعية', d: 'معلومات عامة موثوقة', c: 'c-sand', i: 'book' },
    { s: 'usage', t: 'طريقة استخدام الكورس', d: 'ابدئي صح من أول يوم', c: 'c-slate', i: 'book' },
    { s: 'online', t: 'حجز المتابعات', d: 'خطوات الحجز أونلاين', c: 'c-navy', i: 'chat' },
    { s: 'games', t: 'العب وخد خصم', d: 'ألعاب ذكاء وكود خصم', c: 'c-lilac', i: 'game' },
    { s: 'adhkar', t: 'الأذكار والأدعية', d: 'أدعية ومسحة إلكترونية', c: 'c-gold', i: 'star' },
    { s: 'tasbeeh', t: 'المسبحة الإلكترونية', d: '٥ ألوان وعدّاد لمس', c: 'c-teal', i: 'beads' },
    { s: 'booking', t: 'استمارة الحجز', d: 'اختاري كورسك وابعتيها', c: 'c-leaf', i: 'form' },
    { s: 'info', t: 'الأسعار والتواصل', d: 'الدفع والتوصيل والأسئلة', c: 'c-sand', i: 'info' }
  ];

  var TABS = [
    ['home', 'الرئيسية', 'home'], ['courses', 'كورساتي', 'box'],
    ['track', 'متابعاتي', 'check'], ['diets', 'الأنظمة', 'leaf'], ['account', 'حسابي', 'user']
  ];

  function svg(name, cls) {
    return '<svg viewBox="0 0 24 24" class="' + (cls || '') + '">' + (ICON[name] || ICON.info) + '</svg>';
  }

  function cardHtml(c) {
    var inner = '<span class="ic">' + svg(c.i) + '</span>' +
      '<span class="txt"><b>' + c.t + '</b><small>' + c.d + '</small></span>' +
      '<span class="go">افتحي' + svg('arrow') + '</span>';
    if (c.href) return '<a class="ns-card ' + c.c + (c.wide ? ' wide' : '') + '" href="' + c.href + '">' + inner + '</a>';
    return '<button type="button" class="ns-card ' + c.c + (c.wide ? ' wide' : '') + '" data-ns-go="' + c.s + '">' + inner + '</button>';
  }

  function buildHome() {
    var grid = CARDS.map(cardHtml).join('');
    var el = D.createElement('div');
    el.className = 'ns-home';
    el.innerHTML =
      '<div class="ns-hero">' +
        '<div class="ns-hero-k">NOVA WELLNESS</div>' +
        '<h1>كل حاجة عن صحتك<br>في مكان واحد</h1>' +
        '<p>متابعتك مع د. أمنية، وأنظمتك، وتمارينك، وصفحات التوعية — كله جوه التطبيق.</p>' +
        '<div class="ns-hero-cta">' +
          '<a class="pri" href="./members.html">' + svg('lock') + 'متابعتك مع د. أمنية</a>' +
          '<a class="sec" href="https://wa.me/201060713242" target="_blank" rel="noopener">' + svg('wa') + 'كلّميني على واتساب</a>' +
        '</div>' +
      '</div>' +
      '<div class="ns-sec-title"><h2>الأقسام</h2><span>اختاري اللي محتاجاه</span></div>' +
      '<div class="ns-grid">' + grid + '</div>' +
      '<div class="ns-trust"><span>متابعة شخصية مع د. أمنية</span><span>نظام على مقاس حالتك</span>' +
        '<span>دعم واتساب طول المتابعة</span><span>أي كورس معاه متابعة مجانًا</span></div>';
    return el;
  }

  function buildTabs() {
    var el = D.createElement('nav');
    el.className = 'ns-tabs';
    el.setAttribute('aria-label', 'تنقل التطبيق');
    el.innerHTML = TABS.map(function (t) {
      return '<button type="button" class="ns-tab" data-ns-go="' + t[0] + '">' +
        '<span class="pill">' + svg(t[2]) + '</span><span>' + t[1] + '</span></button>';
    }).join('');
    return el;
  }

  function init() {
    var wrap = D.querySelector('.wrap');
    if (!wrap) return;
    D.body.classList.add('nova-shell');

    var nodes = [].slice.call(wrap.children).filter(function (n) {
      return ['SCRIPT', 'STYLE', 'LINK', 'HEADER'].indexOf(n.tagName) < 0;
    });

    var groups = {}, last = null;
    nodes.forEach(function (n, i) {
      var id = n.id || '';
      if (HIDE.indexOf(id) >= 0 || OLD_HOME.indexOf(id) >= 0 ||
          n.classList.contains('trust') || n.classList.contains('ihero') ||
          n.classList.contains('offer') || n.classList.contains('slogan') ||
          n.classList.contains('inst-top')) {
        n.classList.add('ns-hidden');
        return;
      }
      var sid = MAP[id] || null;
      if (!sid && n.classList.contains('foot')) sid = 'account';
      if (!sid && !id) {
        var nxt = null;
        for (var j = i + 1; j < nodes.length; j++) { if (MAP[nodes[j].id]) { nxt = MAP[nodes[j].id]; break; } }
        sid = nxt || last;
      }
      if (!sid) { n.classList.add('ns-hidden'); return; }
      (groups[sid] = groups[sid] || []).push(n);
      last = sid;
    });

    var screens = D.createElement('div');
    screens.id = 'nsScreens';
    Object.keys(groups).forEach(function (sid) {
      var s = D.createElement('section');
      s.className = 'ns-screen';
      s.setAttribute('data-s', sid);
      var head = D.createElement('div');
      head.className = 'ns-shead';
      head.innerHTML = '<button class="ns-back" type="button" data-ns-go="home">' +
        '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg><span>رجوع</span></button>' +
        '<h2>' + (TITLES[sid] || '') + '</h2>';
      s.appendChild(head);
      groups[sid].forEach(function (n) { s.appendChild(n); });
      screens.appendChild(s);
    });

    var acc = D.querySelector('.ns-screen[data-s="account"]');
    if (acc) {
      var extra = D.createElement('div');
      extra.innerHTML = '<div class="ns-grid" style="margin-bottom:12px">' +
        '<a class="ns-card c-navy wide" href="./install.html"><span class="ic">' + svg('check') + '</span>' +
          '<span class="txt"><b>ثبّتي التطبيق على موبايلك</b><small>أيقونة على شاشتك تفتح في ثانية</small></span>' +
          '<span class="go">تثبيت' + svg('arrow') + '</span></a>' +
        '<a class="ns-card c-leaf wide" href="https://wa.me/201060713242" target="_blank" rel="noopener"><span class="ic">' + svg('wa') + '</span>' +
          '<span class="txt"><b>كلّمي د. أمنية على واتساب</b><small>أسئلة، حجز، أو متابعة</small></span>' +
          '<span class="go">واتساب' + svg('arrow') + '</span></a>' +
        '</div>';
      acc.insertBefore(extra, acc.children[1] || null);
    }

    var bar = D.createElement('div');
    bar.className = 'ns-bar';
    bar.innerHTML = '<span class="ns-mark">ن</span>' +
      '<span class="ns-brand"><b>NOVA WELLNESS</b><span>نوفا ويلنس · د. أمنية</span></span>' +
      '<span class="ns-bar-act"><a class="ns-ico-btn" href="./install.html" aria-label="تثبيت التطبيق">' + svg('down') + '</a></span>';
    wrap.insertBefore(bar, wrap.firstChild);

    var home = buildHome();
    wrap.insertBefore(home, bar.nextSibling);
    wrap.appendChild(screens);
    D.body.appendChild(buildTabs());

    function open(sid) {
      if (!sid || sid === 'home') {
        D.body.classList.remove('ns-on-screen');
        [].forEach.call(D.querySelectorAll('.ns-screen'), function (s) { s.classList.remove('is-on'); });
        setTab('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      var target = D.querySelector('.ns-screen[data-s="' + sid + '"]');
      if (!target) return;
      D.body.classList.add('ns-on-screen');
      [].forEach.call(D.querySelectorAll('.ns-screen'), function (s) { s.classList.remove('is-on'); });
      target.classList.add('is-on');
      setTab(sid);
      window.scrollTo({ top: 0 });
    }

    function setTab(sid) {
      var active = sid;
      if (['home', 'courses', 'track', 'diets', 'account'].indexOf(sid) < 0) {
        active = (sid === 'info' || sid === 'booking') ? 'account' : '';
      }
      [].forEach.call(D.querySelectorAll('.ns-tab'), function (t) {
        t.classList.toggle('on', t.getAttribute('data-ns-go') === active);
      });
    }

    D.addEventListener('click', function (ev) {
      var t = ev.target.closest ? ev.target.closest('[data-ns-go]') : null;
      if (t) {
        ev.preventDefault();
        open(t.getAttribute('data-ns-go'));
        return;
      }
      var a = ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
      if (a && D.body.classList.contains('nova-shell')) {
        var id = a.getAttribute('href').slice(1);
        if (MAP[id] || id === 'top' || id === 'tiles') {
          ev.preventDefault();
          open(MAP[id] || 'home');
        }
      }
    }, true);

    var start = (location.hash || '').replace('#', '');
    if (start && MAP[start]) open(MAP[start]);

    // the install sheet is asked for from "حسابي", not pushed over the home
    var sheet = D.getElementById('instSheet');
    if (sheet) sheet.hidden = true;
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init);
  else init();
})();
