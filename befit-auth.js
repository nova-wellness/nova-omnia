/* NOVA WELLNESS — أكواد التفعيل والبوابات (befit-auth.js)
 * ---------------------------------------------------------
 * نفس نظام نوفيا: تجربة ٤٨ ساعة على الجهاز، كود لعميلة واحدة بيتقفل على أول جهاز،
 * وبوابات لكل قسم. السيرفر هو اللي بيحدد الحالة والبوابات؛ الملف ده بيسأل ويعرض.
 *
 * في الصفحة: مفيش أي تغيير مطلوب غير <script src="./befit-auth.js"></script>
 */
(function (g, d) {
  'use strict';

  var API = 'https://novia-codes.omniasoliman086.workers.dev';
  var APP = 'nova-wellness-omnia';
  var DEV_KEY = 'nw.device.id';
  var GATES_KEY = 'nw.gates';
  var BAR_KEY = 'nw.trial.bar.hide';

  /* الأقسام اللي بتتفتح بكود — المفاتيح دي هي نفسها اللي بتتظبط في لوحة نون */
  var GATE_MAP = [
    { sel: '#online', gate: 'followup' }
  ];

  var state = { licensed: false, trial: null, record: null, gates: null, ready: false };

  /* ---------------- الجهاز ---------------- */
  function uuid() {
    try {
      if (g.crypto && g.crypto.randomUUID) return g.crypto.randomUUID();
    } catch (e) {}
    var s = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0, v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
    return s;
  }
  function deviceId() {
    try {
      var v = localStorage.getItem(DEV_KEY);
      if (!v) { v = uuid(); localStorage.setItem(DEV_KEY, v); }
      return v;
    } catch (e) { return 'no-storage'; }
  }
  function deviceLabel() {
    var ua = navigator.userAgent || '';
    if (/iPhone/.test(ua)) return 'iPhone';
    if (/iPad/.test(ua)) return 'iPad';
    if (/Android/.test(ua)) return 'Android';
    if (/Macintosh/.test(ua)) return 'Mac';
    if (/Windows/.test(ua)) return 'Windows';
    return 'Browser';
  }

  /* ---------------- السيرفر ---------------- */
  function post(action, body) {
    return fetch(API + '/api/' + APP + '/' + action, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.json().catch(function () { return { ok: false, error: 'bad_json' }; }); });
  }

  function saveGates(list) {
    if (!Array.isArray(list)) return;
    try { localStorage.setItem(GATES_KEY, JSON.stringify(list.map(String))); } catch (e) {}
    state.gates = list.map(String);
  }
  function readGates() {
    if (state.gates) return state.gates;
    try {
      var v = JSON.parse(localStorage.getItem(GATES_KEY) || 'null');
      if (Array.isArray(v)) { state.gates = v.map(String); return state.gates; }
    } catch (e) {}
    return null;
  }
  function capture(r) {
    if (!r || typeof r !== 'object') return r;
    var found = r.gates || (r.record && r.record.gates) || (r.license && r.license.gates) || (r.trial && r.trial.gates);
    if (Array.isArray(found)) saveGates(found);
    if (typeof r.licensed === 'boolean') state.licensed = r.licensed;
    if (r.record) state.record = r.record;
    if ('trial' in r) state.trial = r.trial;
    return r;
  }

  function check() {
    return post('check', { deviceId: deviceId() }).then(function (r) { return capture(r); });
  }
  function trial() {
    return post('trial', { deviceId: deviceId(), deviceLabel: deviceLabel() }).then(function (r) { return capture(r); });
  }
  function activate(code) {
    return post('activate', { code: String(code || '').trim(), deviceId: deviceId(), deviceLabel: deviceLabel() })
      .then(function (r) { capture(r); return r; });
  }

  /* ---------------- البوابات ---------------- */
  function gatesList() { return readGates(); }
  function has(gate) {
    var list = gatesList();
    if (!list || !list.length) return true;   // مفيش بوابات متعرفة = كل حاجة مفتوحة زي الأول
    return list.indexOf(String(gate)) > -1;
  }

  /* ---------------- واجهة ---------------- */
  var CSS = [
    '.nwbar{position:fixed;inset-inline:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9998;',
    'background:linear-gradient(135deg,#0d3b53,#125a7a);color:#fff;border-radius:16px;padding:11px 13px;',
    'box-shadow:0 10px 26px rgba(8,24,39,.28);display:flex;gap:10px;align-items:center;font-family:inherit;',
    'font-size:13px;line-height:1.6}',
    '.nwbar b{display:block;font-size:13.5px}',
    '.nwbar .nwbtn{margin-inline-start:auto;background:#ffd166;color:#1b2b34;border:0;border-radius:11px;',
    'padding:9px 13px;font-family:inherit;font-weight:800;font-size:13px;cursor:pointer;white-space:nowrap}',
    '.nwbar .nwx{background:transparent;border:0;color:#cfe6f2;font-size:18px;line-height:1;cursor:pointer;padding:4px}',
    '.nwmodal{position:fixed;inset:0;z-index:9999;background:rgba(6,20,30,.62);display:flex;align-items:center;',
    'justify-content:center;padding:18px}',
    '.nwmodal .nwcard{background:#fff;border-radius:20px;padding:20px 18px;width:100%;max-width:360px;',
    'font-family:inherit;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.3)}',
    '.nwmodal h3{margin:0 0 6px;font-size:17px;color:#0d3b53}',
    '.nwmodal p{margin:0 0 14px;font-size:13px;line-height:1.8;color:#4b6473}',
    '.nwmodal input{width:100%;box-sizing:border-box;text-align:center;letter-spacing:2px;font-family:inherit;',
    'font-size:19px;font-weight:800;padding:12px;border-radius:13px;border:1.6px solid #cfe0ea;color:#0d3b53;',
    'text-transform:uppercase}',
    '.nwmodal input.nwbad{border-color:#e2685c;background:#fff6f5}',
    '.nwmodal .nwgo{margin-top:11px;width:100%;background:linear-gradient(135deg,#0d6b8a,#0f9ec2);color:#fff;',
    'border:0;border-radius:13px;padding:13px;font-family:inherit;font-weight:800;font-size:15px;cursor:pointer}',
    '.nwmodal .nwclose{margin-top:9px;background:transparent;border:0;color:#6b8494;font-family:inherit;',
    'font-size:13px;cursor:pointer;padding:6px}',
    '.nwmsg{min-height:18px;margin-top:8px;font-size:12.5px;font-weight:700;color:#c0453a}',
    '.nwlock{margin:10px 0 16px;padding:16px;border-radius:18px;border:1.6px dashed #9dc0d2;background:#f4fbff;',
    'text-align:center;font-family:inherit}',
    '.nwlock b{display:block;color:#0d3b53;font-size:15px;margin-bottom:5px}',
    '.nwlock span{display:block;color:#4b6473;font-size:12.5px;line-height:1.8}',
    '.nwlock button{margin-top:11px;background:#0f9ec2;color:#fff;border:0;border-radius:12px;padding:10px 16px;',
    'font-family:inherit;font-weight:800;font-size:13.5px;cursor:pointer}',
    '.nwline{margin:10px 0 0;font-size:12.5px;line-height:1.9;color:#0d3b53;background:#eef8fd;',
    'border:1px solid #cfe6f2;border-radius:12px;padding:10px 12px}'
  ].join('');

  function injectCss() {
    if (d.getElementById('nw-auth-css')) return;
    var s = d.createElement('style');
    s.id = 'nw-auth-css';
    s.textContent = CSS;
    d.head.appendChild(s);
  }

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var modal = null;
  function openModal(reason) {
    injectCss();
    if (modal) { modal.remove(); modal = null; }
    var wrap = d.createElement('div');
    wrap.className = 'nwmodal';
    wrap.innerHTML = '<div class="nwcard">' +
      '<h3>اكتبي كودك</h3>' +
      '<p>' + (reason || 'الكود بيوصلك من نوفا ويلنس بعد الحجز، وبيتقفل على أول جهاز تفتحيه بيه.') + '</p>' +
      '<input id="nwCodeIn" type="text" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-2345" />' +
      '<div class="nwmsg" id="nwCodeMsg"></div>' +
      '<button class="nwgo" id="nwCodeGo" type="button">افتحي</button>' +
      '<button class="nwclose" id="nwCodeClose" type="button">بعدين</button>' +
      '</div>';
    d.body.appendChild(wrap);
    modal = wrap;
    var inp = d.getElementById('nwCodeIn');
    var msg = d.getElementById('nwCodeMsg');
    var go = d.getElementById('nwCodeGo');
    var close = d.getElementById('nwCodeClose');
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
    function fail(t) { inp.classList.add('nwbad'); msg.textContent = t; }
    function submit() {
      var v = (inp.value || '').trim();
      if (!v) return;
      go.disabled = true; go.textContent = 'بيتحقق…'; msg.textContent = '';
      activate(v).then(function (r) {
        go.disabled = false; go.textContent = 'افتحي';
        if (r && r.ok) {
          closeModal();
          applyGates();
          hideBar();
          try { g.dispatchEvent(new CustomEvent('befit:licensed', { detail: r })); } catch (e) {}
        } else {
          var map = {
            code_used: 'الكود ده اتفعّل على جهاز تاني.',
            code_not_found: 'الكود مش موجود. راجعيه.',
            code_revoked: 'الكود ده ملغي. كلمينا على واتساب.',
            app_not_found: 'مشكلة في السيرفر، جرّبي بعد شوية.'
          };
          fail(map[(r && r.error) || ''] || 'الكود مش مظبوط. جرّبي تاني.');
        }
      }).catch(function () {
        go.disabled = false; go.textContent = 'افتحي';
        fail('مفيش اتصال بالنت. جرّبي تاني.');
      });
    }
    go.addEventListener('click', submit);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    inp.addEventListener('input', function () { inp.classList.remove('nwbad'); msg.textContent = ''; });
    close.addEventListener('click', closeModal);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeModal(); });
  }
  function closeModal() { if (modal) { modal.remove(); modal = null; } }

  var bar = null;
  function hideBar() { if (bar) { bar.remove(); bar = null; } }
  function showBar() {
    if (bar || state.licensed) return;
    try { if (localStorage.getItem(BAR_KEY) === '1') return; } catch (e) {}
    injectCss();
    var el = d.createElement('div');
    el.className = 'nwbar';
    el.innerHTML = '<div><b>التجربة خلصت</b>لو عندك كود من نوفا ويلنس اكتبيه وكل حاجة تفضل مفتوحة على جهازك.</div>' +
      '<button class="nwbtn" type="button" id="nwBarGo">اكتبي الكود</button>' +
      '<button class="nwx" type="button" id="nwBarX" aria-label="إخفاء">×</button>';
    d.body.appendChild(el);
    bar = el;
    d.getElementById('nwBarGo').addEventListener('click', function () { openModal(); });
    d.getElementById('nwBarX').addEventListener('click', function () {
      try { localStorage.setItem(BAR_KEY, '1'); } catch (e) {}
      hideBar();
    });
  }

  /* بوابة لكل قسم: لو البوابة مش مفتوحة، بنحط كارت قفل مكان المحتوى */
  function applyGates() {
    GATE_MAP.forEach(function (item) {
      var sec = d.querySelector(item.sel);
      if (!sec) return;
      var open = has(item.gate);
      var old = sec.querySelector('.nwlock');
      var kids = Array.prototype.filter.call(sec.children, function (c) { return !c.classList.contains('nwlock'); });
      if (open) {
        if (old) old.remove();
        kids.forEach(function (k) { k.style.display = ''; });
        return;
      }
      kids.forEach(function (k) { k.style.display = 'none'; });
      if (old) return;
      var card = d.createElement('div');
      card.className = 'nwlock';
      card.innerHTML = '<b>القسم ده بيفتح بكود</b>' +
        '<span>الكود بيوصلك من نوفا ويلنس بعد الحجز، وبيتقفل على أول جهاز تفتحيه بيه.</span>' +
        '<button type="button">عندك كود؟ اكتبيه</button>';
      card.querySelector('button').addEventListener('click', function () { openModal(); });
      sec.appendChild(card);
    });
  }

  /* سطر توضيحي في قسم الكورسات: ادفعي/اتفقي → كود → افتحي */
  function addSequenceLine() {
    var courses = d.getElementById('courses');
    if (!courses || d.getElementById('nwSeq')) return;
    var p = d.createElement('p');
    p.id = 'nwSeq';
    p.className = 'nwline';
    p.textContent = 'اختاري كورسك وكلّمينا على واتساب، وهنوضحلك كل حاجة عن الكورس والمتابعة قبل ما تحجزي.';
    courses.appendChild(p);
  }

  /* ---------------- التشغيل ---------------- */
  function boot() {
    try { localStorage.removeItem('nw-course-unlock'); } catch (e) {}
    injectCss();
    addSequenceLine();
    check().then(function (r) {
      if (r && r.ok && !r.licensed && !r.trial) return trial();
      return r;
    }).then(function (r) {
      state.ready = true;
      applyGates();
      if (!state.licensed && state.trial && state.trial.expired) showBar();
      try { g.dispatchEvent(new CustomEvent('befit:ready', { detail: state })); } catch (e) {}
    }).catch(function () {
      state.ready = true;
      applyGates();
    });
  }

  g.BefitAuth = {
    api: API, app: APP, deviceId: deviceId,
    check: check, trial: trial, activate: activate,
    openCode: function (reason) { openModal(reason); },
    state: function () { return state; }
  };
  g.BefitGates = {
    list: gatesList,
    has: has,
    refresh: function () { return check().then(function (r) { applyGates(); return gatesList(); }); }
  };

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window, document);
