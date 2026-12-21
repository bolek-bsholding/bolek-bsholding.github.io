(function () {
  "use strict";

  var T = {
    ru: {
      title: "Приз получит каждый",
      lead: "Купили кофе в Bolek в стаканчике с QR-кодом? Заполните бланк — свет загорится в вашем окне, а в нём будет приз.",
      prizes_title: "Призы",
      p_gift: "Брендированный подарок от BS Holding",
      p_vacuum: "Пылесос",
      p_alisa: "Умная колонка «Алиса»",
      limited: "Количество призов ограничено.",
      form_title: "Бланк участника",
      go: "Заполнить бланк",
      f_name: "Имя",
      f_phone: "Номер телефона",
      f_age: "Возраст",
      f_plan: "Актуальна ли покупка квартиры в ближайшие годы?",
      plan_1y: "В ближайший год",
      plan_23: "В ближайшие 2–3 года",
      plan_no: "Неактуально",
      consent: "Согласен(на) на обработку персональных данных и звонок от отдела продаж BS Holding, принимаю",
      consent_rules: "правила акции",
      submit: "Узнать приз",
      sending: "Ищем ваше окно…",
      your_prize: "Ваш приз",
      received: "Получен",
      until: "Забрать до",
      how: "Покажите этот экран в отделе продаж BS Holding и назовите номер телефона из бланка.",
      need_id: "Для получения приза нужно удостоверение личности.",
      where_title: "Где забрать приз",
      addr: "Отдел продаж ЖК Easton<br>Усть-Каменогорск, ул. Есенберлина, 38/3А",
      where_text: "В течение 7 дней с даты участия, в рабочее время.",
      route: "Маршрут в 2ГИС",
      rules_title: "Правила акции",
      e_name: "Введите имя.",
      e_phone: "Введите номер полностью: +7 и 10 цифр.",
      e_phone_kz: "Нужен казахстанский мобильный номер: +7 7XX …",
      e_invalid: "Проверьте данные в бланке и попробуйте ещё раз.",
      e_age: "Введите возраст числом.",
      e_plan: "Выберите один вариант про покупку квартиры.",
      e_consent: "Отметьте согласие на обработку данных.",
      e_underage: "Акция для участников от 21 года.",
      e_phone_used: "Этот номер уже участвовал в акции. Один номер — один приз.",
      e_rate: "Слишком много попыток. Попробуйте через 10 минут.",
      e_network: "Не удалось отправить бланк. Проверьте интернет и нажмите «Узнать приз» ещё раз.",
      e_server: "Сервер не ответил. Попробуйте ещё раз через минуту.",
      fund_over: "Призы закончились. Спасибо, что были с нами!",
      f_code: "Код со стаканчика (5 цифр от баристы)",
      e_code: "Введите 5 цифр, которые бариста написал на стаканчике.",
      token_bad: "Код не найден или устарел. Проверьте цифры на стаканчике.",
      token_used: "Этот код уже использован. Один кофе — один приз.",
      e_device: "С этого телефона уже участвовали в акции.",
      soon: "Акция скоро начнётся. Сохраните стаканчик — QR-код заработает в ближайшие дни.",
      demo: "Демо: призы не настоящие"
    },
    kk: {
      title: "Әр қатысушыға сыйлық",
      lead: "Bolek кофеханасынан QR-коды бар стақанда кофе алдыңыз ба? Бланкті толтырыңыз — сіздің терезеңізде жарық жанады, ал онда сыйлық болады.",
      prizes_title: "Сыйлықтар",
      p_gift: "BS Holding-тен брендтелген сыйлық",
      p_vacuum: "Шаңсорғыш",
      p_alisa: "«Алиса» ақылды колонкасы",
      limited: "Сыйлықтар саны шектеулі.",
      form_title: "Қатысушы бланкі",
      go: "Бланкті толтыру",
      f_name: "Атыңыз",
      f_phone: "Телефон нөміріңіз",
      f_age: "Жасыңыз",
      f_plan: "Жақын жылдары пәтер сатып алу өзекті ме?",
      plan_1y: "Жақын бір жылда",
      plan_23: "Жақын 2–3 жылда",
      plan_no: "Өзекті емес",
      consent: "Дербес деректерімнің өңделуіне және BS Holding сату бөлімінің хабарласуына келісемін және",
      consent_rules: "акция ережелерін қабылдаймын",
      submit: "Сыйлықты білу",
      sending: "Терезеңізді іздеп жатырмыз…",
      your_prize: "Сіздің сыйлығыңыз",
      received: "Алынған уақыты",
      until: "Алу мерзімі",
      how: "Осы экранды BS Holding сату бөлімінде көрсетіп, бланктегі телефон нөміріңізді айтыңыз.",
      need_id: "Сыйлықты алу үшін жеке куәлік қажет.",
      where_title: "Сыйлықты қайдан алуға болады",
      addr: "Easton ТК сату бөлімі<br>Өскемен қ., Есенберлин к-сі, 38/3А",
      where_text: "Қатысқан күннен бастап 7 күн ішінде, жұмыс уақытында.",
      route: "2ГИС-те бағыт",
      rules_title: "Акция ережелері",
      e_name: "Атыңызды жазыңыз.",
      e_phone: "Нөмірді толық жазыңыз: +7 және 10 сан.",
      e_phone_kz: "Қазақстандық ұялы нөмір қажет: +7 7XX …",
      e_invalid: "Бланктегі деректерді тексеріп, қайталаңыз.",
      e_age: "Жасыңызды санмен жазыңыз.",
      e_plan: "Пәтер сатып алу туралы бір нұсқаны таңдаңыз.",
      e_consent: "Деректерді өңдеуге келісімді белгілеңіз.",
      e_underage: "Акция 21 жасқа толған қатысушыларға арналған.",
      e_phone_used: "Бұл нөмір акцияға қатысып қойған. Бір нөмірге — бір сыйлық.",
      e_rate: "Әрекет тым көп. 10 минуттан кейін қайталаңыз.",
      e_network: "Бланк жіберілмеді. Интернетті тексеріп, «Сыйлықты білу» батырмасын қайта басыңыз.",
      e_server: "Сервер жауап бермеді. Бір минуттан кейін қайталаңыз.",
      fund_over: "Сыйлықтар таусылды. Бізбен болғаныңызға рақмет!",
      f_code: "Стақандағы код (баристадан 5 сан)",
      e_code: "Бариста стақанға жазған 5 санды енгізіңіз.",
      token_bad: "Код табылмады немесе ескірген. Стақандағы сандарды тексеріңіз.",
      token_used: "Бұл код пайдаланылған. Бір кофеге — бір сыйлық.",
      e_device: "Бұл телефоннан акцияға қатысып қойған.",
      soon: "Акция жақында басталады. Стақанды сақтап қойыңыз — QR-код жақын күндері іске қосылады.",
      demo: "Демо: сыйлықтар шынайы емес"
    }
  };

  var PRIZE_KEY = { gift: "p_gift", vacuum: "p_vacuum", alisa: "p_alisa" };

  var $ = function (s) { return document.querySelector(s); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var apiUrl = (window.CONFIG && window.CONFIG.API_URL || "").replace(/\/$/, "");
  var isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  // для проверки на компьютере: http://localhost:5190/?api=http://localhost:8790
  var apiParam = new URLSearchParams(location.search).get("api");
  if (isLocal && apiParam) apiUrl = apiParam.replace(/\/$/, "");
  // ?demo в адресе — показ клиенту: призы считаются в браузере, на сервер ничего не уходит
  var isDemo = /[?&]demo\b/.test(location.search) || (!apiUrl && isLocal);
  if (isDemo) apiUrl = "";
  var needCode = false; // сервер просит одноразовый код покупки

  /* ---------- язык ---------- */
  var lang = store.get("bs_lang") || (/^kk/i.test(navigator.language) ? "kk" : "ru");
  var noticeKey = null;
  var lastResult = null;

  function t(k) { return (T[lang] && T[lang][k]) || T.ru[k] || ""; }

  function applyLang() {
    document.documentElement.lang = lang === "kk" ? "kk" : "ru";
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var k = el.getAttribute("data-t"), v = t(k);
      if (k === "addr") el.innerHTML = v; else el.textContent = v;
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    renderRules();
    if (lastResult) fillResult(lastResult);
    if (noticeKey) $("#notice-text").textContent = t(noticeKey);
    var err = $("#form-error");
    if (!err.hidden && err.dataset.key) err.textContent = t(err.dataset.key);
    if (btn.disabled) btn.textContent = t("sending");
    var badge = $("#demo-badge");
    if (badge) badge.textContent = t("demo");
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      store.set("bs_lang", lang);
      applyLang();
    });
  });

  function renderRules() {
    var list = $("#rules-list");
    var rules = (window.RULES && window.RULES[lang]) || [];
    list.innerHTML = "";
    rules.forEach(function (r) {
      var li = document.createElement("li");
      var m = r.match(/^([^.]+)\.\s*([\s\S]*)$/); // «Заголовок. Текст»
      if (m && m[1].length < 40) {
        var b = document.createElement("b"); b.textContent = m[1] + ". ";
        li.appendChild(b); li.appendChild(document.createTextNode(m[2]));
      } else li.textContent = r;
      list.appendChild(li);
    });
  }

  /* ---------- фасад: окна, свет, поиск «вашего окна» ---------- */
  var facade = $("#facade");
  var COLS = 7, FLOORS = 8;
  var windows = [];

  // случайность с зерном: у каждого посетителя свой стабильный рисунок света
  var seed = 0;
  (store.get("bs_device") || "bs").split("").forEach(function (c) { seed = (seed * 31 + c.charCodeAt(0)) >>> 0; });
  function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }

  function buildFacade() {
    facade.style.setProperty("--cols", COLS);
    for (var f = 0; f < FLOORS; f++) {
      for (var c = 0; c < COLS; c++) {
        var w = document.createElement("span");
        var r = rnd();
        w.className = "win" + (r < 0.3 ? " lit" : r < 0.35 ? " tv" : r < 0.46 ? " dim" : "");
        // окна загораются снизу вверх, как вечером
        w.style.setProperty("--d", ((FLOORS - f) * 0.11 + rnd() * 0.5).toFixed(2) + "s");
        facade.appendChild(w);
        windows.push(w);
      }
      if (f < FLOORS - 1) {
        var s = document.createElement("span"); s.className = "slab"; facade.appendChild(s);
      }
    }
  }

  // звёздное небо (рисуется один раз)
  function drawStars() {
    var c = $("#stars"); if (!c || !c.getContext) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    c.width = w * dpr; c.height = h * dpr;
    var x = c.getContext("2d"); x.scale(dpr, dpr); x.fillStyle = "#F3E9D2";
    var n = Math.round(w * h / 3800);
    for (var i = 0; i < n; i++) {
      x.globalAlpha = 0.15 + Math.random() * 0.65;
      x.beginPath();
      x.arc(Math.random() * w, Math.pow(Math.random(), 1.5) * h, Math.random() * 1.1 + 0.2, 0, 7);
      x.fill();
    }
  }

  // параллакс: горы и текст уходят медленнее страницы
  function parallax() {
    if (reduceMotion) return;
    var far = $(".ridge-far"), near = $(".ridge-near"), txt = $(".hero-text"), busy = false;
    function upd() {
      var y = Math.min(window.scrollY, window.innerHeight * 1.2);
      far.style.transform = "translateY(" + (y * 0.32).toFixed(1) + "px)";
      near.style.transform = "translateY(" + (y * 0.18).toFixed(1) + "px)";
      txt.style.transform = "translateY(" + (y * 0.22).toFixed(1) + "px)";
      txt.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.75)).toFixed(3);
      busy = false;
    }
    window.addEventListener("scroll", function () { if (!busy) { busy = true; requestAnimationFrame(upd); } }, { passive: true });
  }


  // окно приза: в нижней половине дома, чтобы его было видно рядом с биркой
  function pickWindow(code) {
    var h = 0;
    String(code || "").split("").forEach(function (ch) { h = (h * 33 + ch.charCodeAt(0)) >>> 0; });
    var start = Math.floor(windows.length * 0.35);
    return start + (h % (windows.length - start));
  }

  function markMine(i) {
    windows.forEach(function (w) { w.classList.remove("scan", "mine"); });
    windows[i].classList.add("mine");
  }

  // свет пробегает по окнам и замедляется, пока не остановится на «вашем»
  function scanTo(target) {
    return new Promise(function (resolve) {
      if (reduceMotion) { markMine(target); return resolve(); }
      var steps = 26, i = 0, prev = null;
      (function step() {
        if (prev) prev.classList.remove("scan");
        if (i >= steps) { markMine(target); return setTimeout(resolve, 450); }
        var idx = i === steps - 1 ? target : Math.floor(rnd() * windows.length);
        prev = windows[idx];
        prev.classList.add("scan");
        var p = i / steps;
        i++;
        setTimeout(step, 55 + 380 * p * p * p);
      })();
    });
  }

  /* ---------- телефон: маска +7 (___) ___-__-__ ---------- */
  var phone = $("#f-phone");
  function phoneDigits(v) {
    // В Казахстане номер после +7 всегда начинается с 7 (700…, 747…, 7232…),
    // поэтому «8» или лишняя «7» в начале — это код страны, который человек набрал сам.
    var d = v.replace(/\D/g, "");
    if (d[0] === "8") d = "7" + d.slice(1);
    if (d && d[0] !== "7") d = "7" + d;
    if (d.slice(0, 2) === "78") d = "7" + d.slice(2);
    if (d.length > 11 && d.slice(0, 2) === "77") d = "7" + d.slice(2);
    return d.slice(0, 11);
  }
  function formatPhone(d) {
    var s = d.slice(1), out = "+7";
    if (s.length) out += " (" + s.slice(0, 3);
    if (s.length >= 3) out += ")";
    if (s.length > 3) out += " " + s.slice(3, 6);
    if (s.length > 6) out += "-" + s.slice(6, 8);
    if (s.length > 8) out += "-" + s.slice(8, 10);
    return out;
  }
  phone.addEventListener("input", function () {
    var d = phoneDigits(phone.value);
    phone.value = d ? formatPhone(d) : "";
  });
  phone.addEventListener("focus", function () { if (!phone.value) phone.value = "+7 ("; });
  phone.addEventListener("blur", function () { if (phoneDigits(phone.value).length <= 1) phone.value = ""; });

  /* ---------- устройство ---------- */
  var device = store.get("bs_device");
  if (!device) {
    device = Array.from(crypto.getRandomValues(new Uint8Array(12)), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    store.set("bs_device", device);
  }

  /* ---------- бланк ---------- */
  var form = $("#form"), btn = $("#submit"), errBox = $("#form-error");

  function showError(key) {
    errBox.dataset.key = key;
    errBox.textContent = t(key);
    errBox.hidden = false;
  }
  function clearError() { errBox.hidden = true; errBox.dataset.key = ""; }
  function markInvalid(el, bad) { el.setAttribute("aria-invalid", bad ? "true" : "false"); }

  function validate() {
    var name = $("#f-name"), age = $("#f-age"), plan = form.querySelector("input[name=plan]:checked"), consent = $("#f-consent");
    var d = phoneDigits(phone.value);
    var a = parseInt(age.value, 10);
    markInvalid(name, !name.value.trim());
    markInvalid(phone, d.length !== 11 || d[1] !== "7");
    markInvalid(age, !(a > 0 && a < 121));
    if (!name.value.trim()) { name.focus(); return "e_name"; }
    if (d.length !== 11) { phone.focus(); return "e_phone"; }
    if (d[1] !== "7") { phone.focus(); return "e_phone_kz"; }
    if (!(a > 0 && a < 121)) { age.focus(); return "e_age"; }
    if (a < 21) { age.focus(); return "e_underage"; }
    markInvalid($("#f-code"), needCode && codeDigits().length !== 5);
    if (needCode && codeDigits().length !== 5) { $("#f-code").focus(); return "e_code"; }
    if (!plan) { form.querySelector("input[name=plan]").focus(); return "e_plan"; }
    if (!consent.checked) { consent.focus(); return "e_consent"; }
    return null;
  }

  function codeDigits() { return $("#f-code").value.replace(/\D/g, "").slice(0, 5); }
  function requireCode() { needCode = true; $("#code-field").hidden = false; }
  $("#f-code").addEventListener("input", function () { this.value = codeDigits(); });

  function resetButton() { btn.disabled = false; btn.textContent = t("submit"); }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (btn.disabled) return;
    clearError();
    var bad = validate();
    if (bad) { showError(bad); return; }
    var data = {
      name: $("#f-name").value.trim(),
      phone: phoneDigits(phone.value),
      age: parseInt($("#f-age").value, 10),
      plan: form.querySelector("input[name=plan]:checked").value,
      consent: true,
      website: $("#f-website").value,
      device: device,
      k: codeDigits(),
      lang: lang
    };
    btn.disabled = true;
    btn.textContent = t("sending");
    request(data).then(function (res) {
      if (res.error) {
        resetButton();
        if (res.error === "fund_over") return showNotice("fund_over");
        var map = { underage: "e_underage", phone_used: "e_phone_used", rate_limited: "e_rate", invalid: "e_invalid", device_used: "e_device", token_bad: "token_bad", token_used: "token_used" };
        if (/^token_/.test(res.error)) { requireCode(); markInvalid($("#f-code"), true); $("#f-code").focus(); }
        return showError(map[res.error] || "e_server");
      }
      if (!isDemo) store.set("bs_result", JSON.stringify(res));
      var house = $(".house");
      var r = house.getBoundingClientRect();
      var top = Math.max(0, r.bottom + window.scrollY - window.innerHeight + 24);
      if (r.height > window.innerHeight) top = r.top + window.scrollY - 8;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      var hero = $("#hero");
      setTimeout(function () {
        hero.classList.add("scanning");
        scanTo(pickWindow(res.code)).then(function () { hero.classList.remove("scanning"); showResult(res, true); });
      }, reduceMotion ? 0 : 500);
    }).catch(function () {
      resetButton();
      showError("e_network");
    });
  });

  function request(data) {
    if (isDemo) return demoRequest(data);
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 15000);
    return fetch(apiUrl + "/api/enter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: ctrl.signal
    }).then(function (r) {
      clearTimeout(timer);
      return r.json().catch(function () { return { error: "server" }; });
    });
  }

  /* демо: та же очередь, что на сервере (каждый 100-й «Алиса», каждый 50-й пылесос), счётчик в браузере */
  function demoRequest(data) {
    return new Promise(function (resolve) {
      setTimeout(function () {
        var used = JSON.parse(store.get("bs_demo_phones") || "{}");
        var n = parseInt(store.get("bs_demo_n") || "0", 10) + 1;
        store.set("bs_demo_n", String(n));
        var prize = "gift";
        if (n % 100 === 0) prize = "alisa"; else if (n % 50 === 25) prize = "vacuum";
        used[data.phone] = 1;
        store.set("bs_demo_phones", JSON.stringify(used));
        var now = new Date();
        resolve({ prize: prize, code: randomCode(), created_at: now.toISOString(), until: new Date(now.getTime() + 7 * 864e5).toISOString() });
      }, 500);
    });
  }
  function randomCode() {
    var abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "";
    crypto.getRandomValues(new Uint8Array(4)).forEach(function (b) { s += abc[b % abc.length]; });
    return "BS-" + s;
  }

  /* ---------- бирка с призом ---------- */
  function pad(n) { return String(n).padStart(2, "0"); }
  function fmtDate(d) { return pad(d.getDate()) + "." + pad(d.getMonth() + 1) + "." + d.getFullYear(); }
  function fmtTime(d) { return pad(d.getDate()) + "." + pad(d.getMonth() + 1) + ", " + pad(d.getHours()) + ":" + pad(d.getMinutes()); }

  function fillResult(res) {
    $("#r-prize").textContent = t(PRIZE_KEY[res.prize]);
    $("#r-code").textContent = res.code;
    $("#r-time").textContent = fmtTime(new Date(res.created_at));
    $("#r-until").textContent = fmtDate(new Date(res.until));
    $("#r-id").hidden = res.prize === "gift";
  }

  function showResult(res, scroll) {
    lastResult = res;
    fillResult(res);
    $("#sheet").hidden = true;
    $("#result").hidden = false;
    markMine(pickWindow(res.code));
    if (scroll) {
      var r = $("#result");
      window.scrollTo({ top: r.getBoundingClientRect().top + window.scrollY - 120, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  function showNotice(key) {
    noticeKey = key;
    form.hidden = true;
    $("#notice-text").textContent = t(key);
    $("#notice").hidden = false;
  }

  /* ---------- старт ---------- */
  buildFacade();
  drawStars();
  parallax();
  applyLang();
  if (isDemo) {
    requireCode();
    var badge = document.createElement("div");
    badge.id = "demo-badge";
    badge.textContent = t("demo");
    badge.style.cssText = "position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));background:#9E3B22;color:#fff;font:600 13px/1 'Golos Text',sans-serif;padding:8px 12px;border-radius:2px;z-index:5";
    document.body.appendChild(badge);
  }
  var saved = null;
  if (!isDemo) try { saved = JSON.parse(store.get("bs_result") || "null"); } catch (e) {}
  if (saved && saved.prize) showResult(saved, false);
  else if (!apiUrl && !isDemo) showNotice("soon");
  else if (apiUrl) {
    // призы закончились — сразу говорим об этом, а не после заполнения бланка
    fetch(apiUrl + "/api/status").then(function (r) { return r.json(); }).then(function (s) {
      if (s && s.open === false) showNotice("fund_over");
      else if (s && s.code) requireCode();
    }).catch(function () {});
  }
})();
