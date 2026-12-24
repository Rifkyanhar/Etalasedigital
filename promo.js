(function () {
  // === UBAH DI SINI ===
  var PROMO = {
    kode: "PROMO25DES",
    diskon: 0.25,
    mulai: "2026-12-24T00:00:00+07:00",
    selesai: "2026-12-31T23:59:59+07:00",
    jedaDetik: 15,
      };

  function aktif() {
    var t = Date.now();
    return t >= Date.parse(PROMO.mulai) && t <= Date.parse(PROMO.selesai);
  }

  // Teruskan kode promo ke form order saat tombol order diklik
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="pesan.html"]');
    var k = null;
    try { k = sessionStorage.getItem("np-kode"); } catch (x) {}
    if (!a || !k || !aktif()) return;
    var u = new URL(a.href);
    u.searchParams.set("promo", k);
    a.href = u.href;
  }, true);

  function mulai() {
    var css = document.createElement("style");
    css.textContent =
      "#np-bg{position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px;z-index:99999}" +
      "#np-pop{background:#b3121f;color:#fff;border:4px solid #ffd23f;border-radius:18px;max-width:340px;width:100%;padding:28px 20px;text-align:center;position:relative}" +
      "#np-pop h2{color:#ffd23f;font-size:56px;margin:0;line-height:1}" +
      "#np-pop p{color:#fff;margin:10px 0}" +
      "#np-x{position:absolute;top:6px;right:10px;background:none;border:0;color:#fff;font-size:26px;cursor:pointer}" +
      ".np-btn{background:#ffd23f;color:#222;border:0;border-radius:10px;padding:12px 16px;font-weight:700;width:100%;cursor:pointer}";
    document.head.appendChild(css);

    // Pop-up: hanya saat promo aktif, sekali per kunjungan
    function sudahLihat() {
      try { return sessionStorage.getItem("np-lihat"); } catch (e) { return null; }
    }
    if (!aktif() || sudahLihat()) return;

    setTimeout(function () {
      var bg = document.createElement("div");
      bg.id = "np-bg";
      bg.innerHTML =
        '<div id="np-pop" role="dialog" aria-modal="true">' +
        '<button id="np-x" aria-label="Tutup">×</button>' +
        "<p>Promo akhir tahun</p><h2>" + PROMO.diskon * 100 + "%</h2>" +
        "<p>Ketuk kotak untuk menyalin kode</p>" +
        '<button type="button" id="np-salin" style="width:100%;background:#fff;color:#b3121f;border:2px dashed #ffd23f;border-radius:10px;padding:12px;font-size:20px;font-weight:800;cursor:pointer">' + PROMO.kode + " ⧉</button>" +
        '<p id="np-info" aria-live="polite">Berlaku sampai 31 Desember</p>' +
        '<button class="np-btn" id="np-pakai">Pakai kode sekarang</button></div>';
      document.body.appendChild(bg);
      try { sessionStorage.setItem("np-lihat", "1"); } catch (e) {}

      function tutup() { bg.remove(); }

      // Salin kode, dengan cara cadangan untuk browser lama / in-app
      bg.querySelector("#np-salin").onclick = function () {
        var info = bg.querySelector("#np-info");
        function beres() {
          info.textContent = "✓ Kode tersalin. Tempel di kolom kode promo.";
          try { sessionStorage.setItem("np-kode", PROMO.kode); } catch (e) {}
        }
        function cadangan() {
          var t = document.createElement("textarea");
          t.value = PROMO.kode;
          document.body.appendChild(t);
          t.select();
          var ok = false;
          try { ok = document.execCommand("copy"); } catch (e) {}
          t.remove();
          if (ok) beres();
          else info.textContent = "Gagal menyalin, ketik manual: " + PROMO.kode;
        }
        if (navigator.clipboard) navigator.clipboard.writeText(PROMO.kode).then(beres, cadangan);
        else cadangan();
      };
      bg.querySelector("#np-x").onclick = tutup;
      bg.onclick = function (e) { if (e.target === bg) tutup(); };
      bg.querySelector("#np-pakai").onclick = function () {
        try { sessionStorage.setItem("np-kode", PROMO.kode); } catch (e) {}
        tutup();
        var t = document.getElementById("paket");
        if (t) t.scrollIntoView({ behavior: "smooth" });
      };
    }, PROMO.jedaDetik * 1000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mulai);
  else mulai();
})();
