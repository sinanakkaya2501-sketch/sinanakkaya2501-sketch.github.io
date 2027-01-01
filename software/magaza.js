/* AKK Software mağazası. Sepet ve favoriler ziyaretçinin tarayıcısında durur; kart bilgisi hiçbir yerde alınmaz. */
(() => {
  "use strict";
  const WA = "https://wa.me/905307680705";
  // "temel" alanı olanlar ayrı program değil, o programın paket sürümüdür: listelerde görünmez, ürün sayfasında seçenek olur.
  const urunler = window.KATALOG.filter((u) => !u.temel), surumler = window.KATALOG.filter((u) => u.temel);
  const PAKETLER = [
    { kod: "paket-herkes", ad: "İşletme paketi", grup: "herkes", fiyat: 921, tanim: "AKK Kasa dahil bütün işletme programları." },
  ];
  const KATEGORILER = [["satis", "Satış ve kasa"], ["musteri", "Müşteri ve randevu"], ["ekip", "Ekip ve ödemeler"], ["veri", "Veri ve metin araçları"]].filter(([k]) => urunler.some((u) => u.kategori === k));
  const FIYATLAR = [["", "Hepsi", 0, 1e9], ["a", "100 TL altı", 0, 99.99], ["b", "100 - 160 TL", 100, 160], ["c", "160 TL üstü", 160.01, 1e9]];
  const EK_GORSEL = { pos: [["pos", "Satış ekranı"], ["pos-5", "Otomatik ürün ekleme"], ["pos-2", "Ürün ve stok"], ["pos-3", "Raporlar"], ["pos-4", "Kasiyer girişi"]], davetiye: [["davetiye", "Düğün davetiyesi"], ["davetiye-2", "Sünnet davetiyesi"], ["davetiye-3", "İftar daveti"]] };
  /* Oyunlar ana sitede tanıtılır, siparişi burada verilir. Fiyatlar sunucudaki oyunlar.js ile aynı olmalı. */
  const OYUNLAR = [
    ["oyun-dusmesakin", "Düşme Sakın!", "dusmesakin/yaris.jpg", "DusmeSakin"], ["oyun-konak", "Karanlık Konak", "konak/oyun.jpg", "KaranlikKonak"],
    ["oyun-kelime", "Kelime Avı", "kelime/soru.png", "KelimeAvi"], ["oyun-halay", "Halay", "halay/halay.png", "Halay"],
    ["oyun-meydan", "Meydan Yarışı", "yaris/siyaset.png", "MeydanYarisi"], ["oyun-taraftar", "Taraftar Yarışı", "yaris/lig.png", "TaraftarYarisi"],
    ["oyun-memleket", "Memleket Yarışı", "yaris/memleket.png", "MemleketYarisi"],
  ].flatMap(([temel, ad, resim, dosya]) => [["", "2 hafta", 249], ["-30", "1 ay", 1052], ["-90", "3 ay", 1974], ["-0", "süresiz", 2962]]
    .map(([ek, sure, fiyat]) => ({ kod: temel + ek, temel, ad: `${ad} (${sure})`, resim, dosya, fiyat, not: `${sure === "süresiz" ? "Süresiz" : sure} lisans, 1 bilgisayar` })));
  OYUNLAR.push({ kod: "oyun-paketi", temel: "oyun-paketi", ad: "4 oyun yayıncı paketi", resim: "halay/kalabalik.png", fiyat: 800, not: "Düşme Sakın!, Karanlık Konak, Kelime Avı, Halay", icinde: ["oyun-dusmesakin", "oyun-konak", "oyun-kelime", "oyun-halay"] });
  const DURUM = { teslim: ["Teslim edildi", "yesil"], bekliyor: ["Ödeme bekliyor", "sari"], hazir: ["İndirmeye hazır", "yesil"], indirildi: ["İndirildi", "gri"], iptal: ["İptal edildi", "gri"], "suresi-doldu": ["İndirme süresi doldu", "gri"] };

  const $ = (s) => document.querySelector(s);
  const tl = (n) => n.toLocaleString("tr-TR") + " TL";
  const kucuk = (s) => s.toLocaleLowerCase("tr-TR");
  const govde = $("#icerik");
  /* h("a.sinif", {href}, çocuklar...) — metin her zaman düz yazı olarak eklenir. */
  function h(ne, oz, ...cocuk) {
    const [ad, ...sinif] = ne.split("."), e = document.createElement(ad);
    if (sinif.length) e.className = sinif.join(" ");
    for (const [k, v] of Object.entries(oz || {})) k.startsWith("on") ? e.addEventListener(k.slice(2), v) : k in e && k !== "list" ? (e[k] = v) : e.setAttribute(k, v);
    e.append(...cocuk.flat(9).filter((c) => c || c === 0));
    return e;
  }
  const urun = (k) => window.KATALOG.find((u) => u.kod === k);
  const aile = (k) => urun(k)?.temel || k;
  const paket = (k) => PAKETLER.find((p) => p.kod === k);
  const oyun = (k) => OYUNLAR.find((o) => o.kod === k);
  const kalem = (k) => urun(k) || paket(k) || oyun(k);
  const icerik = (p) => urunler.filter((u) => !p.grup || u.grup === p.grup);
  const oku = (ad) => { try { const v = JSON.parse(localStorage.getItem(ad) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
  const sakla = (ad, v) => { try { localStorage.setItem(ad, JSON.stringify(v)); } catch { /* gizli pencere */ } };
  let sepet = [...new Set(oku("akk-sepet"))].filter(kalem), favori = oku("akk-favori").filter(urun);
  const kapsayan = (kod) => sepet.map(oyun).find((o) => o?.icinde?.includes(kod)) || sepet.map(paket).find((p) => p && p.kod !== kod && (icerik(p).some((u) => u.kod === kod) || (paket(kod) && !p.grup)));
  const toplam = () => sepet.reduce((t, k) => t + kalem(k).fiyat, 0);

  let zaman;
  function bildir(yazi) { const b = $("#bildirim"); b.textContent = yazi; b.hidden = false; clearTimeout(zaman); zaman = setTimeout(() => { b.hidden = true; }, 3500); }

  /* ---- Üyelik: Firebase yalnızca gerektiğinde yüklenir ---- */
  let uye, eposta = null, hazirSoz;
  function uyelik() {
    hazirSoz ??= import("./hesap.js?v=1").then((m) => new Promise((coz) => {
      uye = m;
      m.izle((e) => { const degisti = e !== eposta; eposta = e; sakla("akk-uye", e ? [1] : []); ust(); coz(m); if (degisti && /^#\/(hesap|siparislerim|sepet)/.test(location.hash)) ciz(); });
    })).catch(() => { hazirSoz = null; throw new Error("Üyelik sistemi yüklenemedi. İnternet bağlantınızı denetleyip yeniden deneyin."); });
    return hazirSoz;
  }

  /* ---- Ortak parçalar ---- */
  function ust() {
    for (const [s, n] of [["#sepetAdet", sepet.length], ["#favAdet", favori.length]]) { $(s).textContent = n; $(s).hidden = !n; }
    $("#hesapYazi").textContent = eposta ? "Hesabım" : "Giriş yap";
    document.querySelectorAll("button[data-kod]").forEach((b) => {
      const k = b.dataset.kod;
      b.textContent = sepet.includes(k) ? "Sepete git" : kapsayan(k) ? "Paketinizde var" : "Sepete ekle";
      b.classList.toggle("sepette", sepet.includes(k) || !!kapsayan(k));
    });
    document.querySelectorAll("button[data-fav]").forEach((b) => {
      const v = favori.includes(b.dataset.fav);
      b.setAttribute("aria-pressed", v);
      b.setAttribute("aria-label", (v ? "Favorilerden çıkar: " : "Favorilere ekle: ") + urun(b.dataset.fav).ad);
    });
  }
  function ekle(kod, git) {
    if (!sepet.includes(kod) && !kapsayan(kod)) {
      const p = paket(kod);
      // Bir oyundan tek seçenek durur: yenisi eskisinin yerine geçer.
      const o = oyun(kod);
      if (o) {
        const temeller = o.icinde || [o.temel];
        sepet = sepet.filter((k) => { const x = oyun(k); return !x || !(x.icinde || [x.temel]).some((t) => temeller.includes(t)); });
      }
      if (urun(kod)) sepet = sepet.filter((k) => !urun(k) || aile(k) !== aile(kod)); // bir programın tek sürümü
      if (p) sepet = sepet.filter((k) => !icerik(p).some((u) => u.kod === k) && !(paket(k) && !p.grup));
      sepet.push(kod); sakla("akk-sepet", sepet); ust();
      if (!git) return bildir(kalem(kod).ad + " sepete eklendi");
    }
    location.hash = "#/sepet";
  }
  const sepetDugmesi = (kod) => h("button.dugme", { type: "button", "data-kod": kod, onclick: () => ekle(kod) }, "Sepete ekle");
  const kalp = (kod) => {
    const b = h("button.kalp", { type: "button", "data-fav": kod, onclick: () => { favori = favori.includes(kod) ? favori.filter((k) => k !== kod) : [...favori, kod]; sakla("akk-favori", favori); location.hash === "#/favoriler" ? ciz() : ust(); } });
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20z"/></svg>';
    return b;
  };
  const gorsel = (kod, alt, tembel = true) => h("img", { src: `img/${kod}.webp`, alt, width: 1200, height: 750, loading: tembel ? "lazy" : "eager", decoding: "async" });
  // Hareketli davetiyelerin videosu: sessiz, kendiliğinden döner.
  const canliVideo = (kontrol) => {
    const v = h("video", { src: "img/davetiye-canli.mp4", poster: "img/davetiye-canli.webp", width: 1280, height: 720, "aria-label": "Hareketli davetiye örnekleri" });
    v.muted = v.loop = v.playsInline = true; v.controls = kontrol;
    v.autoplay = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    return v;
  };
  const kart = (u) => h("article.urun", {},
    h("a.gorsel", { href: "#/urun/" + u.kod, tabIndex: -1, "aria-hidden": "true" }, gorsel(u.kod, "")), kalp(u.kod),
    h("div.urun-ic", {}, h("h3", {}, h("a", { href: "#/urun/" + u.kod }, u.ad)), h("p", {}, u.tanim), h("b.fiyat", {}, tl(u.fiyat)), sepetDugmesi(u.kod)));
  const raf = (l) => h("div.raf", {}, l.map(kart));
  const paketKarti = (p) => {
    const l = icerik(p), tek = l.reduce((t, u) => t + u.fiyat, 0);
    return h("article.paket", {}, h("div", {}, h("h3", {}, h("a", { href: "#/urun/" + p.kod }, p.ad)), h("p", {}, `${l.length} program. ${p.tanim}`)),
      h("div.paket-fiyat", {}, h("b.fiyat", {}, tl(p.fiyat)), h("small", {}, `Tek tek ${tl(tek)}`)), sepetDugmesi(p.kod));
  };
  const yol = (...l) => h("nav.yol", { "aria-label": "Sayfa yolu" }, h("a", { href: "#/" }, "Mağaza"), l.map(([ad, adres]) => adres ? h("a", { href: adres }, ad) : h("span", { "aria-current": "page" }, ad)));
  const kategoriAdi = (k) => KATEGORILER.find(([x]) => x === k)?.[1];

  /* ---- Sayfalar ---- */
  function anasayfa() {
    const vitrin = (kod, baslik, yazi, resim) => h("article.vitrin." + kod, {}, h("div", {}, h("h2", {}, baslik), h("p", {}, yazi),
      h("div.sira", {}, h("a.dugme.sari", { href: "#/urun/" + kod, "aria-label": urun(kod).ad + ": programı incele" }, "Programı incele"), h("b.fiyat", {}, tl(urun(kod).fiyat)), h("span", {}, "tek ödeme"), h("a.dene", { href: kod === "davetiye" ? "../davetiye-dene/" : "../kasa-dene/" }, "Ücretsiz deneyin"))),
      h("a", { href: "#/urun/" + kod, tabIndex: -1, "aria-hidden": "true" }, kod === "davetiye" ? canliVideo(false) : gorsel(resim, "", false)));
    return [
      h("section.vitrinler", {}, h("h1.gizli", {}, "AKK Software programları"),
        vitrin("pos", "Kasanız, stokunuz ve kasiyeriniz tek ekranda", "Barkodu okutun, ürünün adı kendiliğinden gelsin. AKK Kasa para üstünü hesaplar, satılanı stoktan düşer.", "pos"),
        vitrin("davetiye", "Bilgileri yazın, davetiye hazır olsun", "AKK Davetiye düğün, kına, sünnet ve açılış için kart hazırlar. Linki WhatsApp'tan gönderirsiniz.", "davetiye")),
      h("ul.guven", { "aria-label": "Almadan önce" },
        h("li", {}, h("b", {}, "Önce deneyin"), h("a", { href: "../kasa-dene/" }, "Kasayı"), " ve ", h("a", { href: "../davetiye-dene/" }, "davetiyeyi"), " ücretsiz deneyin; yayın oyunlarının her biri ", h("a", { href: "../#satis" }, "10 dakika ücretsiz"), ". Programların ekran görüntüleri ürün sayfalarında."),
        h("li", {}, h("b", {}, "Aklınıza takılanı sorun"), h("a", { href: WA, target: "_blank", rel: "noopener" }, "WhatsApp: +90 530 768 07 05")),
        h("li", {}, h("b", {}, "Kurulumda yalnız değilsiniz"), "Takılırsanız WhatsApp'tan yazın, birlikte kuralım."),
        h("li", {}, h("b", {}, "Tek ödeme, abonelik yok"), "Kayıtlarınız kendi bilgisayarınızda durur, bize gelmez.")),
      h("section", {}, h("div.bas", {}, h("h2", {}, "Paketler")), h("div.paketler", {}, PAKETLER.map(paketKarti))),
      KATEGORILER.map(([k, ad]) => { const l = urunler.filter((u) => u.kategori === k); return h("section", {}, h("div.bas", {}, h("h2", {}, ad), h("a", { href: "#/k/" + k }, `${l.length} programın hepsi`)), raf(l.slice(0, 5))); }),
      teslimat(true),
    ];
  }
  let suz = { fiyat: "", sira: "", exe: false };
  function liste(baslik, kaynak, kategori, bos) {
    const kutu = h("div"), sayi = h("p.sayi", { role: "status" });
    const doldur = () => {
      const [, , alt, enUst] = FIYATLAR.find((f) => f[0] === suz.fiyat);
      const l = kaynak.filter((u) => u.fiyat >= alt && u.fiyat <= enUst && (!suz.exe || u.ozellik.some((o) => o.includes("EXE"))));
      if (suz.sira) l.sort((a, b) => (suz.sira === "ad" ? a.ad.localeCompare(b.ad, "tr") : (suz.sira === "artan" ? 1 : -1) * (a.fiyat - b.fiyat)));
      sayi.textContent = l.length ? `${l.length} program` : "";
      kutu.replaceChildren(l.length ? raf(l) : h("div.bos", {}, h("p", {}, kaynak.length ? "Bu filtrelere uyan program yok." : bos), kaynak.length ? h("button.dugme.ikinci", { type: "button", onclick: () => { suz = { fiyat: "", sira: suz.sira, exe: false }; ciz(); } }, "Filtreleri temizle") : h("a.dugme", { href: "#/k/hepsi" }, "Bütün programlar")));
      ust();
    };
    doldur();
    const siralama = h("select", { "aria-label": "Sırala", onchange: (o) => { suz.sira = o.target.value; doldur(); } }, [["", "Önerilen sıra"], ["artan", "Önce ucuz"], ["azalan", "Önce pahalı"], ["ad", "Ada göre"]].map(([v, a]) => h("option", { value: v, selected: v === suz.sira }, a)));
    return [yol([baslik]), h("div.liste", {},
      h("details.suzgec", { open: innerWidth > 860 }, h("summary", {}, "Filtrele"),
        h("fieldset", {}, h("legend", {}, "Kategori"), [["hepsi", "Bütün programlar"], ...KATEGORILER].map(([k, ad]) => h("a", { href: "#/k/" + k, ...(k === kategori && { "aria-current": "page" }) }, ad))),
        h("fieldset", {}, h("legend", {}, "Fiyat"), FIYATLAR.map(([v, ad]) => h("label", {}, h("input", { type: "radio", name: "fiyat", checked: suz.fiyat === v, onchange: () => { suz.fiyat = v; doldur(); } }), ad))),
        h("fieldset", {}, h("legend", {}, "Çalışma şekli"), h("label", {}, h("input", { type: "checkbox", checked: suz.exe, onchange: (o) => { suz.exe = o.target.checked; doldur(); } }), "Windows EXE'si olanlar"))),
      h("div", {}, h("div.bas", {}, h("div", {}, h("h1", {}, baslik), sayi), siralama), kutu))];
  }
  const ara = (q) => { const s = kucuk(q).split(/\s+/).filter(Boolean); return urunler.map((u) => { const ad = kucuk(u.ad), hepsi = kucuk([u.ad, u.kime, u.tanim, kategoriAdi(u.kategori), ...u.ozellik].join(" ")); return [u, s.every((x) => hepsi.includes(x)) ? (s.some((x) => ad.includes(x)) ? 2 : 1) : 0]; }).filter(([, p]) => p).sort((a, b) => b[1] - a[1]).map(([u]) => u); };

  function urunSayfasi(kod) {
    const u = kalem(kod);
    if (!u) return [h("div.bos", {}, h("h1", {}, "Bu program artık satışta değil"), h("a.dugme", { href: "#/k/hepsi" }, "Bütün programlar"))];
    const p = paket(kod), temel = u.temel || kod, secenekler = surumler.filter((x) => x.temel === temel);
    const gorseller = p ? icerik(p).slice(0, 4).map((x) => [x.kod, x.ad]) : EK_GORSEL[temel] || [[temel, u.ad]];
    const buyuk = gorsel(gorseller[0][0], `${gorseller[0][1]} ekran görüntüsü`, false), altYazi = h("figcaption", {}, gorseller[0][1]);
    const kucukler = gorseller.length > 1 && h("div.kucukler", {}, gorseller.map(([g, ad], i) => h("button", { type: "button", "aria-pressed": !i, "aria-label": ad, onclick: (o) => { buyuk.src = `img/${g}.webp`; buyuk.alt = `${ad} ekran görüntüsü`; altYazi.textContent = ad; kucukler.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === o.currentTarget)); } }, gorsel(g, ""))));
    const exe = !p && u.ozellik.some((o) => o.includes("EXE")), uygunPaket = !p && PAKETLER.find((x) => x.grup === u.grup);
    const bilgi = p ? [] : [["Kimler için", u.kime], ["Çalıştığı yer", u.temel ? "Kasa: Windows 10 ve 11. Sipariş: Android uygulaması ya da aynı ağdaki tarayıcı" : exe ? "Windows 10 ve 11 (EXE). Mac için HTML dosyası da gelir" : "Windows ve Mac: Chrome ya da Edge"], ["İnternet", kod === "davetiye" ? "İndirirken ve davetli linki açarken gerekir" : "Yalnızca indirirken gerekir"], ["Kayıtlar", "Bilgisayarınızda durur, bize gelmez"], ["Ödeme", "Tek sefer, abonelik yok"], ["Dil", "Türkçe"]];
    return [p ? yol([u.ad]) : yol([kategoriAdi(u.kategori), "#/k/" + u.kategori], [u.ad]),
      h("div.detay", {}, h("figure", {}, kod === "davetiye" && h("div.tanitim", {}, canliVideo(true), h("small", {}, "31 şablonun hepsi hareketli")), h("div.buyuk", {}, buyuk), altYazi, kucukler),
        h("div", {}, h("h1", {}, u.ad), h("p.tanim", {}, u.tanim),
          secenekler.length > 0 && h("div.surumler", { role: "group", "aria-label": "Sürüm seçin" }, [[urun(temel), "Standart"], ...secenekler.map((x) => [x, x.surum])].map(([x, ad]) => h("a", { href: "#/urun/" + x.kod, ...(x.kod === kod && { "aria-current": "true" }) }, h("b", {}, ad), h("span", {}, tl(x.fiyat))))),
          h("b.fiyat", {}, tl(u.fiyat)), h("small", {}, "Tek ödeme. Gösterilen fiyat ödeyeceğiniz toplam tutardır."),
          h("div.sira", {}, h("button.dugme.sari", { type: "button", onclick: () => ekle(kod, true) }, "Hemen al"), sepetDugmesi(kod), (kod === "davetiye" || temel === "pos") && h("a.dugme.ikinci", { href: kod === "davetiye" ? "../davetiye-dene/" : "../kasa-dene/" }, "Ücretsiz dene"), !p && !u.temel && kalp(kod)),
          h("ul.sozler", {}, h("li", {}, h("b", {}, "En geç 24 saatte teslim"), "Ödeme hesaba geçince indirme açılır"), h("li", {}, h("b", {}, "WhatsApp destek"), "Kurulumda takılırsanız yazın"), h("li", {}, h("b", {}, "Teslimden sonra iade yok"), h("a", { href: "../software-satis.html" }, "Satış koşulları"))),
          uygunPaket && h("p.oneri", {}, h("span", {}, `${uygunPaket.ad} içinde ${icerik(uygunPaket).length} program ${tl(uygunPaket.fiyat)}.`), h("a", { href: "#/urun/" + uygunPaket.kod }, "Paketi gör")))),
      p ? h("section", {}, h("h2", {}, "Paketin içindekiler"), raf(icerik(p)))
        : [h("div.bilgi", {}, h("section", {}, h("h2", {}, "Neler yapar?"), h("ul.ozellik", {}, u.ozellik.map((o) => h("li", {}, o)))), h("section", {}, h("h2", {}, "Bilmeniz gerekenler"), h("dl", {}, bilgi.map(([a, b]) => h("div", {}, h("dt", {}, a), h("dd", {}, b)))))),
          temel === "pos" && h("p.uyari", {}, "AKK Kasa mali cihaz değildir. Bastığı fiş bilgi amaçlıdır; yazarkasa fişi, e-Arşiv fatura ya da Z raporu yerine geçmez. Yasal belgenizi yine yazarkasanızdan ya da e-Arşiv'den kesin. Kart çekimi POS cihazınızdan yapılır; program cihaza bağlanmaz. " + (u.temel ? "Kayıtlar tek kasa bilgisayarında durur; telefonlar ona yerel ağdan bağlanır, kasa açık olmalıdır. Bağlantı şifrelenmez, misafir Wi-Fi'ından ayrı bir ağ kullanın. " : "Tek bilgisayarda çalışır, ") + "Şubeler arası eşleme yoktur."),
          h("section", {}, h("h2", {}, "Benzer programlar"), raf(urunler.filter((x) => x.kategori === u.kategori && x.kod !== kod).slice(0, 4)))]];
  }

  const ONAY = "Programların ve lisans anahtarlarının hemen teslim edilmesini istiyorum; teslimden sonra cayma hakkımın olmayacağını ve ücret iadesi yapılmayacağını biliyor ve onaylıyorum.";
  let onayli = false;
  const oyunAdresi = (k) => oyun(k) && "../#" + ({ "oyun-dusmesakin": "satis", "oyun-konak": "konak", "oyun-kelime": "kelime", "oyun-halay": "halay", "oyun-paketi": "satis" }[oyun(k).temel] || "yaris");
  // Sepette ne varsa onun sözleşmesi.
  function sozlesmeler() {
    const sayfa = (x) => { const k = oyun(x)?.temel || x; return !oyun(x) ? "software" : k === "oyun-konak" ? "konak" : k === "oyun-kelime" ? "kelimeavi" : k === "oyun-halay" ? "halay" : k === "oyun-dusmesakin" ? "dusmesakin" : "yaris"; };
    const adlar = { software: "Program", dusmesakin: "Düşme Sakın!", konak: "Karanlık Konak", kelimeavi: "Kelime Avı", halay: "Halay", yaris: "Yarış oyunları" };
    const liste = [...new Set(sepet.flatMap((k) => oyun(k)?.icinde || [k]).map(sayfa))];
    return liste.map((x, i) => [i ? ", " : "", h("a", { href: `../${x}-satis.html`, target: "_blank", rel: "noopener" }, liste.length > 1 ? `${adlar[x]} satış sözleşmesi` : "Satış sözleşmesini")]);
  }
  // Hoş geldin kuponu: burada yalnız gösterilir, indirimi sunucu hesaplar ve koşulu denetler.
  const KUPON = "HOSGELDIN10";
  const kuponVar = () => { try { return localStorage.getItem("akk-kupon") === KUPON; } catch { return false; } };
  const kuponYaz = (v) => { try { v ? localStorage.setItem("akk-kupon", v) : localStorage.removeItem("akk-kupon"); } catch { /* gizli pencere */ } };
  function kuponAlani() {
    if (kuponVar()) return h("p.kupon", {}, `Kupon ${KUPON}: -${tl(Math.floor(toplam() / 10))} `, h("button.metin", { type: "button", onclick: () => { kuponYaz(""); ciz(); } }, "Kaldır"));
    const g = h("input", { type: "text", name: "kupon", placeholder: "Kupon kodu", "aria-label": "Kupon kodu" }), uyari = h("small", { role: "alert" });
    return h("form.kupon", { onsubmit: (o) => { o.preventDefault(); if (g.value.trim().toUpperCase() !== KUPON) { uyari.textContent = "Kupon geçersiz."; return; } kuponYaz(KUPON); ciz(); } }, g, h("button.dugme.ikinci", {}, "Uygula"), uyari);
  }
  window.addEventListener("akk-kupon", () => ciz());
  function sepetSayfasi() {
    if (!sepet.length) return [h("div.bos", {}, h("h1", {}, "Sepetiniz boş"), h("p", {}, "Beğendiğiniz programları ekleyin, tek seferde alın."), h("a.dugme", { href: "#/k/hepsi" }, "Programlara bak"))];
    const cikar = (k) => { sepet = sepet.filter((x) => x !== k); sakla("akk-sepet", sepet); ciz(); };
    // Sepettekiler paketten pahalıysa söyle.
    const uygun = PAKETLER.find((p) => !sepet.includes(p.kod) && !kapsayan(p.kod) && sepet.filter((k) => icerik(p).some((u) => u.kod === k) || (!p.grup && paket(k))).reduce((t, k) => t + kalem(k).fiyat, 0) > p.fiyat);
    const hata = h("p.hata", { role: "alert" });
    const siparis = h("button.dugme.sari.genis", { type: "button", onclick: async () => {
      if (!onayli) { hata.textContent = "Devam etmek için satış sözleşmesini onaylayın."; return; }
      if (!eposta) { donus = "#/sepet"; location.hash = "#/hesap"; return; }
      siparis.disabled = true; hata.textContent = "";
      try {
        const s = await uye.cagir({ islem: "siparis", kalemler: sepet, onay: true, kupon: kuponVar() ? KUPON : "" });
        kuponYaz("");
        sepet = []; onayli = false; sakla("akk-sepet", sepet); yeniSiparis = s.no; location.hash = "#/siparislerim";
      } catch (e) { if (/kupon/i.test(e.message)) { kuponYaz(""); alert(e.message); ciz(); return; } hata.textContent = e.message; siparis.disabled = false; }
    } }, eposta ? "Siparişi ver" : "Giriş yap ve sipariş ver");
    return [h("h1", {}, "Sepetim"), h("div.sepet", {},
      h("div", {}, h("ul.kalemler", {}, sepet.map((k) => h("li", {}, h("a", { href: oyunAdresi(k) || "#/urun/" + k }, oyun(k) ? h("img", { src: "../assets/" + oyun(k).resim, alt: "", width: 1200, height: 750 }) : gorsel(paket(k) ? icerik(paket(k))[0].kod : k, "")), h("div", {}, h("a", { href: oyunAdresi(k) || "#/urun/" + k }, kalem(k).ad), h("small", {}, oyun(k) ? oyun(k).not : paket(k) ? `${icerik(paket(k)).length} program` : urun(k).kime)), h("b", {}, tl(kalem(k).fiyat)), h("button.metin", { type: "button", onclick: () => cikar(k), "aria-label": `${kalem(k).ad} çıkar` }, "Çıkar")))),
        uygun && h("p.oneri", {}, h("span", {}, `${uygun.ad} ${tl(uygun.fiyat)}: sepetinizden daha ucuz, ${icerik(uygun).length} program içerir.`), h("button.dugme", { type: "button", onclick: () => { ekle(uygun.kod, true); ciz(); } }, "Pakete geç"))),
      h("aside.ozet", {}, h("h2", {}, "Sipariş özeti"), h("p.toplam", {}, `${sepet.length} ürün`, h("b.fiyat", {}, tl(toplam() - (kuponVar() ? Math.floor(toplam() / 10) : 0)))),
        kuponAlani(),
        h("label.onay", {}, h("input", { type: "checkbox", checked: onayli, onchange: (o) => { onayli = o.target.checked; hata.textContent = ""; } }), h("span", {}, sozlesmeler(), " okudum. ", ONAY)),
        hata, siparis, h("small", {}, "Siparişten sonra hesap bilgisi sayfada görünür. Ödeme havale ya da EFT ile yapılır; kart bilgisi istenmez.")))];
  }

  /* ---- Hesap ---- */
  let donus = null, yeniSiparis = null, kip = "giris";
  const yukleniyor = () => [h("p.bos", { role: "status" }, "Yükleniyor…")];
  function girisSayfasi() {
    const hata = h("p.hata", { role: "alert" }), iyi = h("p", { role: "status" }), kayit = kip === "kayit";
    const e = h("input", { type: "email", name: "email", autocomplete: "email", required: true }), p = h("input", { type: "password", name: "password", autocomplete: kayit ? "new-password" : "current-password", minLength: 6, required: true });
    const b = h("button.dugme.genis", {}, kayit ? "Üye ol" : "Giriş yap");
    const sekme = (k, ad) => h("button", { type: "button", "aria-pressed": kip === k, onclick: () => { kip = k; ciz(); } }, ad);
    return [h("form.kutu.giris", { onsubmit: async (o) => {
      o.preventDefault(); hata.textContent = ""; b.disabled = true;
      try { await (await uyelik())[kayit ? "kaydol" : "gir"](e.value.trim(), p.value); if (donus) { location.hash = donus; donus = null; } } catch (x) { hata.textContent = x.message; b.disabled = false; }
    } }, h("div.sekme", {}, sekme("giris", "Giriş yap"), sekme("kayit", "Üye ol")), h("h1", {}, kayit ? "Üye olun" : "Hoş geldiniz"),
      h("p", {}, kayit ? "Siparişinizi izleyin, programlarınızı hesabınızdan indirin." : "Siparişleriniz ve indirmeleriniz hesabınızda. Oyun hesabınız varsa aynı e-postayla girebilirsiniz."),
      h("label", {}, "E-posta", e), h("label", {}, kayit ? "Parola (en az 6 karakter)" : "Parola", p), hata, iyi, b,
      kayit ? h("small", {}, "Yalnızca e-postanız ve siparişleriniz tutulur. ", h("a", { href: "../software-gizlilik.html", target: "_blank", rel: "noopener" }, "Gizlilik ve KVKK aydınlatma metni"))
        : h("button.metin", { type: "button", onclick: async () => { hata.textContent = iyi.textContent = ""; try { await (await uyelik()).sifirla(e.value.trim()); iyi.textContent = `${e.value.trim()} adresiyle hesap varsa sıfırlama e-postası gelir. Gelmezse yazımı ve Spam klasörünü kontrol edin.`; } catch (x) { hata.textContent = x.message; } } }, "Parolamı unuttum"))];
  }
  const kopyala = (metin, ne) => navigator.clipboard.writeText(metin).then(() => bildir(ne + " kopyalandı"), () => bildir("Kopyalanamadı, elle seçin"));
  const satir = (ad, deger, kopya = deger) => h("div", {}, h("dt", {}, ad), h("dd", {}, h("span", {}, deger), h("button.metin", { type: "button", onclick: () => kopyala(kopya, ad) }, "Kopyala")));
  const secilenBanka = {};
  function odemeKutusu(s, hesaplar) {
    if (!hesaplar.length) return h("p.adim", {}, "Hesap bilgisi henüz hazır değil. Biraz sonra \"Durumu yenile\"ye basın ya da WhatsApp destekten yazın.");
    const hesap = hesaplar.find((x) => x.iban === secilenBanka[s.no]) || hesaplar[0];
    // Aynı bankadan iki hesap varsa IBAN'ın son 4 hanesiyle ayrılır.
    const etiket = (x, i) => { const ad = x.banka || `Hesap ${i + 1}`; return hesaplar.filter((y) => y.banka === x.banka).length > 1 ? `${ad} …${x.iban.slice(-4)}` : ad; };
    const kutu = h("div.odeme", {}, h("h3", {}, "Ödemeyi bu hesaba yapın"),
      hesaplar.length > 1 && h("div.bankalar", { role: "group", "aria-label": "Banka seçin" }, hesaplar.map((x, i) =>
        h("button", { type: "button", "aria-pressed": String(x === hesap), onclick: () => { secilenBanka[s.no] = x.iban; const yeni = odemeKutusu(s, hesaplar); kutu.replaceWith(yeni); yeni.querySelector('[aria-pressed="true"]').focus(); } }, etiket(x, i)))),
      h("dl", {}, satir("IBAN", hesap.iban.replace(/(.{4})/g, "$1 ").trim(), hesap.iban), satir("Alıcı adı", hesap.ad), hesap.banka && h("div", {}, h("dt", {}, "Banka"), h("dd", {}, hesap.banka)),
        satir("Tutar", tl(s.toplam), String(s.toplam)), satir("Açıklama", s.no)),
      h("small", {}, "Açıklama kısmına sipariş numarasını yazın. Hesap bilgisi yalnızca bu sayfada verilir; mesajla gelen başka bir IBAN'a ödeme yapmayın."));
    return kutu;
  }
  const anahtarKutusu = (s) => h("div.anahtarlar", {}, s.anahtarlar.map((a) => h("div", {}, h("b", {}, a.ad),
    h("div.sira", {}, h("code", {}, a.anahtar), h("button.metin", { type: "button", onclick: () => kopyala(a.anahtar, "Lisans anahtarı") }, "Kopyala")),
    h("div.sira", {}, h("a", { href: `../indir/${oyun(a.kod)?.dosya}-kurulum.exe`, download: "" }, "Kurulum dosyasını indir"),
      h("small", {}, a.bitis ? `Son gün ${new Date(a.bitis).toLocaleDateString("tr-TR")}` : a.gun === 0 ? "Süresiz" : `${a.gun || 14} gün; süre ilk girişte başlar`)))),
    h("small", {}, "Oyunu açın, bu hesabın e-postasıyla giriş yapıp anahtarı yazın. Karanlık Konak yalnızca anahtar ister."));
  function siparisler(kutu) {
    const yenile = () => uye.cagir({ islem: "siparislerim" }).then(({ hesaplar, siparisler: l }) => {
      kutu.replaceChildren(...(l.length ? l.map((s) => {
        const [ad, renk] = DURUM[s.durum], hata = h("p.hata", { role: "alert" });
        const is = async (b, fn) => { b.disabled = true; hata.textContent = ""; try { await fn(); } catch (x) { hata.textContent = x.message; } b.disabled = false; };
        const bekliyor = s.durum === "bekliyor";
        return h("article.siparis" + (s.no === yeniSiparis ? ".yeni" : ""), {}, h("div.bas", {}, h("div", {}, h("b", {}, s.no), h("small", {}, new Date(s.olusturma).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }))), h("span.durum." + renk, {}, ad)),
          h("p", {}, s.kalemler.map((k) => k.ad).join(", "), h("b", {}, tl(s.toplam))),
          bekliyor && odemeKutusu(s, hesaplar),
          bekliyor && h("p.adim", { role: "status" }, s.odendiDedi ? "Ödeme bildiriminizi aldık. Hesabı kontrol edip en geç 24 saat içinde onaylayacağız." : "Parayı gönderince \"Ödemeyi yaptım\"a basın, bize haber gelsin."),
          s.anahtarlar.length > 0 && anahtarKutusu(s),
          s.durum === "hazir" && h("p.adim", {}, "Programları kullanacağınız bilgisayardan indirin. Paket bir kez indirilir."),
          s.durum === "suresi-doldu" && h("p.adim", {}, "WhatsApp destekten sipariş numaranızla yazın, indirmeyi yeniden açalım."), hata,
          h("div.sira", {}, bekliyor && [!s.odendiDedi && h("button.dugme.sari", { type: "button", onclick: (o) => is(o.currentTarget, async () => { await uye.cagir({ islem: "odedim", no: s.no }); await yenile(); }) }, "Ödemeyi yaptım"),
              h("button.dugme.ikinci", { type: "button", onclick: (o) => is(o.currentTarget, yenile) }, "Durumu yenile"),
              !s.odendiDedi && h("button.metin", { type: "button", onclick: (o) => confirm(`${s.no} iptal edilsin mi?`) && is(o.currentTarget, async () => { await uye.cagir({ islem: "iptal", no: s.no }); await yenile(); }) }, "Siparişi iptal et")],
            s.durum === "hazir" && h("button.dugme.sari", { type: "button", onclick: (o) => is(o.currentTarget, async () => { const { adres } = await uye.cagir({ islem: "indir", no: s.no }); location.href = "indir.html#" + adres.split("#")[1]; }) }, "Programları indir")));
      }) : [h("div.bos", {}, h("p", {}, "Henüz siparişiniz yok."), h("a.dugme", { href: "#/k/hepsi" }, "Programlara bak"))]));
    }).catch((x) => kutu.replaceChildren(h("p.hata", { role: "alert" }, x.message), h("button.dugme.ikinci", { type: "button", onclick: yenile }, "Yeniden dene")));
    return yenile();
  }
  function hesapSayfasi() {
    if (!uye) { uyelik().then(ciz, (x) => govde.replaceChildren(h("div.bos", {}, h("p.hata", { role: "alert" }, x.message), h("button.dugme", { type: "button", onclick: ciz }, "Yeniden dene")))); return yukleniyor(); }
    if (!eposta) return girisSayfasi();
    const kutu = h("div", {}, yukleniyor()), hata = h("p.hata", { role: "alert" });
    siparisler(kutu);
    return [yeniSiparis && h("p.uyari.iyi", { role: "status" }, `Siparişiniz alındı: ${yeniSiparis}. Ödeme bilgisi aşağıda.`), h("div.hesap", {},
      h("section", {}, h("h1", {}, "Siparişlerim"), kutu),
      h("aside.ozet", {}, h("h2", {}, "Hesabım"), h("p", {}, eposta), h("button.dugme.ikinci.genis", { type: "button", onclick: () => uye.cik() }, "Çıkış yap"),
        h("details", {}, h("summary", {}, "Hesabımı sil"), h("p", {}, "E-postanız ve ödenmemiş siparişleriniz silinir. Yasal satış kaydı kimliğiniz olmadan kalır."), hata, h("button.metin", { type: "button", onclick: async (o) => { if (!confirm("Hesabınız kalıcı olarak silinsin mi?")) return; const b = o.currentTarget; b.disabled = true; try { await uye.cagir({ islem: "hesapSil" }); await uye.cik(); bildir("Hesabınız silindi"); } catch (x) { hata.textContent = x.message; b.disabled = false; } } }, "Hesabı kalıcı olarak sil"))))];
  }
  function teslimat(kisa) {
    const adimlar = [["Sipariş verin", "Üye olup sepeti onaylayın; hesap bilgisi sayfada görünür."], ["Havale ya da EFT yapın", "Açıklamaya sipariş numaranızı yazıp \"Ödemeyi yaptım\"a basın."], ["İndirme açılsın", "Ödeme onaylanınca en geç 24 saat içinde Siparişlerim sayfasında."], ["Bilgisayara kurun", "ZIP dosyasını açın, programa çift tıklayın."]];
    const soru = (s, c) => h("details", {}, h("summary", {}, s), h("p", {}, c));
    return h("section.teslimat", {}, h(kisa ? "h2" : "h1", {}, "Nasıl alırsınız?"), h("ol", {}, adimlar.map(([a, b]) => h("li", {}, h("b", {}, a), b))),
      h("div.sorular", {}, soru("Telefonda çalışır mı?", "Programlar bilgisayar için hazırlandı. Windows'ta EXE ile, Mac'te Chrome ya da Edge ile açılır."), soru("Kayıtlarım nerede duruyor?", "Yalnızca kendi bilgisayarınızda. Tarayıcı verilerini silerseniz kayıtlar da gider; bu yüzden \"Yedek al\" düğmesini kullanın."),
        soru("Windows uyarı gösterirse?", "Programlar imzasız olduğundan ilk açılışta uyarı çıkabilir. \"Ek bilgi\", sonra \"Yine de çalıştır\" deyin."), soru("İndirme yarım kaldı, ne yapacağım?", "WhatsApp destekten sipariş numaranızla yazın, indirmeyi yeniden açalım."), soru("İade var mı?", "Program teslim edildikten sonra iade yoktur. Ayrıntı satış koşullarında.")));
  }

  /* ---- Yönlendirme ---- */
  function ciz() {
    const [, sayfa = "", ...kalan] = location.hash.split("/"), deger = decodeURIComponent(kalan.join("/"));
    let baslik = "AKK Software", icerikler;
    if (sayfa === "urun") { icerikler = urunSayfasi(deger); baslik = kalem(deger)?.ad || baslik; }
    else if (sayfa === "k") { baslik = kategoriAdi(deger) || "Bütün programlar"; icerikler = liste(baslik, urunler.filter((u) => deger === "hepsi" || u.kategori === deger), deger, ""); }
    else if (sayfa === "ara") { baslik = `"${deger}" için sonuçlar`; icerikler = liste(baslik, ara(deger), "", "Aramanıza uyan program yok. Başka bir sözcük deneyin."); }
    else if (sayfa === "favoriler") { baslik = "Favorilerim"; icerikler = liste(baslik, urunler.filter((u) => favori.includes(u.kod)), "", "Henüz favoriniz yok. Kartlardaki kalbe basın."); }
    else if (sayfa === "al") { if (kalem(deger)) ekle(deger); location.replace("#/sepet"); return; }
    else if (sayfa === "sepet") { baslik = "Sepetim"; icerikler = sepetSayfasi(); }
    else if (sayfa === "hesap" || sayfa === "siparislerim") { baslik = "Hesabım"; icerikler = hesapSayfasi(); }
    else if (sayfa === "teslimat") { baslik = "Teslimat ve ödeme"; icerikler = [teslimat()]; }
    else icerikler = anasayfa();
    govde.replaceChildren(...icerikler.flat(9).filter(Boolean));
    document.title = sayfa ? `${baslik} | AKK Software` : "AKK Software: kasa, stok, veresiye ve işletme programları";
    $("#kategoriler").replaceChildren(...[["hepsi", "Bütün programlar"], ...KATEGORILER].map(([k, ad]) => h("a", { href: "#/k/" + k, ...(sayfa === "k" && deger === k && { "aria-current": "page" }) }, ad)));
    if (sayfa !== "ara") $("#ara").value = "";
    ust();
  }
  window.addEventListener("hashchange", () => { if (!/^#\/(siparislerim|hesap)/.test(location.hash)) yeniSiparis = null; ciz(); window.scrollTo(0, 0); govde.focus({ preventScroll: true }); });

  /* ---- Arama önerileri ---- */
  const kutu = $("#ara"), oneriler = $("#oneriler");
  const kapat = () => { oneriler.hidden = true; };
  kutu.addEventListener("input", () => {
    const q = kutu.value.trim(), l = q ? ara(q).slice(0, 6) : [];
    oneriler.replaceChildren(...l.map((u) => h("li", {}, h("a", { href: "#/urun/" + u.kod, onclick: kapat }, gorsel(u.kod, ""), h("span", {}, u.ad), h("b", {}, tl(u.fiyat))))));
    oneriler.hidden = !l.length;
  });
  $("#aramaFormu").addEventListener("keydown", (o) => {
    const l = [kutu, ...oneriler.querySelectorAll("a")], i = l.indexOf(document.activeElement);
    if (o.key === "Escape") kapat();
    if ((o.key === "ArrowDown" || o.key === "ArrowUp") && !oneriler.hidden) { o.preventDefault(); l[(i + (o.key === "ArrowDown" ? 1 : l.length - 1)) % l.length].focus(); }
  });
  $("#aramaFormu").addEventListener("submit", (o) => { o.preventDefault(); kapat(); const q = kutu.value.trim(); if (q) location.hash = "#/ara/" + encodeURIComponent(q); });
  document.addEventListener("click", (o) => { if (!o.target.closest("#aramaFormu")) kapat(); });

  ciz();
  if (oku("akk-uye").length) uyelik().catch(() => {});
})();
