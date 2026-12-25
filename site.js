(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia("(prefers-reduced-motion: reduce)");
  var small = matchMedia("(max-width: 760px)");
  $("#year").textContent = new Date().getFullYear();

  /* Bildirim */
  var toast = $(".toast"), toastTimer;
  function say(msg) {
    toast.textContent = msg;
    if (toast.showPopover) { try { toast.hidePopover(); } catch (e) {} toast.showPopover(); }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { if (toast.hidePopover) toast.hidePopover(); }, 2600);
  }

  /* Mağaza düğmeleri: bağlantılar config.js içinde */
  var links = window.STORE_LINKS || {};
  $$(".stores").forEach(function (list) {
    var game = links[list.dataset.game] || {};
    $$(".store", list).forEach(function (btn) {
      var url = (game[btn.dataset.store] || "").trim();
      if (url) { btn.href = url; btn.target = "_blank"; btn.rel = "noopener"; btn.classList.add("is-live"); return; }
      btn.setAttribute("aria-disabled", "true");
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        say($(".store-text", btn).lastChild.textContent.trim() + " sayfası henüz yayında değil.");
      });
    });
  });

  /* WhatsApp ile satış: numara, fiyat ve durum config.js içinde */
  var shop = window.SHOP || {}, phone = String(shop.whatsapp || "").replace(/\D/g, "");
  $$(".shop-buy").forEach(function (box) {
    var p = (shop.products || {})[box.dataset.product] || {}, btn = $(".shop-order", box), price = $(".shop-price", box);
    $(".shop-status", box).textContent = p.satista ? "Satışta" : "Geliştiriliyor, henüz satışta değil";
    $("span", btn).textContent = p.satista ? "WhatsApp'tan sipariş ver" : "Çıkınca haber ver";
    if (p.fiyat) { price.textContent = p.fiyat; price.hidden = false; }
    if (!phone) {
      btn.setAttribute("aria-disabled", "true");
      btn.addEventListener("click", function (e) { e.preventDefault(); say("WhatsApp hattı henüz açılmadı."); });
      return;
    }
    var msg = p.satista
      ? "Merhaba, " + p.ad + " almak istiyorum." + (p.fiyat ? " Sitede gördüğüm fiyat: " + p.fiyat + "." : "") + " Havale/EFT bilgilerini gönderir misiniz?"
      : "Merhaba, " + p.ad + " satışa çıkınca haber verir misiniz?";
    btn.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
    btn.target = "_blank"; btn.rel = "noopener";
  });
  $$("[data-shop-chip]").forEach(function (chip) {
    if (((shop.products || {})[chip.dataset.shopChip] || {}).satista) chip.textContent = "Satışta";
  });
  var chat = $(".chat");
  if (chat && !calm.matches) {
    chat.classList.add("wait");
    var chatSeen = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { chat.classList.remove("wait"); chatSeen.disconnect(); }
    }, { threshold: 0.35 });
    chatSeen.observe(chat);
  }

  /* AKK Software penceresi: oturumda bir kez */
  var yazilim = $("#yazilim-pencere"), yazilimAcilacak = false;
  if (yazilim) {
    $(".kampanya-kapat", yazilim).addEventListener("click", function () { yazilim.close(); });
    yazilim.addEventListener("click", function (e) { if (e.target === yazilim) yazilim.close(); });
    try { yazilimAcilacak = !location.hash && sessionStorage.getItem("yazilim") !== "1"; if (yazilimAcilacak) sessionStorage.setItem("yazilim", "1"); } catch (e) {}
    if (yazilimAcilacak) setTimeout(function () { yazilim.showModal(); }, 900);
  }

  /* 4 oyun paketi: oturumda bir kez kendiliğinden açılır, menüden yine açılabilir */
  var kampanya = $("#kampanya"), paket = shop.paket || {};
  if (kampanya && paket.goster && phone) {
    $(".kampanya-al", kampanya).href = "https://wa.me/" + phone + "?text=" + encodeURIComponent("Merhaba, " + paket.ad + " (" + paket.fiyat + ") almak istiyorum. Havale/EFT bilgilerini gönderir misiniz?");
    var kapat = function () { kampanya.close(); };
    var goster = function () { if (!kampanya.open) kampanya.showModal(); };
    $(".kampanya-kapat", kampanya).addEventListener("click", kapat);
    kampanya.addEventListener("click", function (e) { if (e.target === kampanya) kapat(); });
    $$("[data-kampanya]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); goster(); }); });
    var gordu = false;
    try { gordu = sessionStorage.getItem("kampanya") === "1"; sessionStorage.setItem("kampanya", "1"); } catch (e) {}
    // Aynı ziyarette iki pencere üst üste gelmesin: önce yazılım penceresi, paket sonraki açılışta.
    if (!gordu && !location.hash && !yazilimAcilacak) setTimeout(goster, 1200);
    else if (yazilimAcilacak) try { sessionStorage.removeItem("kampanya"); } catch (e) {}
  }

  /* Kartlar */
  var worlds = $$(".world");
  function activate(w) { worlds.forEach(function (x) { x.classList.toggle("is-active", x === w); }); }
  worlds.forEach(function (w) {
    w.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse" && !small.matches) activate(w); });
    w.addEventListener("focusin", function () { if (!small.matches) activate(w); });
  });
  var seen = new IntersectionObserver(function (es) {
    if (small.matches) es.forEach(function (e) { e.target.classList.toggle("is-active", e.isIntersecting); });
  }, { threshold: 0.55 });
  worlds.forEach(function (w) { seen.observe(w); });
  small.addEventListener("change", function () { if (!small.matches) activate(worlds[0]); });

  /* Oyun pencereleri: adres çubuğundaki #oyun ile eşleşir, geri tuşu kapatır */
  var games = $$("dialog.game"), pushed = false;
  games.forEach(function (d) {
    $(".game-scene", d).appendChild($(".w-" + d.id + " .scene").cloneNode(true));
    $(".close", d).addEventListener("click", leave);
    d.addEventListener("cancel", function (e) { e.preventDefault(); leave(); });
  });
  function current() { return games.filter(function (d) { return d.open; })[0]; }
  function cardOf(d) { return $(".world.w-" + d.id + " a"); }
  function leave() {
    if (pushed) history.back();
    else { history.replaceState(null, "", location.pathname + location.search); sync(); }
  }
  function sync() {
    var to = games.filter(function (d) { return "#" + d.id === location.hash; })[0];
    var from = current();
    if (to === from) return;
    if (!to) pushed = false;
    if (to && !small.matches) activate(cardOf(to).parentNode);
    if (from && !to && !small.matches) activate(cardOf(from).parentNode);
    function swap() {
      if (from) from.close();
      if (to) { to.showModal(); to.scrollTop = 0; $(".close", to).focus({ preventScroll: true }); }
      else cardOf(from).focus({ preventScroll: true });
    }
    function play() { if (!to) setTimeout(function () { if (!current()) cardOf(from).focus({ preventScroll: true }); }, 60); if (to) requestAnimationFrame(function () { to.classList.add("is-active"); }); if (from) from.classList.remove("is-active"); }
    if (!document.startViewTransition || calm.matches) { swap(); play(); return; }
    var a = from || cardOf(to), b = to || cardOf(from);
    document.documentElement.dataset.vt = from && to ? "next" : "card";
    a.style.viewTransitionName = "world";
    var vt = document.startViewTransition(function () { a.style.viewTransitionName = ""; swap(); b.style.viewTransitionName = "world"; });
    vt.ready.then(play, play);
    vt.finished.finally(function () { b.style.viewTransitionName = ""; delete document.documentElement.dataset.vt; });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var id = a.getAttribute("href").slice(1);
    if (!games.some(function (d) { return d.id === id; })) return;
    e.preventDefault();
    if (current()) history.replaceState(null, "", "#" + id);
    else { history.pushState(null, "", "#" + id); pushed = true; }
    sync();
  });
  addEventListener("popstate", sync);
  addEventListener("hashchange", sync);
  sync();

  /* Mini bulmaca. '/' ve '\' ayna, C kristal, # duvar. Bölümlerin çözülebildiği denendi. */
  var LEVELS = [
    { best: 2, rows: ["..\\C.../", ".##..#..", ".......\\", "......#.", "........"] },
    { best: 3, rows: [".C#.././", "./.....\\", "..C../..", "#.....#.", "....#..."] },
    { best: 5, rows: ["..#..\\/.", ".#......", ".CC....\\", "C.....\\\\", ".#..#/\\."] }
  ];
  var NS = "http://www.w3.org/2000/svg", board = $("#board"), state = $(".try-state"), next = $("#try-next");
  var level = 0, moves, won, mirrors, gems, rays;
  function el(n, at, p) { var x = document.createElementNS(NS, n); for (var k in at) x.setAttribute(k, at[k]); if (p) p.appendChild(x); return x; }
  function load() {
    var L = LEVELS[level];
    board.textContent = ""; board.classList.remove("won"); moves = 0; won = false; mirrors = {}; gems = {}; next.hidden = true;
    var base = el("g", {}, board); rays = el("g", { "pointer-events": "none" }, board);
    el("path", { d: "M-56 222 -20 250 -56 278Z", fill: "#FFD23F" }, board);
    L.rows.forEach(function (row, y) {
      row.split("").forEach(function (c, x) {
        var k = x + "," + y, X = x * 100, Y = y * 100;
        el("rect", { x: X + 4, y: Y + 4, width: 92, height: 92, rx: 18, class: c === "#" ? "wall" : "cell" }, base);
        if (c === "C") {
          var g = el("g", { class: "gem" }, board);
          el("circle", { cx: X + 50, cy: Y + 50, r: 44 }, g);
          el("path", { d: "M" + (X + 50) + " " + (Y + 18) + "l23 32-23 32-23-32Z" }, g);
          gems[k] = g;
        }
        if (c === "/" || c === "\\") {
          var m = el("g", { class: "mirror", role: "button", tabindex: 0, "aria-label": "Ayna, satır " + (y + 1) + " sütun " + (x + 1) + ", çevir" });
          el("rect", { x: X + 4, y: Y + 4, width: 92, height: 92, rx: 18 }, m);
          var ln = el("line", { x1: X + 16, y1: Y + 50, x2: X + 84, y2: Y + 50 }, m);
          ln.style.transformOrigin = "center";
          var o = { up: c === "/", deg: c === "/" ? -45 : 45, line: ln };
          ln.style.transform = "rotate(" + o.deg + "deg)";
          mirrors[k] = o;
          m.addEventListener("click", function () { turn(o); });
          m.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); turn(o); } });
          base.appendChild(m);
        }
      });
    });
    shine();
  }
  function turn(o) {
    if (won) return;
    o.up = !o.up; o.deg += 90; o.line.style.transform = "rotate(" + o.deg + "deg)"; moves++; shine();
  }
  function shine() {
    var L = LEVELS[level], x = -1, y = 2, d = 0, D = [[1, 0], [0, 1], [-1, 0], [0, -1]], path = "M-24 250", lit = {}, been = {};
    for (;;) {
      var nx = x + D[d][0], ny = y + D[d][1], c = (L.rows[ny] || "")[nx], k = nx + "," + ny;
      if (!c || c === "#") { path += "L" + (x * 100 + 50 + D[d][0] * 46) + " " + (y * 100 + 50 + D[d][1] * 46); break; }
      x = nx; y = ny; path += "L" + (x * 100 + 50) + " " + (y * 100 + 50);
      if (been[k + d]) break; been[k + d] = 1;
      if (c === "C") lit[k] = 1;
      if (mirrors[k]) d = mirrors[k].up ? [3, 2, 1, 0][d] : [1, 0, 3, 2][d];
    }
    rays.textContent = "";
    el("path", { d: path, class: "ray", pathLength: 1, stroke: "#36D6E7", "stroke-opacity": .3, "stroke-width": 22 }, rays);
    el("path", { d: path, class: "ray", pathLength: 1, stroke: "#D9FBFF", "stroke-width": 6 }, rays);
    var all = Object.keys(gems), n = all.filter(function (k) { gems[k].classList.toggle("lit", !!lit[k]); return lit[k]; }).length;
    won = n === all.length;
    if (!won) { state.textContent = "Bölüm " + (level + 1) + ". " + (moves ? moves + " hamle yaptın, en iyisi " + L.best + "." : "En az " + L.best + " hamlede çözülür."); return; }
    board.classList.add("won");
    var last = level === LEVELS.length - 1;
    state.textContent = moves + " hamlede çözdün. " + (last ? "Oyunda 500 bulmaca daha var." : moves <= L.best ? "Bundan kısası yok." : "En iyisi " + L.best + " hamle.");
    next.hidden = last;
  }
  next.addEventListener("click", function () { level++; load(); });
  $("#try-reset").addEventListener("click", function () { if (won && level === LEVELS.length - 1) level = 0; load(); });
  load();

  /* Stüdyo metni kaydırdıkça dolar */
  var fill = $(".fill");
  if (!calm.matches) {
    var words = fill.textContent.trim().split(/\s+/);
    fill.textContent = "";
    words = words.map(function (w) { var s = document.createElement("span"); s.textContent = w; fill.appendChild(s); fill.appendChild(document.createTextNode(" ")); return s; });
    var wait = false;
    var paint = function () {
      wait = false;
      var r = fill.getBoundingClientRect(), p = (innerHeight * .88 - r.top) / (r.height + innerHeight * .3) * words.length;
      words.forEach(function (s, i) { s.style.opacity = Math.max(.28, Math.min(1, p - i)); });
    };
    addEventListener("scroll", function () { if (!wait) { wait = true; requestAnimationFrame(paint); } }, { passive: true });
    paint();
  }

  $("#copy").addEventListener("click", function () {
    navigator.clipboard.writeText("contact.sinanakkaya@gmail.com").then(function () { say("Adres kopyalandı."); }, function () { say("Kopyalanamadı. Adresi seçip elle kopyala."); });
  });
})();
