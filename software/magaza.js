/* AKK Software mağazası. Sepet ve favoriler yalnızca ziyaretçinin tarayıcısında durur; kart bilgisi alınmaz. */
(function () {
  "use strict";
  var NUMARA = "905307680705";
  var urunler = window.KATALOG;
  var PAKETLER = [
    { kod: "paket-herkes", ad: "İşletme paketi", grup: "herkes", fiyat: 399, tanim: "İşletme ve günlük işler için bütün programlar." },
    { kod: "paket-yazilimci", ad: "Yazılımcı paketi", grup: "yazilimci", fiyat: 249, tanim: "Bütün geliştirici araçları." },
    { kod: "paket-tumu", ad: "Tüm programlar", grup: null, fiyat: 549, tanim: "Mağazadaki her program." }
  ];
  var $ = function (s) { return document.querySelector(s); };
  var tl = function (n) { return n.toLocaleString("tr-TR") + " TL"; };
  var kucuk = function (s) { return s.toLocaleLowerCase("tr-TR"); };
  function el(ad, sinif, yazi) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (yazi !== undefined) e.textContent = yazi;
    return e;
  }
  function dugme(yazi, sinif, tikla) { var b = el("button", sinif, yazi); b.type = "button"; b.addEventListener("click", tikla); return b; }
  function urun(kod) { return urunler.find(function (u) { return u.kod === kod; }); }
  function paket(kod) { return PAKETLER.find(function (p) { return p.kod === kod; }); }
  function kalem(kod) { return urun(kod) || paket(kod); }
  function icerik(p) { return urunler.filter(function (u) { return !p.grup || u.grup === p.grup; }); }
  function kapsayan(kod) { return sepet.map(paket).find(function (p) { return p && (p.kod === kod || icerik(p).some(function (u) { return u.kod === kod; })); }); }
  function oku(ad) { try { var v = JSON.parse(localStorage.getItem(ad) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function sakla(ad, v) { try { localStorage.setItem(ad, JSON.stringify(v)); } catch (e) {} }

  var sepet = oku("akk-sepet").filter(kalem), favori = oku("akk-favori").filter(urun), suz = "hepsi";

  function ekle(kod) {
    if (sepet.indexOf(kod) >= 0 || kapsayan(kod)) { $("#sepet").showModal(); return; }
    var p = paket(kod);
    if (p) sepet = sepet.filter(function (k) { return !icerik(p).some(function (u) { return u.kod === k; }) && !(paket(k) && (!p.grup || paket(k).grup === p.grup)); });
    sepet.push(kod);
    ciz();
  }
  function sepetDugmesi(kod) {
    var b = dugme("Sepete ekle", "", function () { ekle(kod); });
    b.dataset.kod = kod;
    return b;
  }
  function favoriDugmesi(kod) {
    var b = dugme("", "kalp", function () {
      var i = favori.indexOf(kod);
      if (i < 0) favori.push(kod); else favori.splice(i, 1);
      sakla("akk-favori", favori);
      suz === "favori" ? listele() : ciz();
    });
    b.dataset.fav = kod;
    return b;
  }
  function onizleme(u) {
    var pencere = el("div", "pencere"), ic = el("div"), tablo = el("table");
    pencere.setAttribute("aria-hidden", "true");
    var bas = tablo.insertRow();
    u.sutunlar.forEach(function (s) { bas.appendChild(el("th", "", s)); });
    for (var i = 0; i < 2; i++) { var r = tablo.insertRow(); u.sutunlar.forEach(function () { r.insertCell().appendChild(el("span")); }); }
    ic.appendChild(tablo);
    pencere.appendChild(ic);
    return pencere;
  }
  function detay(u) {
    var d = $("#detay");
    d.textContent = "";
    var bas = el("div", "sepet-bas"), h = el("h2", "", u.ad), liste = el("ul"), al = el("div", "al");
    h.id = "detayBaslik";
    var kapat = dugme("×", "", function () { d.close(); });
    kapat.setAttribute("aria-label", "Kapat");
    bas.appendChild(h); bas.appendChild(kapat);
    u.ozellik.concat(["İnternetsiz çalışır", "Tek seferlik ödeme", u.grup === "herkes" ? "Yedek alma ve Excel için dışa aktarma" : "Verileriniz bilgisayarınızdan çıkmaz"])
      .forEach(function (o) { liste.appendChild(el("li", "", o)); });
    al.appendChild(el("b", "", tl(u.fiyat))); al.appendChild(sepetDugmesi(u.kod));
    [bas, onizleme(u), el("p", "", u.tanim), el("p", "kime", "Kimler için: " + u.kime), liste, el("p", "kime", "Teslimat: ödeme sonrası en geç 24 saat içinde tek kullanımlık indirme bağlantısı."), al]
      .forEach(function (x) { d.appendChild(x); });
    ciz();
    d.showModal();
  }

  PAKETLER.forEach(function (p) {
    var kart = el("article", "paket"), al = el("div", "al"), fiyat = el("p", "paket-fiyat");
    var tek = icerik(p).reduce(function (t, u) { return t + u.fiyat; }, 0);
    fiyat.appendChild(el("b", "", tl(p.fiyat))); fiyat.appendChild(el("s", "", tl(tek)));
    al.appendChild(el("span", "", icerik(p).length + " program, " + tl(tek - p.fiyat) + " kazanç"));
    al.appendChild(sepetDugmesi(p.kod));
    [el("h3", "", p.ad), el("p", "", p.tanim), fiyat, al].forEach(function (x) { kart.appendChild(x); });
    $("#paketler").appendChild(kart);
  });

  function listele() {
    var q = kucuk($("#ara").value.trim()), sira = $("#sirala").value;
    var liste = urunler.filter(function (u) {
      return (suz === "hepsi" || (suz === "favori" ? favori.indexOf(u.kod) >= 0 : u.grup === suz)) &&
        (!q || kucuk([u.ad, u.kime, u.tanim].concat(u.ozellik).join(" ")).indexOf(q) >= 0);
    });
    if (sira) liste.sort(function (a, b) { return sira === "ad" ? a.ad.localeCompare(b.ad, "tr") : (sira === "artan" ? 1 : -1) * (a.fiyat - b.fiyat); });
    var raf = $("#raf");
    raf.textContent = "";
    liste.forEach(function (u) {
      var kart = el("article", "urun"), govde = el("div", "urun-ic"), bas = el("div", "urun-bas"), al = el("div", "al");
      bas.appendChild(el("h3", "", u.ad)); bas.appendChild(favoriDugmesi(u.kod));
      al.appendChild(el("b", "", tl(u.fiyat))); al.appendChild(dugme("İncele", "ikinci", function () { detay(u); })); al.appendChild(sepetDugmesi(u.kod));
      [bas, el("p", "kime", u.kime), el("p", "", u.tanim), al].forEach(function (x) { govde.appendChild(x); });
      kart.appendChild(onizleme(u)); kart.appendChild(govde);
      raf.appendChild(kart);
    });
    $("#sonuc").textContent = liste.length ? liste.length + " program" : suz === "favori" && !q ? "Henüz favoriniz yok. Kartlardaki kalbe basın." : "Aramanıza uyan program yok. Başka bir sözcük deneyin.";
    ciz();
  }

  function toplam() { return sepet.reduce(function (t, k) { return t + kalem(k).fiyat; }, 0); }
  function oneri() {
    var kutu = $("#oneri");
    kutu.textContent = "";
    var uygun = PAKETLER.filter(function (p) {
      var icinde = sepet.filter(function (k) { return k === p.kod || icerik(p).some(function (u) { return u.kod === k; }) || (!p.grup && paket(k)); });
      return sepet.indexOf(p.kod) < 0 && icinde.reduce(function (t, k) { return t + kalem(k).fiyat; }, 0) > p.fiyat;
    })[0];
    kutu.hidden = !uygun;
    if (uygun) { kutu.appendChild(el("span", "", uygun.ad + " (" + tl(uygun.fiyat) + ") daha ucuza geliyor.")); kutu.appendChild(dugme("Pakete geç", "", function () { ekle(uygun.kod); })); }
  }
  function ciz() {
    sakla("akk-sepet", sepet);
    $("#sepetAdet").textContent = sepet.length;
    $("#favAdet").textContent = favori.length;
    var liste = $("#sepetListe");
    liste.textContent = "";
    sepet.forEach(function (k) {
      var li = el("li");
      li.appendChild(el("span", "", kalem(k).ad + " · " + tl(kalem(k).fiyat)));
      li.appendChild(dugme("Çıkar", "", function () { sepet.splice(sepet.indexOf(k), 1); ciz(); }));
      liste.appendChild(li);
    });
    if (!sepet.length) liste.appendChild(el("li", "", "Sepetiniz boş."));
    oneri();
    $("#sepetToplam").textContent = tl(toplam());
    $("#siparis").disabled = !sepet.length || !$("#onay").checked;
    document.querySelectorAll("button[data-kod]").forEach(function (b) {
      var p = kapsayan(b.dataset.kod);
      b.textContent = sepet.indexOf(b.dataset.kod) >= 0 ? "Sepette" : p ? "Pakette var" : "Sepete ekle";
    });
    document.querySelectorAll("button[data-fav]").forEach(function (b) {
      var var_ = favori.indexOf(b.dataset.fav) >= 0;
      b.textContent = var_ ? "♥" : "♡";
      b.setAttribute("aria-pressed", var_);
      b.setAttribute("aria-label", (var_ ? "Favorilerden çıkar: " : "Favorilere ekle: ") + urun(b.dataset.fav).ad);
    });
  }

  $("#urunSayisi").textContent = urunler.length;
  $("#ara").addEventListener("input", listele);
  $("#sirala").addEventListener("change", listele);
  document.querySelectorAll("[data-suz]").forEach(function (b) {
    b.addEventListener("click", function () {
      suz = b.dataset.suz;
      document.querySelectorAll("[data-suz]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      listele();
    });
  });
  $("#sepetAc").addEventListener("click", function () { $("#detay").close(); $("#sepet").showModal(); });
  $("#sepetKapat").addEventListener("click", function () { $("#sepet").close(); });
  $("#onay").addEventListener("change", ciz);
  /* POS bağlanınca yalnızca bu bölüm değişecek: kart ödemesi bankanın ya da ödeme kuruluşunun sayfasında alınır. */
  $("#siparis").addEventListener("click", function () {
    var no = "AKK-" + Date.now().toString(36).slice(-6).toUpperCase();
    var metin = "Merhaba, AKK Software siparişim (" + no + "):\n" + sepet.map(function (k) { return (paket(k) ? "Paket: " : "• ") + kalem(k).ad + " (" + tl(kalem(k).fiyat) + ")"; }).join("\n") +
      "\nToplam: " + tl(toplam()) + "\n\nSatış sözleşmesini okudum. Programların hemen teslim edilmesini istiyorum; teslimden sonra cayma hakkımın olmayacağını ve ücret iadesi yapılmayacağını biliyor ve onaylıyorum.";
    window.open("https://wa.me/" + NUMARA + "?text=" + encodeURIComponent(metin), "_blank", "noopener");
  });
  listele();
})();
