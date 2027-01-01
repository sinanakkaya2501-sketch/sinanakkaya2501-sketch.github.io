// Sağdan açılan hoş geldin kuponu. Kupon sepette uygulanır; indirimi ve "ilk sipariş" koşulunu sunucu denetler.
(function () {
  var oku = function (k) { try { return localStorage.getItem(k); } catch (e) { return "1"; } };
  var yaz = function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* gizli pencere */ } };
  if (oku("akk-hosgeldin") || oku("akk-kupon")) return;
  var stil = document.createElement("style");
  stil.textContent = ".hg{position:fixed;z-index:9;right:16px;top:50%;width:min(300px,calc(100vw - 32px));transform:translate(120%,-50%);transition:transform .45s ease;background:#2B3AE0;color:#fff;border-radius:22px;padding:22px 20px;box-shadow:0 18px 50px rgba(14,17,71,.4);text-align:center}" +
    ".hg.acik{transform:translate(0,-50%)}.hg b{display:block;font-size:2.6rem;line-height:1.1;color:#FFD23F}.hg h2{margin:0;font-size:1.15rem}.hg p{margin:8px 0 14px;font-size:.9rem}" +
    ".hg button{font:inherit;font-weight:700;cursor:pointer;border:0;border-radius:999px}.hg .hg-al{background:#FFD23F;color:#0E1147;padding:12px 20px;width:100%}" +
    ".hg .hg-kapat{position:absolute;top:6px;right:8px;background:none;color:#fff;font-size:1.4rem;line-height:1;padding:6px}@media (prefers-reduced-motion:reduce){.hg{transition:none}}";
  document.head.appendChild(stil);
  var kutu = document.createElement("aside");
  kutu.className = "hg";
  kutu.setAttribute("aria-label", "Hoş geldin indirimi");
  kutu.innerHTML = '<button type="button" class="hg-kapat" aria-label="Kapat">×</button><h2>Hoş geldin indirimi</h2><b>%10</b><p>İlk siparişinizde geçerli. Kupon: <strong>HOSGELDIN10</strong></p><button type="button" class="hg-al">Kuponu uygula</button>';
  var kapat = function () { yaz("akk-hosgeldin", "1"); kutu.remove(); };
  kutu.querySelector(".hg-kapat").onclick = kapat;
  kutu.querySelector(".hg-al").onclick = function () {
    yaz("akk-kupon", "HOSGELDIN10"); yaz("akk-hosgeldin", "1");
    window.dispatchEvent(new Event("akk-kupon"));
    kutu.innerHTML = "<h2>Kupon eklendi</h2><p>Ürünü sepete attığınızda %10 indirim görünür.</p>";
    setTimeout(function () { kutu.classList.remove("acik"); setTimeout(function () { kutu.remove(); }, 500); }, 2500);
  };
  var goster = function () { document.body.appendChild(kutu); setTimeout(function () { kutu.classList.add("acik"); }, 30); };
  // Paket penceresi açıksa o kapanınca çıkar; iki pencere üst üste binmez.
  window.addEventListener("load", function () {
    setTimeout(function () {
      var k = document.getElementById("kampanya");
      if (k && k.open) k.addEventListener("close", goster, { once: true }); else goster();
    }, 2500);
  });
})();
