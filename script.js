// 1. Ambil elemen-elemen yang dibutuhkan
const halaman1 = document.getElementById("halaman1");
const halaman2 = document.getElementById("halaman2");
const halaman3 = document.getElementById("halaman3");
const tombolOpen = document.getElementById("tombol-open");
const tombolSurat = document.getElementById("tombol-surat");
const lagu = document.getElementById("lagu");

// 2. Fungsi pindah halaman: halaman lama memudar, halaman baru muncul halus
function pindahHalaman(dari, ke) {
  dari.classList.add("keluar");          // a. halaman lama memudar (0,5 detik)

  setTimeout(function () {
    dari.classList.add("tersembunyi");   // b. setelah pudar, sembunyikan
    dari.classList.remove("keluar");
    window.scrollTo(0, 0);
    ke.classList.remove("tersembunyi");  // c. tampilkan halaman baru
    ke.classList.add("masuk");           //    dengan animasi muncul halus
  }, 500);
}

// 3. Tombol OPEN: putar lagu, pindah ke halaman 2, confetti
tombolOpen.addEventListener("click", function () {
  lagu.play().catch(function () {});   // HP hanya mengizinkan lagu diputar setelah ada ketukan
  pindahHalaman(halaman1, halaman2);
  setTimeout(tembakConfetti, 600);   // confetti setelah halaman 2 muncul
});

// 4. Amplop: pindah ke halaman 3 (surat)
tombolSurat.addEventListener("click", function () {
  pindahHalaman(halaman2, halaman3);
});

// 5. Confetti: 80 kepingan warna-warni yang jatuh
function tembakConfetti() {
  const warna = ["#b6ff00", "#111111", "#ffffff", "#8b7bff", "#ff6fa5"];

  for (let i = 0; i < 80; i++) {
    const keping = document.createElement("div");
    keping.className = "confetti";
    keping.style.left = Math.random() * 100 + "vw";
    keping.style.background = warna[Math.floor(Math.random() * warna.length)];
    keping.style.animationDuration = 2 + Math.random() * 2 + "s";
    keping.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(keping);
    setTimeout(function () { keping.remove(); }, 5000);
  }
}

// 6. Carousel: tandai foto yang sedang di tengah dengan kelas "aktif"
const semuaSlide = document.querySelectorAll(".carousel .slide");

const pengamatSlide = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("aktif");     // di tengah: membesar
    } else {
      entry.target.classList.remove("aktif");  // keluar tengah: mengecil
    }
  });
}, {
  root: document.querySelector(".carousel"),
  threshold: 0.7   // dianggap "di tengah" kalau 70% fotonya terlihat
});

semuaSlide.forEach(function (slide) {
  pengamatSlide.observe(slide);
});

// 7. Dua tombol lagu di halaman 3 (hanya satu lagu berputar dalam satu waktu)
const tombolMusik = document.getElementById("tombol-musik");
const tombolMonokrom = document.getElementById("tombol-monokrom");
const monokrom = document.getElementById("monokrom");

function perbaruiTombol() {
  tombolMusik.textContent = lagu.paused ? "▶ putar lagu NCT WISH" : "⏸ pause lagu NCT WISH";
  tombolMonokrom.textContent = monokrom.paused ? "▶ putar Monokrom" : "⏸ pause Monokrom";
}

tombolMusik.addEventListener("click", function () {
  if (lagu.paused) {
    monokrom.pause();   // hentikan lagu lain dulu
    lagu.play();
  } else {
    lagu.pause();
  }
  perbaruiTombol();
});

tombolMonokrom.addEventListener("click", function () {
  if (monokrom.paused) {
    lagu.pause();       // hentikan lagu NCT WISH dulu
    if (monokrom.currentTime === 0) {
      monokrom.currentTime = 3;   // mulai dari detik ke-5
    }
    monokrom.play();
  } else {
    monokrom.pause();
  }
  perbaruiTombol();
});
