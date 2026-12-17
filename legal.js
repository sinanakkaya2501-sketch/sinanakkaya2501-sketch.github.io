// Gizlilik sayfaları: dil seçici, içindekiler ve okunan bölümün işaretlenmesi.
// JS kapalıysa sayfa iki dili de alt alta gösterir.
(function () {
  var main = document.querySelector("main");
  var nav = main && main.querySelector(":scope > nav");
  var sections = main ? [].slice.call(main.querySelectorAll(":scope > section[id]")) : [];
  if (!nav || sections.length < 1) return;
  document.documentElement.classList.add("js");

  var extra = [].slice.call(nav.querySelectorAll("a")).filter(function (a) {
    return a.getAttribute("href").charAt(0) !== "#";
  });

  var labels = { tr: "Türkçe", en: "English" };
  var tocTitle = { tr: "Bu sayfada", en: "On this page" };

  sections.forEach(function (sec) {
    [].slice.call(sec.querySelectorAll("h3")).forEach(function (h, i) {
      if (!h.id) h.id = sec.id + "-" + (i + 1);
    });
  });

  nav.textContent = "";
  nav.classList.add("is-ready");
  nav.setAttribute("aria-label", "Dil ve içindekiler / Language and contents");

  var sw = document.createElement("div");
  sw.className = "lang-switch";
  sections.forEach(function (sec) {
    var a = document.createElement("a");
    a.href = "#" + sec.id;
    a.textContent = labels[sec.id] || (sec.querySelector("h2") || {}).textContent || sec.id;
    a.addEventListener("click", function (e) {
      e.preventDefault();
      show(sec.id);
      history.replaceState(null, "", "#" + sec.id);
      window.scrollTo({ top: 0 });
    });
    sw.appendChild(a);
  });
  nav.appendChild(sw);

  var title = document.createElement("p");
  title.className = "toc-title";
  nav.appendChild(title);
  var toc = document.createElement("ol");
  toc.className = "toc";
  nav.appendChild(toc);

  var side = document.createElement("div");
  side.className = "side-links";
  extra.forEach(function (a) { side.appendChild(a); });
  var home = document.createElement("a");
  home.href = "index.html";
  home.textContent = "AKK Play Studio";
  side.appendChild(home);
  nav.appendChild(side);



  function show(id) {
    sections.forEach(function (sec) { sec.hidden = sec.id !== id; });
    [].slice.call(sw.children).forEach(function (a) {
      a.setAttribute("aria-current", a.getAttribute("href") === "#" + id ? "true" : "false");
    });
    var sec = document.getElementById(id);
    title.textContent = tocTitle[id] || tocTitle.tr;
    title.lang = id;
    toc.textContent = "";
    var heads = [].slice.call(sec.querySelectorAll("h3"));
    heads.forEach(function (h) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      toc.appendChild(li);
    });
    watch(heads);
  }

  // Okunan bölüm: üst çubuğun hemen altını geçmiş son başlık.
  var current = [];
  var ticking = false;
  function mark() {
    ticking = false;
    var links = [].slice.call(toc.querySelectorAll("a"));
    var active = 0;
    current.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) active = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = current.length - 1;
    links.forEach(function (a, i) { a.classList.toggle("is-active", i === active); });
  }
  function watch(heads) {
    current = heads;
    mark();
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(mark); }
  }, { passive: true });

  function initial() {
    var hash = decodeURIComponent(location.hash.slice(1));
    var target = hash && document.getElementById(hash);
    if (target) {
      var sec = target.closest("section[id]");
      if (sec && sections.indexOf(sec) > -1) return sec.id;
    }
    var lang = (navigator.language || "tr").slice(0, 2);
    var hasEn = sections.some(function (s) { return s.id === "en"; });
    return lang !== "tr" && hasEn ? "en" : sections[0].id;
  }

  show(initial());
  if (location.hash) {
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t && t.tagName === "H3") t.scrollIntoView();
  }
})();
