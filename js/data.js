// data.js  →  DATA LAGU, STATE, dan FUNGSI BANTUAN

//  data lagu 
const songs = [
  { title: "Here Comes the Sun", artist: "The Beatles", file: "beatles_herecome", mood: "chill" },
  { title: "Hey Jude", artist: "The Beatles", file: "beatles_jeyjude", mood: "galau" },
  { title: "Let It Be", artist: "The Beatles", file: "beatles_letitbe", mood: "fokus" },
  { title: "Aku Milikmu", artist: "Dewa 19", file: "dewa_akumilikmu", mood: "galau" },
  { title: "Cintakan Membawamu Kembali", artist: "Dewa 19", file: "dewa_cintakan", mood: "semangat" },
  { title: "Satu", artist: "Dewa 19", file: "dewa_satu", mood: "semangat" },
  { title: "Yang Terlupakan", artist: "Iwan Fals", file: "iwan-yangterlupakan", mood: "galau" },
  { title: "Hati dan Paru-Paru", artist: "Lomba Sihir", file: "lb_hatidanparu", mood: "chill" },
  { title: "Ribuan", artist: "Lomba Sihir", file: "lb_ribuan", mood: "fokus" },
  { title: "Selamanya", artist: "Lomba Sihir", file: "lb_selamanya", mood: "chill" },
].map((song) => ({
  ...song,
  src: `assets/songs/${song.file}.mp3`,
  cover: `assets/covers/${song.file}.jpg`,
}));

//  state (kondisi aplikasi saat ini) 
let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let currentMood = "semua";
let likedSongs = JSON.parse(localStorage.getItem("zohal-liked")) || [];

//  fungsi bantuan 
// ganti teks elemen (aman walau elemennya nggak ada di halaman itu)
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ganti gambar elemen
function setImg(id, src) {
  const el = document.getElementById(id);
  if (el) el.src = src;
}

function formatWaktu(detik) {
  const m = Math.floor(detik / 60);
  const s = Math.floor(detik % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
