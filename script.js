// data lagu 

const songs = [
  { title: "Here Comes the Sun", artist: "The Beatles", file: "beatles_herecome", mood: "chill"},
  { title: "Hey Jude", artist: "The Beatles", file: "beatles_jeyjude", mood: "galau" },
  { title: "Let It Be", artist: "The Beatles", file: "beatles_letitbe", mood: "fokus" },
  { title: "Aku Milikmu", artist: "Dewa 19", file: "dewa_akumilikmu", mood: "galau" },
  { title: "Cintakan Membawamu Kembali", artist: "Dewa 19", file: "dewa_cintakan", mood: "semangat" },
  { title: "Satu", artist: "Dewa 19", file: "dewa_satu", mood: "semangat" },
  { title: "Yang Terlupakan", artist: "Iwan Fals", file: "iwan-yangterlupakan", mood: "galau" },
  { title: "Hati dan Paru-Paru", artist: "Lomba Sihir", file: "lb_hatidanparu", mood: "chill" }, // (cek)
  { title: "Ribuan", artist: "Lomba Sihir", file: "lb_ribuan", mood: "fokus" }, // (cek)
  { title: "Selamanya", artist: "Lomba Sihir", file: "lb_selamanya", mood: "chill" }, // (cek)
].map((song) => ({
  ...song,
  src: `assets/songs/${song.file}.mp3`,
  cover: `assets/covers/${song.file}.jpg`,
}));

// ambil elemen dari hmtl

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const shuffleBtn = document.getElementById("shuffle-btn");
const repeatBtn = document.getElementById("repeat-btn");
const progressBar = document.getElementById("progress-bar");
const volumeBar = document.getElementById("volume");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const playlistEl = document.getElementById("playlist");
const quickEl = document.getElementById("quick-access");
const sidebarLikedEl = document.getElementById("sidebar-liked");
const libraryEl = document.getElementById("library-list"); // dipakai di library.html
const searchInput = document.getElementById("search-input");
const themeBtn = document.getElementById("theme-toggle");

// state aplikasi saat ini

let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let currentMood = "semua";
let likedSongs = JSON.parse(localStorage.getItem("zohal-liked")) || [];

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

// render daftar lagu

function buatItemLagu(index) {
  const song = songs[index];
  const liked = likedSongs.includes(index);

  const li = document.createElement("li");
  li.className = "song";
  if (index === currentIndex) li.classList.add("active");

  li.innerHTML = `
  <span class="no">${index + 1}</span>
  <img src="${song.cover}" alt="">
  <div class="info">
    <p class="title">${song.title}</p>
    <p class="artist">${song.artist}</p>
  </div>
  <span class="duration">${song.mood}</span>
  <button class="like-btn ${liked ? "liked"  : ""}" aria-label="Suka lagu">${liked ? "♥" : "♡"} </button>
  `;

  // klik baris -> putar lagu

  li.addEventListener("click", () => {
    loadSong(index);
    playSong();
  })

  // klik hati → like (stopPropagation biar lagunya nggak ikut keputer)
  li.querySelector(".like-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleLike(index);
  });

  return li;
}

function renderPlaylist() {
  if (!playlistEl) return;

  const keyword = searchInput ? searchInput.value.toLowerCase() : "";
  playlistEl.innerHTML = "";

  songs.forEach((song, index) => {
    if (currentMood !== "semua" && song.mood !== currentMood) return;
    const cocok =
      song.title.toLowerCase().includes(keyword) ||
      song.artist.toLowerCase().includes(keyword);
    if (!cocok) return;

    playlistEl.appendChild(buatItemLagu(index));
  });

  if (playlistEl.children.length === 0) {
    playlistEl.innerHTML = `<li class="empty">Lagu nggak ketemu di galaksi ini 🌌</li>`;
  }
}

function renderLibrary() {
  if (!libraryEl) return;
  libraryEl.innerHTML = "";

  if (likedSongs.length === 0) {
    libraryEl.innerHTML = `<li class="empty">Belum ada lagu di orbitmu. Tekan ♡ di Home untuk menambah.</li>`;
    return;
  }
  likedSongs.forEach((index) => libraryEl.appendChild(buatItemLagu(index)));
}

// render quickaccess

function renderQuickAccess() {
  if (!quickEl) return;

  quickEl.innerHTML = "";

  songs.slice(0, 6).forEach((song, index) => {
    const btn = document.createElement("button");
    btn.className = "quick-item";
    btn.innerHTML = `<img src="${song.cover}" alt=""><span>${song.title}</span>`;
    btn.addEventListener("click", () => {
      loadSong(index);
      playSong();
    });
    quickEl.appendChild(btn);
  });
}

// like dan liked songs sidebar

function toggleLike(index) {
  if (likedSongs.includes(index)) {
    likedSongs = likedSongs.filter((i) => i !== index);
  } else {
    likedSongs.push(index);
  }
  localStorage.setItem("zohal-liked", JSON.stringify(likedSongs));
  renderSemua();
}

function renderSidebarLiked() {
  if (!sidebarLikedEl) return;
  sidebarLikedEl.innerHTML = "";

  if (likedSongs.length === 0) {
    sidebarLikedEl.innerHTML = `<li class="empty">Belum ada lagu ♡</li>`;
    return;
  }

  likedSongs.forEach((index) => {
    const song = songs[index];
    const li = document.createElement("li");
    li.className = "liked-item";
    li.innerHTML = `
      <img src="${song.cover}" alt="">
      <div>
        <p>${song.title}</p>
        <small>${song.artist}</small>
      </div>`;
    li.addEventListener("click", () => {
      loadSong(index);
      playSong();
    });
    sidebarLikedEl.appendChild(li);
  });
}

function renderSemua() {
  renderPlaylist();
  renderLibrary();
  renderSidebarLiked();
}

// player: load, play, pause

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
function setImg(id, src) {
  const el = document.getElementById(id);
  if (el) el.src = src;
}

function loadSong(index) {
  currentIndex = index;
  const song = songs[index];
  audio.src = song.src;

  setText("player-title", song.title);
  setText("player-artist", song.artist);
  setText("np-title", song.title);
  setText("np-artist", song.artist);
  setImg("player-cover", song.cover);
  setImg("np-cover", song.cover);

  // tampilan full
  setText("full-title", song.title);
  setText("full-artist", song.artist);
  setImg("full-cover", song.cover);
  const fullBg = document.getElementById("full-bg");
  if (fullBg) fullBg.style.backgroundImage = `url("${song.cover}")`;
  renderQueue();

  renderPlaylist(); // biar highlight .active pindah
  renderLibrary();
}

// ubah tampilan tombol play & animasi cover (player bar + tampilan full)
function updatePlayUI() {
  const icon = isPlaying ? "⏸" : "▶";
  const label = isPlaying ? "Pause" : "Play";
  playBtn.textContent = icon;
  playBtn.setAttribute("aria-label", label);
  document.querySelectorAll(".spin").forEach((el) => el.classList.toggle("playing", isPlaying));
}

function playSong() {
  audio.play();
  isPlaying = true;
  updatePlayUI();
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  updatePlayUI();
}

// next, prev, shuffle, repeat

function nextSong() {
  let next;
  if (isShuffle) {
    do {
      next = Math.floor(Math.random() * songs.length);
    } while (next === currentIndex); // biar nggak dapet lagu yang sama
  } else {
    next = (currentIndex + 1) % songs.length; // % biar balik ke 0 setelah lagu terakhir
  }
  loadSong(next);
  playSong();
}

function prevSong() {
  // kalau lagu udah jalan > 3 detik, prev = ulang dari awal (kayak Spotify)
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  const prev = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(prev);
  playSong();
}

playBtn.addEventListener("click", () => (isPlaying ? pauseSong() : playSong()));
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.opacity = isShuffle ? "1" : "0.5";
});

repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  repeatBtn.style.opacity = isRepeat ? "1" : "0.5";
});
shuffleBtn.style.opacity = "0.5";
repeatBtn.style.opacity = "0.5";

// pas lagu habis
audio.addEventListener("ended", () => {
  if (isRepeat) {
    audio.currentTime = 0;
    playSong();
  } else {
    nextSong();
  }
});

// progres bar dan volume

function formatWaktu(detik) {
  const m = Math.floor(detik / 60);
  const s = Math.floor(detik % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const persen = (audio.currentTime / audio.duration) * 100;
  progressBar.value = persen;
  currentTimeEl.textContent = formatWaktu(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatWaktu(audio.duration);
});



progressBar.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

audio.volume = volumeBar ? volumeBar.value / 100 : 0.7;
volumeBar?.addEventListener("input", () => {
  audio.volume = volumeBar.value / 100;
});

// filer mood dan search

document.querySelectorAll(".mood-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mood-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentMood = btn.dataset.mood; // baca data-mood dari HTML
    renderPlaylist();
  });
});

searchInput?.addEventListener("input", renderPlaylist);

// night/light mode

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

// hamburger menu

document.getElementById("menu-toggle")?.addEventListener("click", () => {
  document.getElementById("sidebar")?.classList.toggle("open");
});

// tampilan full (dibuka pakai tombol ▲ di player bar)

const fullview = document.getElementById("fullview");
const expandBtn = document.getElementById("expand-btn");
const queueEl = document.getElementById("queue-list");

function bukaFull() {
  fullview?.classList.add("open");
  document.body.classList.add("full-open"); // biar halaman di belakang nggak ke-scroll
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

// daftar "Selanjutnya": 5 lagu setelah lagu yang lagi diputar
function renderQueue() {
  if (!queueEl) return;
  queueEl.innerHTML = "";

  for (let i = 1; i <= 5; i++) {
    const index = (currentIndex + i) % songs.length;
    const song = songs[index];
    const li = document.createElement("li");
    li.className = "liked-item";
    li.innerHTML = `
      <img src="${song.cover}" alt="">
      <div>
        <p>${song.title}</p>
        <small>${song.artist}</small>
      </div>`;
    li.addEventListener("click", () => {
      loadSong(index);
      playSong();
    });
    queueEl.appendChild(li);
  }
}

// run open page

loadSong(0);
renderQuickAccess();
renderSidebarLiked();