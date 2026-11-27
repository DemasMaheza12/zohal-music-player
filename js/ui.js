// ui.js  →  INTERAKSI TAMPILAN
// Sapaan, filter mood, search, night mode, hamburger, tampilan full

// sapaan sesuai jam
const greetEl = document.getElementById("greet");
if (greetEl) {
  const jam = new Date().getHours();
  let sapaan = "Selamat malam";
  if (jam >= 4 && jam < 11) sapaan = "Selamat pagi";
  else if (jam >= 11 && jam < 15) sapaan = "Selamat siang";
  else if (jam >= 15 && jam < 18) sapaan = "Selamat sore";
  greetEl.textContent = sapaan;
}

// filter mood
document.querySelectorAll(".mood-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mood-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentMood = btn.dataset.mood; // baca data-mood dari HTML
    renderPlaylist();
  });
});

// search
searchInput?.addEventListener("input", renderPlaylist);

// night / light mode (disimpan biar kebawa ke halaman lain)
const themeBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("zohal-theme") === "light") {
  document.body.classList.add("light");
  if (themeBtn) themeBtn.textContent = "☀️";
}

themeBtn?.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeBtn.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("zohal-theme", isLight ? "light" : "dark");
});

// hamburger menu (HP)
document.getElementById("menu-toggle")?.addEventListener("click", () => {
  document.getElementById("sidebar")?.classList.toggle("open");
});

// tampilan full (tombol ▲ di player bar)
const fullview = document.getElementById("fullview");
const expandBtn = document.getElementById("expand-btn");

function bukaFull() {
  fullview?.classList.add("open");
  document.body.classList.add("full-open"); // halaman belakang nggak ke-scroll
  if (expandBtn) {
    expandBtn.textContent = "▼";
    expandBtn.setAttribute("aria-label", "Tutup tampilan penuh");
  }
}

function tutupFull() {
  fullview?.classList.remove("open");
  document.body.classList.remove("full-open");
  if (expandBtn) {
    expandBtn.textContent = "▲";
    expandBtn.setAttribute("aria-label", "Buka tampilan penuh");
  }
}

expandBtn?.addEventListener("click", () => {
  fullview?.classList.contains("open") ? tutupFull() : bukaFull();
});

// tekan Esc buat nutup
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") tutupFull();
});
