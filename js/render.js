// render.js  →  BIKIN DAFTAR LAGU DARI DATA (DOM)
// Playlist Home, kartu Library, quick access, sidebar, antrian full

const playlistEl = document.getElementById("playlist");
const libraryEl = document.getElementById("library-list");
const quickEl = document.getElementById("quick-access");
const sidebarLikedEl = document.getElementById("sidebar-liked");
const queueEl = document.getElementById("queue-list");
const searchInput = document.getElementById("search-input");

// satu baris lagu (dipakai di playlist Home)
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
    <button class="like-btn ${liked ? "liked" : ""}" aria-label="Suka lagu">${liked ? "♥" : "♡"}</button>
  `;

  // klik baris → putar lagu
  li.addEventListener("click", () => {
    loadSong(index);
    playSong();
  });

  // klik hati → like (stopPropagation biar lagunya nggak ikut keputer)
  li.querySelector(".like-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleLike(index);
  });

  return li;
}

// item kecil: cover + judul + artis (sidebar & antrian)
function buatItemKecil(index) {
  const song = songs[index];
  const li = document.createElement("li");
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
  return li;
}

// playlist Home (ikut filter mood & search)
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

// kartu-kartu di Library
function renderLibrary() {
  if (!libraryEl) return;
  libraryEl.innerHTML = "";

  likedSongs.forEach((index) => {
    const song = songs[index];
    const li = document.createElement("li");
    li.className = "lib-card";
    if (index === currentIndex) li.classList.add("active");

    li.innerHTML = `
      <img src="${song.cover}" alt="Cover ${song.title}">
      <button class="like-btn liked" aria-label="Batal suka">♥</button>
      <div class="lib-card-bottom">
        <div>
          <p class="title">${song.title}</p>
          <p class="artist">${song.artist}</p>
        </div>
        <span class="lib-play" aria-hidden="true">▶</span>
      </div>
    `;

    li.addEventListener("click", () => {
      loadSong(index);
      playSong();
    });
    li.querySelector(".like-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLike(index);
    });

    libraryEl.appendChild(li);
  });

  // kartu putus-putus di akhir
  const empty = document.createElement("li");
  empty.className = "lib-empty";
  empty.innerHTML = `
    <span>🪐</span>
    <p>${likedSongs.length === 0 ? "Belum ada lagu di orbitmu." : "Mau nambah lagi?"}<br>
    Tekan ♡ di <a href="index.html">Home</a></p>`;
  libraryEl.appendChild(empty);
}

// 6 kotak akses cepat di Home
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

// liked songs di sidebar
function renderSidebarLiked() {
  if (!sidebarLikedEl) return;
  sidebarLikedEl.innerHTML = "";

  if (likedSongs.length === 0) {
    sidebarLikedEl.innerHTML = `<li class="empty">Belum ada lagu ♡</li>`;
    return;
  }
  likedSongs.forEach((index) => sidebarLikedEl.appendChild(buatItemKecil(index)));
}

// "Selanjutnya" di tampilan full: 5 lagu berikutnya
function renderQueue() {
  if (!queueEl) return;
  queueEl.innerHTML = "";

  for (let i = 1; i <= 5; i++) {
    const index = (currentIndex + i) % songs.length;
    queueEl.appendChild(buatItemKecil(index));
  }
}
