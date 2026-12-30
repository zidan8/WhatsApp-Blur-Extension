# 🛡️ WA Web Blur Pro

Ekstensi Google Chrome (Manifest V3) yang dirancang untuk menjaga privasi layar saat menggunakan **WhatsApp Web** di tempat umum, ruang kerja terbuka, atau saat berbagi layar (*screen sharing*).

---

## ✨ Fitur Utama

* **Kontrol Blur Terpisah:**
  * **Pesan Teks:** Memburamkan pratinjau pesan di daftar chat, gelembung isi obrolan, serta kolom ketik pesan dengan efek *text-shadow* halus tanpa batas kotak kaku.
  * **Nama & Foto Profil:** Memburamkan nama kontak dan foto profil (termasuk foto profil yang memiliki lingkaran indikator status) di sidebar maupun header obrolan.
  * **Media:** Memburamkan foto, video, dan stiker di dalam ruang obrolan secara terpisah dari teks.
* **Sakelar Utama (Master On/Off) & Pintasan Cepat:** Nyalakan atau matikan seluruh efek blur dalam sekejap menggunakan tombol utama di menu *popup* atau pintasan keyboard **`Alt + X`**.
* **Jelas Saat Disentuh Kursor (*Unblur on Hover*):** Opsi untuk membuka blur secara otomatis hanya pada pesan atau kontak yang sedang diarahkan kursor.
* **Pengatur Ketebalan Blur:** *Slider* pengaturan intensitas keburaman (`2px` hingga `16px`) sesuai kebutuhan lingkungan Anda.
* **Dukungan Tema Gelap (*Dark Mode*):** Antarmuka *popup* menyesuaikan tema gelap/terang sistem secara otomatis.
* **100% Lokal & Aman:** Tidak mengumpulkan data, tidak menggunakan skrip eksternal, dan hanya meminta izin minimal (`storage`) khusus untuk `https://whatsapp.com*`.

---

## 📁 Struktur Proyek

```text
wa-web-blur-extension/
├── manifest.json     # Konfigurasi ekstensi Chrome (Manifest V3)
├── popup.html        # Antarmuka menu pengaturan ekstensi
├── popup.js          # Logika penyimpanan pengaturan lokal
├── background.js     # Service worker untuk pintasan keyboard (Alt + X)
├── content.js        # Skrip injeksi kelas dan variabel CSS ke WhatsApp Web
├── style.css         # Aturan efek blur halus dan unblur saat hover
├── icon128.png       # Ikon resmi ekstensi
└── README.md         # Dokumentasi proyek
```

---

## 🚀 Cara Instalasi di Google Chrome / Edge

Karena ekstensi ini dipasang secara lokal (*unpacked*), ikuti langkah berikut:

1. **Unduh / Clone Repositori:**
   ```bash
   git clone https://github.com
   ```
   *(Atau klik tombol **Code -> Download ZIP**, lalu ekstrak ke folder permanen seperti `C:\WA-Blur`)*.
2. **Buka Halaman Ekstensi:**
   * **Google Chrome:** Buka `chrome://extensions/`
   * **Microsoft Edge:** Buka `edge://extensions/`
3. **Aktifkan Mode Pengembang:** Nyalakan sakelar **Developer mode** di pojok kanan atas.
4. **Muat Ekstensi:** Klik tombol **Load unpacked** di pojok kiri atas, lalu pilih folder proyek `wa-web-blur-extension`.
5. **Selesai:** Buka atau muat ulang (*refresh*) tab [WhatsApp Web](https://whatsapp.com), lalu klik ikon ekstensi di bilah atas peramban untuk mengatur preferensi blur Anda.

---

## ⌨️ Pintasan Keyboard

| Pintasan | Fungsi |
| :--- | :--- |
| **`Alt + X`** | Menyalakan / mematikan seluruh efek blur secara instan |

*(Anda dapat mengubah kombinasi tombol ini melalui menu `chrome://extensions/shortcuts`)*.

---

## 🔒 Keamanan & Privasi

Ekstensi ini bekerja **100% di sisi klien (lokal)** menggunakan aturan CSS dan penyimpanan `chrome.storage.local`. Tidak ada pesan, kontak, maupun data aktivitas WhatsApp Web yang dibaca, disimpan ke server luar, atau dikirimkan ke pihak ketiga mana pun.

---

## 📄 Lisensi

Proyek ini bebas digunakan dan dimodifikasi untuk kebutuhan pribadi maupun tim.
