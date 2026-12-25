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
  WHATSAPP İLE SATIŞ
  ------------------
  whatsapp: Ülke koduyla, başında + ve boşluk olmadan. Örnek: "905xxxxxxxxx"
            Boşsa sipariş düğmesi kapalı durur.
  satista:  false iken düğme "Çıkınca haber ver" olur, true yapınca "WhatsApp'tan sipariş ver".
  fiyat:    Görünmesini istediğin gibi yaz. Örnek: "1.499 TL". Boşsa sitede fiyat yazmaz.
  IBAN'ı buraya yazma: bu dosya herkese açık, IBAN müşteriye WhatsApp'tan verilir.
*/
window.SHOP = {
  whatsapp: "905307680705",
  // Açılışta çıkan paket penceresi. goster: false yaparsan kapanır.
  paket: { goster: true, ad: "4 oyun yayıncı paketi", fiyat: "800 TL" },
  products: {
    dusmesakin: { ad: "Düşme Sakın!", satista: true, fiyat: "249 TL" },
    konak: { ad: "Karanlık Konak", satista: true, fiyat: "249 TL" },
    kelime: { ad: "Kelime Avı", satista: true, fiyat: "249 TL" },
    halay: { ad: "Halay", satista: true, fiyat: "249 TL" },
    meydan: { ad: "Meydan Yarışı", satista: true, fiyat: "249 TL" },
    taraftar: { ad: "Taraftar Yarışı", satista: true, fiyat: "249 TL" },
    memleket: { ad: "Memleket Yarışı", satista: true, fiyat: "249 TL" },
  },
};
