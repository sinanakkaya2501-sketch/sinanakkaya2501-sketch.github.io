/*
  MAĞAZA BAĞLANTILARI
  -------------------
  Oyun marketlerde yayınlandığında linki tırnakların arasına yapıştırman yeterli.
  Boş bırakılan butonlar sitede "Yakında" olarak görünür ve tıklanamaz.

  Örnek:
    googlePlay: "https://play.google.com/store/apps/details?id=com.akkplay.kivilcim",
*/
window.STORE_LINKS = {
  kivilcim: {
    googlePlay: "",
    appStore: "https://apps.apple.com/app/id6839224243",
  },
  // Cep Okey yalnızca App Store'da (Apple ID 6841195070). Yayınlanınca bağlantıyı yapıştır:
  //   appStore: "https://apps.apple.com/app/id6841195070",
  cepokey: {
    appStore: "",
  },
  // Oto Sanayi Tycoon (Apple ID 6844694249). Yayınlanınca bağlantıyı yapıştır:
  //   appStore: "https://apps.apple.com/app/id6844694249",
  sanayi: {
    appStore: "",
  },
  // İstanbul Yaşam Simülatörü (Apple ID 6844711608). Yayınlanınca bağlantıyı yapıştır:
  //   appStore: "https://apps.apple.com/app/id6844711608",
  istsim: {
    appStore: "",
  },
};

/*
  SATIŞ
  ------------------
  whatsapp: Yalnızca destek hattı. Ülke koduyla, başında + ve boşluk olmadan. Örnek: "905xxxxxxxxx"
  satista:  false iken düğme "Çıkınca haber ver" olur, true yapınca "Satın al" (sipariş software/ mağazasında).
  Süre fiyatları index.html kartlarında, software/magaza.js ve sunucudaki oyunlar.js içinde; üçü aynı olmalı.
  IBAN'ı buraya yazma: panelde Siparişler sayfasından girilir, yalnızca sipariş veren üye görür.
*/
window.SHOP = {
  whatsapp: "905307680705",
  // Açılışta çıkan paket penceresi. goster: false yaparsan kapanır.
  paket: { goster: true, ad: "4 oyun yayıncı paketi", fiyat: "1.848 TL" },
  products: {
    dusmesakin: { ad: "Düşme Sakın!", satista: true },
    konak: { ad: "Karanlık Konak", satista: true },
    kelime: { ad: "Kelime Avı", satista: true },
    halay: { ad: "Halay", satista: true },
    meydan: { ad: "Meydan Yarışı", satista: true },
    taraftar: { ad: "Taraftar Yarışı", satista: true },
    memleket: { ad: "Memleket Yarışı", satista: true },
  },
};
