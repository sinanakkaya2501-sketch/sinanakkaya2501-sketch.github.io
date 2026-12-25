/* AKK Software mağazası. Sepet yalnızca ziyaretçinin tarayıcısında durur; kart bilgisi alınmaz. */
(function () {
  "use strict";
  var NUMARA = "905307680705";
  var urunler = window.KATALOG;
  var $ = function (s) { return document.querySelector(s); };
  var tl = function (n) { return n.toLocaleString("tr-TR") + " TL"; };
  function el(ad, sinif, yazi) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (yazi !== undefined) e.textContent = yazi;
    return e;
  }
  function urun(kod) { return urunler.find(function (u) { return u.kod === kod; }); }

  var sepet = [];
  try { sepet = JSON.parse(localStorage.getItem("akk-sepet") || "[]").filter(urun); } catch (e) { sepet = []; }

  urunler.forEach(function (u) {
    var kart = el("article", "urun");
    var pencere = el("div", "pencere"), ic = el("div"), tablo = el("table");
    pencere.setAttribute("aria-hidden", "true");
    var bas = tablo.insertRow();
    u.sutunlar.forEach(function (s) { bas.appendChild(el("th", "", s)); });
    for (var i = 0; i < 2; i++) { var r = tablo.insertRow(); u.sutunlar.forEach(function () { r.insertCell().appendChild(el("span")); }); }
    ic.appendChild(tablo);
    pencere.appendChild(ic);
    var govde = el("div", "urun-ic"), liste = el("ul"), al = el("div", "al");
    u.ozellik.forEach(function (o) { liste.appendChild(el("li", "", o)); });
    var dugme = el("button", "", "Sepete ekle");
    dugme.type = "button";
    dugme.dataset.kod = u.kod;
    dugme.addEventListener("click", function () {
      if (sepet.indexOf(u.kod) < 0) { sepet.push(u.kod); ciz(); }
      else $("#sepet").showModal();
    });
    al.appendChild(el("b", "", tl(u.fiyat)));
    al.appendChild(dugme);
    [el("h3", "", u.ad), el("p", "kime", u.kime), el("p", "", u.tanim), liste, al].forEach(function (x) { govde.appendChild(x); });
    kart.appendChild(pencere);
    kart.appendChild(govde);
    $('[data-grup="' + u.grup + '"]').appendChild(kart);
  });

  function toplam() { return sepet.reduce(function (t, k) { return t + urun(k).fiyat; }, 0); }
  function ciz() {
    try { localStorage.setItem("akk-sepet", JSON.stringify(sepet)); } catch (e) {}
    $("#sepetAdet").textContent = sepet.length;
    var liste = $("#sepetListe");
    liste.textContent = "";
    sepet.forEach(function (k) {
      var li = el("li"), sil = el("button", "", "Çıkar");
      sil.type = "button";
      sil.addEventListener("click", function () { sepet.splice(sepet.indexOf(k), 1); ciz(); });
      li.appendChild(el("span", "", urun(k).ad + " · " + tl(urun(k).fiyat)));
      li.appendChild(sil);
      liste.appendChild(li);
    });
    if (!sepet.length) liste.appendChild(el("li", "", "Sepetiniz boş."));
    $("#sepetToplam").textContent = tl(toplam());
    $("#siparis").disabled = !sepet.length || !$("#onay").checked;
    document.querySelectorAll("button[data-kod]").forEach(function (b) {
      b.textContent = sepet.indexOf(b.dataset.kod) < 0 ? "Sepete ekle" : "Sepette, aç";
    });
  }

  $("#sepetAc").addEventListener("click", function () { $("#sepet").showModal(); });
  $("#sepetKapat").addEventListener("click", function () { $("#sepet").close(); });
  $("#onay").addEventListener("change", ciz);
  /* POS bağlanınca yalnızca bu bölüm değişecek: kart ödemesi bankanın ya da ödeme kuruluşunun sayfasında alınır. */
  $("#siparis").addEventListener("click", function () {
    var metin = "Merhaba, AKK Software siparişim:\n" + sepet.map(function (k) { return "• " + urun(k).ad + " (" + tl(urun(k).fiyat) + ")"; }).join("\n") +
      "\nToplam: " + tl(toplam()) + "\n\nSatış sözleşmesini okudum. Programların hemen teslim edilmesini istiyorum; teslimden sonra cayma hakkımın olmayacağını ve ücret iadesi yapılmayacağını biliyor ve onaylıyorum.";
    window.open("https://wa.me/" + NUMARA + "?text=" + encodeURIComponent(metin), "_blank", "noopener");
  });
  ciz();
})();
