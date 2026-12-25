/* Yardım penceresi: hazır cevaplar. Yapay zekâ değil; sunucu yok, yazılan hiçbir şey kaydedilmez ya da gönderilmez. */
(function () {
  "use strict";
  var NUMARA = String((window.SHOP || {}).whatsapp || "905307680705").replace(/\D/g, "");
  var paket = (window.SHOP || {}).paket || { fiyat: "800 TL" };

  var OYUNLAR = {
    dusme: { ad: "Düşme Sakın!", fiyat: "249 TL", bolum: "satis", tanim: "İzleyiciler yorumla katılır, 3B parkurda yarışır." },
    konak: { ad: "Karanlık Konak", fiyat: "249 TL", bolum: "konak", tanim: "İzleyicilerin yorum ve hediyeleriyle ilerleyen korku oyunu." },
    kelime: { ad: "Kelime Avı", fiyat: "249 TL", bolum: "kelime", tanim: "Gizli kelimeyi yoruma ilk yazan puanı alır." },
    halay: { ad: "Halay", fiyat: "249 TL", bolum: "halay", tanim: "KATIL yazan halaya girer; damat ve gelin hediyeyle belli olur." },
    meydan: { ad: "Meydan Yarışı", fiyat: "249 TL", bolum: "yaris", tanim: "Partiler hediyelerle yarışır." },
    taraftar: { ad: "Taraftar Yarışı", fiyat: "249 TL", bolum: "yaris", tanim: "Takımlar hediyelerle yarışır." },
    memleket: { ad: "Memleket Yarışı", fiyat: "249 TL", bolum: "yaris", tanim: "81 il yarışır; şehrini yazan katılır." },
    paket: { ad: "4 oyun paketi", fiyat: paket.fiyat, bolum: "kampanya", tanim: "Dört oyunun tamamı." }
  };

  function wa(not) { return "https://wa.me/" + NUMARA + "?text=" + encodeURIComponent(not); }
  var ANA = [["oyunlar", "Oyunlar ve fiyatlar"], ["kurulum", "Kurulum yardımı"], ["kod", "Kodum çalışmıyor"], ["baglanti", "Yayına bağlanmıyor"], ["yetkili", "Yetkiliyle görüş"]];
  var SON = [["menu", "Ana menü"], ["yetkili", "Yetkiliyle görüş"]];

  /* Her cevap: metin, isteğe bağlı bağlantı [yazı, adres] ve düğmeler */
  function cevap(id) {
    var p = id.split(":"), o = Object.prototype.hasOwnProperty.call(OYUNLAR, p[1] || "") ? OYUNLAR[p[1]] : null;
    if (p[0] === "oyun" && o) return { m: o.ad + " — " + o.fiyat + "\n" + o.tanim, l: ["Sitede ayrıntıları gör", "/#" + o.bolum], d: [["al:" + p[1], "Satın al"], ["oyunlar", "Diğer oyunlar"]] };
    if (p[0] === "al" && o) return {
      m: "Teslim edilen lisans anahtarında iade yoktur; sözleşmeler oyunun bölümünde. Aşağıdaki bağlantı hazır onay mesajını WhatsApp'ta açar. IBAN'ı yalnızca +90 530 768 07 05 numarasından veririz.",
      l: ["WhatsApp'tan satın al", wa("Merhaba, " + o.ad + " (" + o.fiyat + ") satın almak istiyorum. Sözleşmeyi okudum. Lisans anahtarının hemen teslim edilmesini istiyorum; teslimden sonra cayma hakkımın olmayacağını ve ücret iadesi yapılmayacağını biliyor ve onaylıyorum.")],
      d: SON
    };
    if (id === "oyunlar") return {
      m: "TikTok canlı yayını için oyunlarımız. Hepsi Windows 10/11, 2 haftalık lisans, 1 bilgisayar.",
      d: Object.keys(OYUNLAR).map(function (k) { return ["oyun:" + k, OYUNLAR[k].ad + " · " + OYUNLAR[k].fiyat]; })
    };
    if (id === "kurulum") return { m: "1. Oyunun bölümünden kurulum dosyasını indirin.\n2. Windows “bilinmeyen yayıncı” derse “Ek bilgi” > “Yine de çalıştır”.\n3. Oyunu açın, lisans kodunuzu girin.\n4. Panelde TikTok kullanıcı adınızı yazıp “LIVE’a Bağlan”a basın.\nİnternet gerekir.", d: SON };
    if (id === "kod") return { m: "Şunları kontrol edin:\n• Kod o oyuna mı ait? Düşme DS, Kelime Avı KA, Halay HL, Meydan MY, Taraftar TY, Memleket ME, Konak KK ile başlar.\n• Kodu boşluksuz ve eksiksiz yazdınız mı?\n• Süresi dolmuş ya da başka bilgisayarda açılmış olabilir.", d: SON };
    if (id === "baglanti") return { m: "• TikTok yayınınız açık olmalı.\n• Panelde “Deneme modu” kapalı olmalı.\n• Kullanıcı adını @ olmadan, doğru yazın.\n• Kendi yorumlarınız oyuna gelmeyebilir; ikinci bir hesapla deneyin.", d: SON };
    if (id === "yetkili") return { m: "Size bir kişi yardımcı olsun. Bağlantıya dokunup sorununuzu yazın.", l: ["WhatsApp'tan yaz", wa("Merhaba, yardıma ihtiyacım var: ")], d: [["menu", "Ana menü"]] };
    return { m: "Merhaba, ben otomatik yardımcıyım. Ne yapmak istersiniz?", d: ANA };
  }

  var NIYETLER = [
    [/yetkili|insan|sikayet|iade/, "yetkili"],
    [/satin|almak|fiyat|kac ?(tl|para|lira)|ucret|paket|oyun/, "oyunlar"],
    [/kod|anahtar|lisans/, "kod"],
    [/baglan|yorum|yayin|calismiyor/, "baglanti"],
    [/kur|indir/, "kurulum"]
  ];
  function niyet(yazi) {
    var s = yazi.slice(0, 500).toLocaleLowerCase("tr-TR").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (var i = 0; i < NIYETLER.length; i++) if (NIYETLER[i][0].test(s)) return NIYETLER[i][1];
    return "menu";
  }

  function el(ad, sinif, yazi) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (yazi) e.textContent = yazi;
    return e;
  }

  var stil = el("style", "", [
    ".yrd-ac{position:fixed;z-index:8;right:16px;bottom:16px;border:0;border-radius:999px;padding:14px 22px;background:var(--cobalt);color:#fff;font:700 1rem var(--display);cursor:pointer;box-shadow:0 8px 24px rgba(14,17,71,.3)}",
    ".yrd{position:fixed;z-index:8;right:16px;bottom:78px;width:min(370px,calc(100vw - 32px));height:min(520px,calc(100dvh - 110px));display:flex;flex-direction:column;background:var(--white);color:var(--ink);border-radius:18px;box-shadow:0 18px 50px rgba(14,17,71,.35);overflow:hidden}",
    ".yrd[hidden]{display:none}",
    ".yrd-bas{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:var(--ink);color:#fff;font:800 1.05rem var(--display)}",
    ".yrd-bas button{border:0;background:none;color:#fff;font-size:1.6rem;line-height:1;cursor:pointer}",
    ".yrd-akis{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;font-size:.95rem;line-height:1.45}",
    ".yrd-m{align-self:flex-start;max-width:92%;padding:10px 13px;border-radius:14px 14px 14px 4px;background:var(--sky);white-space:pre-line}",
    ".yrd-s{align-self:flex-end;border-radius:14px 14px 4px 14px;background:var(--cobalt);color:#fff}",
    ".yrd-link{display:block;margin-top:8px;font-weight:700;text-decoration:underline}",
    ".yrd-d{display:flex;flex-wrap:wrap;gap:6px}",
    ".yrd-d button{border:1.5px solid var(--cobalt);border-radius:999px;background:#fff;color:var(--cobalt);padding:7px 12px;font:600 .9rem var(--body);cursor:pointer}",
    ".yrd-d button:hover{background:var(--cobalt);color:#fff}",
    ".yrd-yaz{display:flex;gap:8px;padding:10px;border-top:1px solid var(--sky)}",
    ".yrd-yaz input{flex:1;min-width:0;border:1.5px solid #c5cbf5;border-radius:999px;padding:9px 14px;font:16px var(--body)}",
    ".yrd-yaz button{border:0;border-radius:999px;background:var(--sun);color:var(--ink);font:700 .95rem var(--body);padding:0 16px;cursor:pointer}"
  ].join(""));
  document.head.appendChild(stil);

  var ac = el("button", "yrd-ac", "Yardım");
  ac.type = "button";
  ac.setAttribute("aria-expanded", "false");
  var kutu = el("section", "yrd");
  kutu.hidden = true;
  kutu.setAttribute("aria-label", "Otomatik yardımcı");
  var bas = el("div", "yrd-bas", "Otomatik yardımcı"), kapat = el("button", "", "×");
  kapat.type = "button";
  kapat.setAttribute("aria-label", "Kapat");
  bas.appendChild(kapat);
  var akis = el("div", "yrd-akis");
  akis.setAttribute("aria-live", "polite");
  var form = el("form", "yrd-yaz"), giris = el("input"), gonder = el("button", "", "Sor");
  giris.placeholder = "Sorunuzu yazın";
  giris.setAttribute("aria-label", "Sorunuzu yazın");
  giris.maxLength = 500;
  form.appendChild(giris);
  form.appendChild(gonder);
  kutu.appendChild(bas);
  kutu.appendChild(akis);
  kutu.appendChild(form);
  document.body.appendChild(kutu);
  document.body.appendChild(ac);

  function goster(id, soru) {
    var eski = akis.querySelector(".yrd-d");
    if (eski) eski.remove();
    var soruKutusu = soru ? akis.appendChild(el("div", "yrd-m yrd-s", soru)) : null;
    var c = cevap(id), m = el("div", "yrd-m", c.m);
    if (c.l) {
      var a = el("a", "yrd-link", c.l[0]);
      a.href = c.l[1];
      if (c.l[1].charAt(0) === "/") a.addEventListener("click", function () { ackapa(false); });
      else { a.target = "_blank"; a.rel = "noopener"; }
      m.appendChild(a);
    }
    akis.appendChild(m);
    var d = el("div", "yrd-d");
    c.d.forEach(function (x) {
      var b = el("button", "", x[1]);
      b.type = "button";
      b.addEventListener("click", function () { goster(x[0], x[1]); });
      d.appendChild(b);
    });
    akis.appendChild(d);
    akis.scrollTop = (soruKutusu || m).offsetTop - akis.offsetTop - 10;
  }

  function ackapa(acik) {
    kutu.hidden = !acik;
    ac.setAttribute("aria-expanded", String(acik));
    if (acik && !akis.firstChild) goster("menu");
  }
  ac.addEventListener("click", function () { ackapa(kutu.hidden); });
  kapat.addEventListener("click", function () { ackapa(false); ac.focus(); });
  kutu.addEventListener("keydown", function (e) { if (e.key === "Escape") { ackapa(false); ac.focus(); } });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var yazi = giris.value.trim();
    if (!yazi) return;
    giris.value = "";
    goster(niyet(yazi), yazi);
  });
})();
