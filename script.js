// script.js  →  FILE UTAMA (titik mulai aplikasi)
//
// Kode Zohal dibagi per bagian di folder js/:
//   js/data.js    → data lagu, state, fungsi bantuan
//   js/render.js  → bikin daftar lagu ke HTML (DOM)
//   js/like.js    → fitur like + statistik
//   js/player.js  → pemutar musik
//   js/ui.js      → sapaan, mood, search, night mode, menu, tampilan full
//
// Semua file itu dimuat di HTML SEBELUM script.js,
// jadi di sini tinggal jalanin aplikasinya.

loadSong(0);          // siapin lagu pertama
renderQuickAccess();  // 6 kotak di Home
renderSidebarLiked(); // liked songs di sidebar
updateStats();        // angka di Library & Profile
