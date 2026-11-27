# 🪐 Zohal Music Player

Final Project **Study Club Web Basic** (Frontend).

**Zohal** artinya *Saturnus*. Ini web music player bertema luar angkasa dengan tampilan *glass*, terinspirasi dari Spotify. Lagu diputar dari file lokal, dan semua fiturnya dibuat pakai **HTML, CSS, dan JavaScript murni** (tanpa framework).

---

## ✨ Fitur

**Pemutar musik**
- Play / pause, next / previous, shuffle, dan repeat
- Progress bar yang bisa digeser, durasi lagu, dan pengatur volume
- Cover lagu berputar saat musik diputar
- **Tampilan full** (tombol ▲): cover besar, background blur dari cover, dan daftar "Selanjutnya"

**Lagu & Library**
- Like lagu dari daftar lagu, player bar, atau Library
- Lagu yang di-like tersimpan di `localStorage`, jadi tidak hilang walau browser ditutup
- Liked songs tampil di sidebar dan di halaman Library

**Interaktivitas lain**
- Sapaan otomatis sesuai jam (pagi / siang / sore / malam)
- Filter lagu berdasarkan mood: Chill, Semangat, Galau, Fokus
- Pencarian lagu atau artis
- Night / light mode (pilihan tema ikut terbawa ke halaman lain)
- Menu hamburger untuk tampilan HP
- Statistik otomatis di Profile (total lagu, liked, jumlah artis)

**Desain**
- Tema luar angkasa: ungu gelap, aksen kuning (cincin Saturnus), efek *glassmorphism*
- Responsif untuk desktop, tablet, dan HP
- Font: Google Sans

---

## 📄 Halaman

| Halaman | File | Isi |
|---|---|---|
| Home | `index.html` | Sapaan, akses cepat, lagu yang sedang diputar, filter mood, semua lagu |
| Library | `library.html` | Kumpulan lagu yang di-like dalam bentuk kartu |
| Profile | `profile.html` | Profil pembuat, statistik, dan link sosial media |

Navbar, sidebar, dan player bar sama di ketiga halaman.

---

## 🛠️ Teknologi

- **HTML5**: struktur semantik (`header`, `nav`, `aside`, `main`, `section`, `footer`)
- **CSS3**: Flexbox, Grid, CSS variables, `backdrop-filter`, animasi, media query
- **JavaScript (DOM)**: `createElement`, `addEventListener`, `classList`, `dataset`, `localStorage`, dan HTML5 `<audio>`

---

## 📁 Struktur Folder

```
zohal-music-player/
├── index.html          # Home
├── library.html        # Library
├── profile.html        # Profile
├── style.css           # CSS bersama (navbar, sidebar, player, tampilan full, responsif)
├── home.css            # CSS khusus Home
├── library.css         # CSS khusus Library
├── profile.css         # CSS khusus Profile
├── script.js           # File JS utama (menjalankan aplikasi)
├── js/
│   ├── data.js         # Data lagu, state, fungsi bantuan
│   ├── render.js       # Membuat daftar lagu ke HTML
│   ├── like.js         # Fitur like + statistik
│   ├── player.js       # Pemutar musik
│   └── ui.js           # Sapaan, mood, search, night mode, menu, tampilan full
└── assets/
    ├── covers/         # Gambar cover lagu
    ├── songs/          # File lagu (.mp3)
    └── profile.jpg
```

> File JavaScript di folder `js/` dimuat berurutan sebelum `script.js`. Urutannya penting, karena `data.js` berisi data yang dipakai file lain.

---

## 🚀 Cara Menjalankan

1. Clone atau download repository ini
2. Buka folder project di **VS Code**
3. Klik kanan `index.html` → **Open with Live Server**

Disarankan memakai Live Server supaya file audio terbaca dengan lancar.

**Menambah lagu:** taruh file `.mp3` di `assets/songs/` dan cover `.jpg` di `assets/covers/` dengan nama yang sama, lalu tambahkan datanya di `js/data.js`:

```js
{ title: "Judul Lagu", artist: "Nama Artis", file: "nama_file", mood: "chill" },
```

---

## 🎵 Catatan

Lagu dan cover album yang dipakai adalah milik masing-masing musisi dan label. Semuanya hanya dipakai untuk keperluan belajar di project ini, bukan untuk tujuan komersial.

---

## 👤 Pembuat

**Demaz**, Mahasiswa Informatika
Final Project Study Club Web Basic, 2026
