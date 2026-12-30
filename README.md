# WhatsApp Web Blur

Ekstensi Google Chrome dan Microsoft Edge (Manifest V3) untuk mengaburkan isi WhatsApp Web, seperti pesan, nama kontak, foto profil, dan media. Cocok dipakai di tempat umum, ruang kerja terbuka, atau saat berbagi layar.

> **Catatan penting:** Ekstensi ini mengaburkan tampilan dengan CSS. Ini **bukan pengaman data**. Teks tetap ada di halaman dan masih bisa disalin atau dibaca lewat Developer Tools. Jangan mengandalkannya sebagai satu-satunya perlindungan privasi.

---

## Fitur

- **Blur pesan teks:** mengaburkan pratinjau pesan di daftar chat dan isi gelembung pesan.
- **Blur kolom ketik (opsional):** mengaburkan teks yang sedang Anda ketik. Fitur ini mati secara default.
- **Blur nama dan foto profil:** berlaku di sidebar dan header obrolan, termasuk nama pengirim dan avatar di grup.
- **Blur media dan dokumen:** mengaburkan foto, video, stiker, dan lampiran dokumen di dalam obrolan. Bisa diatur terpisah dari teks.
- **Master on/off:** satu sakelar untuk menyalakan atau mematikan semua blur.
- **Pintasan keyboard:** `Alt + X` untuk menyalakan atau mematikan blur. Pintasan ini berfungsi selama browser aktif, di tab mana pun.
- **Indikator di ikon:** badge `ON` (hijau) atau `OFF` (abu-abu) pada ikon ekstensi menunjukkan status blur.
- **Jelas saat hover:** elemen yang diarahkan kursor akan terlihat jelas. Opsi ini bisa dimatikan.
- **Ketebalan blur:** bisa diatur dari 2px sampai 16px.
- **Reset ke default:** mengembalikan semua pengaturan ke nilai awal.
- **Tema popup mengikuti sistem:** popup tampil terang atau gelap sesuai pengaturan perangkat.

---

## Instalasi

Ekstensi ini dipasang secara lokal (*unpacked*).

1. **Unduh proyek.**
   - Klik **Code → Download ZIP** di repositori, lalu ekstrak ke folder permanen, misalnya `C:\WA-Blur`.
   - Atau jalankan `git clone <URL-repositori>`.
2. **Buka halaman ekstensi.**
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
3. **Aktifkan Developer mode** dengan sakelar di pojok kanan atas.
4. **Klik Load unpacked**, lalu pilih folder yang berisi file `manifest.json`.
5. **Buka WhatsApp Web** di `https://web.whatsapp.com`. Jika tab sudah terbuka sebelum instalasi, muat ulang (refresh) tab tersebut.
6. Klik ikon ekstensi di bilah atas browser untuk mengatur blur.

Jika memperbarui file ekstensi, klik ikon **Reload** pada kartu ekstensi di halaman `extensions`, lalu muat ulang tab WhatsApp Web.

---

## Penggunaan

| Pengaturan di popup | Fungsi |
|---|---|
| **Aktifkan Blur** | Sakelar utama. Jika mati, semua blur nonaktif dan opsi lain terkunci. |
| **Pesan Teks** | Mengaburkan teks pesan dan pratinjau chat. |
| **Kolom Ketik Pesan** | Mengaburkan teks yang sedang diketik. Default: mati. |
| **Nama & Foto Profil** | Mengaburkan nama kontak dan avatar. |
| **Media & Dokumen** | Mengaburkan media dan lampiran dokumen di dalam obrolan. |
| **Jelas Saat Hover** | Membuka blur pada elemen yang sedang diarahkan kursor. |
| **Ketebalan Blur** | Mengatur intensitas blur. Media selalu memakai dua kali nilai ini. |
| **Reset ke Default** | Mengembalikan semua pengaturan ke nilai awal. |

### Pintasan keyboard

| Pintasan | Fungsi |
|---|---|
| `Alt + X` | Menyalakan atau mematikan semua blur |

Pintasan bisa diubah di `chrome://extensions/shortcuts` (atau `edge://extensions/shortcuts` di Edge).

---

## Batasan yang Perlu Diketahui

- **Bukan pengaman data.** Teks yang diblur tetap bisa disalin (Ctrl+A, Ctrl+C) atau dibaca dari DOM melalui Developer Tools.
- **Bergantung pada struktur WhatsApp Web.** Aturan CSS memakai selector yang bisa berubah saat WhatsApp memperbarui tampilannya. Jika suatu elemen tidak lagi diblur, kemungkinan selector perlu diperbarui.
- **Blur 2px relatif lemah.** Untuk teks besar, nilai rendah masih bisa terbaca. Gunakan nilai yang lebih tinggi jika perlu.
- **Hanya untuk `web.whatsapp.com`.** Ekstensi tidak berjalan di situs lain.

---

## Keamanan & Privasi

- Ekstensi hanya meminta izin `storage`.
- Pengaturan disimpan secara lokal di `chrome.storage.local`.
- Tidak ada skrip eksternal, tidak ada pemanggilan jaringan, dan tidak ada data pesan atau kontak yang dikirim ke pihak mana pun.
- Skrip konten hanya berjalan di `https://web.whatsapp.com/*`.

---

## Struktur Proyek

```text
Wa Blur/
├── manifest.json     # Konfigurasi ekstensi (Manifest V3), izin, pintasan, dan skrip konten
├── popup.html        # Antarmuka popup pengaturan
├── popup.js          # Membaca dan menyimpan pengaturan, termasuk tombol reset
├── background.js     # Service worker: pintasan Alt + X dan pembaruan badge ON/OFF
├── content.js        # Menerapkan kelas CSS dan variabel ketebalan ke halaman WhatsApp Web
├── style.css         # Aturan blur per bagian dan efek buka blur saat hover
├── icon128.png       # Ikon ekstensi
└── README.md         # Dokumentasi
```

### Cara kerja singkat

1. `popup.js` menyimpan pengaturan ke `chrome.storage.local`.
2. `content.js` membaca pengaturan tersebut, lalu menambahkan kelas seperti `wa-blur-text`, `wa-blur-input`, dan `wa-blur-media` ke elemen `<html>`, serta mengatur variabel `--wa-blur-size`.
3. `style.css` menerapkan efek blur berdasarkan kelas tersebut.
4. `background.js` membalik nilai `master` saat `Alt + X` ditekan, lalu memperbarui badge ikon. Perubahan itu diterapkan ke halaman oleh `content.js` lewat `storage.onChanged`.

---

## Pengembangan

Tidak ada proses build. Ubah file, lalu muat ulang ekstensi dari `chrome://extensions/` dan refresh tab WhatsApp Web.

Untuk memperbarui selector setelah WhatsApp mengubah tampilannya, periksa elemen di Developer Tools, lalu ubah aturan di `style.css`.

---

## Lisensi

Lisensi lengkap ada di file LICENSE.