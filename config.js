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
