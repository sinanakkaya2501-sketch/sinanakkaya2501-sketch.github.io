/* Tek kullanımlık indirme sayfası. Anahtar adresin # kısmındadır; sayfayı açmak bağlantıyı harcamaz, düğme harcar. */
(function () {
  "use strict";
  var ADRES = "https://europe-west1-dusmesakin-prod.cloudfunctions.net/yazilimIndir";
  var anahtar = location.hash.slice(1);
  var $ = function (s) { return document.querySelector(s); };
  var SORUN = {
    "kullanildi": ["Bu bağlantı kullanılmış", "Her bağlantı yalnızca bir kez indirme yapar. İndirilenler klasörünüzde AKK-Software.zip dosyasına bakın."],
    "suresi-doldu": ["Bağlantının süresi dolmuş", "Sipariş numaranızla WhatsApp'tan yazın, yenisini gönderelim."],
    "iptal": ["Bu bağlantı iptal edilmiş", "WhatsApp'tan yazın, yardımcı olalım."],
    "yok": ["Bağlantı geçersiz", "Adresi eksik kopyalamış olabilirsiniz. Mesajdaki bağlantıya doğrudan tıklayın."]
  };
  function goster(baslik, aciklama) { $("#baslik").textContent = baslik; $("#aciklama").textContent = aciklama; }
  function hata(s) { var m = SORUN[s] || SORUN.yok; goster(m[0], m[1]); $("#liste").textContent = ""; $("#indir").hidden = true; }
  function iste(islem) {
    return fetch(ADRES, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ anahtar: anahtar, islem: islem }) });
  }
  function ulasilamadi() { goster("Sunucuya ulaşılamadı", "İnternet bağlantınızı denetleyip sayfayı yenileyin."); }

  if (!anahtar) return hata("yok");
  iste("durum").then(function (y) {
    return y.json().then(function (v) {
      if (!y.ok) return hata(v.sorun);
      goster("Programlarınız hazır", "İndirmeyi programları kullanacağınız bilgisayardan yapın. Bu bağlantı yalnızca bir kez indirir; son gün " + new Date(v.bitis).toLocaleDateString("tr-TR") + ".");
      v.urunler.forEach(function (ad) { var li = document.createElement("li"); li.textContent = ad; $("#liste").appendChild(li); });
      $("#indir").hidden = false;
    });
  }).catch(ulasilamadi);

  $("#indir").addEventListener("click", function () {
    var b = $("#indir");
    b.disabled = true;
    b.textContent = "Hazırlanıyor...";
    iste("indir").then(function (y) {
      if (!y.ok) return y.json().then(function (v) { hata(v.sorun); });
      return y.blob().then(function (paket) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(paket);
        a.download = "AKK-Software.zip";
        a.textContent = "İndirme başlamadıysa buraya basın";
        a.className = "yedek";
        b.after(a);
        b.hidden = true;
        goster("İndiriliyor", "ZIP dosyasına sağ tıklayıp \"Tümünü ayıkla\" deyin, sonra programa çift tıklayın. Bu sayfayı kapatırsanız bağlantı bir daha çalışmaz.");
        a.click();
      });
    }).catch(function () { b.disabled = false; b.textContent = "Programları indir"; ulasilamadi(); });
  });
})();
