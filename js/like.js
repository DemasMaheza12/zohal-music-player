// like.js  →  FITUR LIKE + STATISTIK
// Like disimpan di localStorage biar nggak hilang pas browser ditutup

const playerLikeBtn = document.getElementById("player-like");

// tambah / hapus lagu dari daftar like
function toggleLike(index) {
  if (likedSongs.includes(index)) {
    likedSongs = likedSongs.filter((i) => i !== index); // hapus
  } else {
    likedSongs.push(index); // tambah
  }
  localStorage.setItem("zohal-liked", JSON.stringify(likedSongs));
  renderSemua();
}

// gambar ulang semua bagian yang nampilin status like
function renderSemua() {
  renderPlaylist();
  renderLibrary();
  renderSidebarLiked();
  updateStats();
  updatePlayerLike();
}

// tombol hati di player bar: ikut lagu yang lagi diputar
function updatePlayerLike() {
  if (!playerLikeBtn) return;
  const liked = likedSongs.includes(currentIndex);
  playerLikeBtn.textContent = liked ? "♥" : "♡";
  playerLikeBtn.classList.toggle("liked", liked);
  playerLikeBtn.setAttribute("aria-label", liked ? "Batal suka" : "Suka lagu ini");
}

playerLikeBtn?.addEventListener("click", () => toggleLike(currentIndex));

// angka-angka di Library & Profile
function updateStats() {
  setText("liked-count", likedSongs.length);
  setText("stat-songs", songs.length);
  setText("stat-liked", likedSongs.length);
  // Set = kumpulan tanpa duplikat, jadi isinya artis unik
  setText("stat-artists", new Set(songs.map((s) => s.artist)).size);
}

// tombol "Putar Semua" di Library
document.getElementById("play-liked")?.addEventListener("click", () => {
  if (likedSongs.length === 0) return;
  loadSong(likedSongs[0]);
  playSong();
});
