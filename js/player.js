// player.js  →  PEMUTAR MUSIK
// Load lagu, play/pause, next/prev, shuffle, repeat, progress, volume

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

//  siapin lagu ke-index (belum diputar) 
function loadSong(index) {
  currentIndex = index;
  const song = songs[index];
  audio.src = song.src;

  // player bar
  setText("player-title", song.title);
  setText("player-artist", song.artist);
  setImg("player-cover", song.cover);

  // kartu "Sedang diputar" di Home
  setText("np-title", song.title);
  setText("np-artist", song.artist);
  setImg("np-cover", song.cover);

  // tampilan full
  setText("full-title", song.title);
  setText("full-artist", song.artist);
  setImg("full-cover", song.cover);
  const fullBg = document.getElementById("full-bg");
  if (fullBg) fullBg.style.backgroundImage = `url("${song.cover}")`;

  // gambar ulang daftar biar highlight .active pindah
  renderQueue();
  renderPlaylist();
  renderLibrary();
  updatePlayerLike();
}

//  play & pause 
// ubah ikon tombol play + animasi cover muter
function updatePlayUI() {
  playBtn.textContent = isPlaying ? "⏸" : "▶";
  playBtn.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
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

//  next & prev 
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
  // lagu udah jalan > 3 detik → ulang dari awal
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

//  shuffle & repeat 
shuffleBtn.style.opacity = "0.5";
repeatBtn.style.opacity = "0.5";

shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.opacity = isShuffle ? "1" : "0.5";
});

repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  repeatBtn.style.opacity = isRepeat ? "1" : "0.5";
});

// pas lagu habis
audio.addEventListener("ended", () => {
  if (isRepeat) {
    audio.currentTime = 0;
    playSong();
  } else {
    nextSong();
  }
});

//  progress bar 
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  progressBar.value = (audio.currentTime / audio.duration) * 100;
  currentTimeEl.textContent = formatWaktu(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatWaktu(audio.duration);
});

progressBar.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

//  volume 
audio.volume = volumeBar ? volumeBar.value / 100 : 0.7;
volumeBar?.addEventListener("input", () => {
  audio.volume = volumeBar.value / 100;
});
