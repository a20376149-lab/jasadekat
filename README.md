# JasaDekat v1.0 — Panduan

## Apa yang sudah bisa dicoba?
- Antarmuka responsif untuk HP dan desktop.
- Cari berdasarkan nama layanan, kategori, kota, dan provinsi.
- Filter kategori dan urutkan rating/jarak.
- Izin lokasi browser dan hitung jarak (jika penyedia memasukkan koordinat).
- Form pendaftaran penyedia jasa.
- Kontak WhatsApp.
- Mode demo menyimpan penyedia jasa yang dibuat di browser/perangkat tersebut.
- PWA: dapat dipasang dari browser ketika di-host melalui HTTPS.
- Integrasi Firebase opsional untuk akun email dan data penyedia online.

**Data kartu awal adalah data contoh/dummy.** Nomor WhatsApp pada data demo bukan kontak layanan nyata. Hapus atau ganti sebelum peluncuran publik. JasaDekat belum memverifikasi identitas, kualitas, harga, atau keamanan penyedia jasa.

## Menjalankan paling mudah
Service worker/PWA dan modul JavaScript perlu dijalankan melalui server web (bukan membuka file `index.html` langsung).
1. Ekstrak ZIP.
2. Unggah isi folder ke hosting statis HTTPS, misalnya GitHub Pages atau Firebase Hosting.
3. Buka alamat HTTPS dari Chrome Android.
4. Pilih menu Chrome > **Tambahkan ke layar utama** / **Install app** jika tersedia.

Untuk uji lokal di komputer dengan Python:
`python -m http.server 8080`
Lalu buka `http://localhost:8080`. Untuk HP, gunakan hosting HTTPS agar izin lokasi dan PWA berfungsi lebih baik.

## Mengaktifkan data online (Firebase)
Mode demo menyimpan data di localStorage, sehingga data hanya ada di browser/perangkat yang digunakan. Untuk pelanggan dan penyedia di seluruh Indonesia, siapkan Firebase:

1. Buka https://console.firebase.google.com/ dan buat project.
2. Tambahkan aplikasi Web (ikon `</>`), salin konfigurasi.
3. Isi nilai di `firebase-config.js` (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId). Konfigurasi web Firebase boleh ada di frontend; **jangan** memasukkan private key/service account.
4. Di Firebase Authentication > Sign-in method, aktifkan **Email/Password**.
5. Di Firestore Database, buat database.
6. Buka tab Rules dan tempel isi `firestore.rules`, lalu Publish.
7. Host folder ini di HTTPS. Muat ulang dan badge berubah menjadi Firebase siap.

Catatan: konfigurasi Firestore di versi awal menyimpan profil penyedia jasa online. Pendaftaran profil akan masuk ke Firestore jika pengguna sudah login. Login dan daftar akun menggunakan Firebase Authentication. Versi ini belum memiliki panel admin, verifikasi identitas, upload foto, ulasan asli, transaksi, notifikasi, maupun proteksi spam tingkat produksi.

## Hosting gratis dengan GitHub Pages (ringkas)
1. Buat akun GitHub dan repository baru, misalnya `jasadekat`.
2. Upload semua file/folder proyek ke repository.
3. Settings > Pages > Deploy from a branch > pilih `main` dan folder `/root`.
4. Simpan dan tunggu URL Pages muncul.
5. Buka URL HTTPS di Android.

Alternatif: Firebase Hosting. Ikuti https://firebase.google.com/docs/hosting

## Menjadi APK Android
PWA dapat dipasang langsung dari Chrome tanpa membuat APK. Jika ingin APK native, gunakan komputer dengan Node.js dan Android Studio:
1. Host PWA pada HTTPS terlebih dahulu.
2. Pasang Node.js dan Android Studio.
3. Buat project Capacitor: `npm create @capacitor/app`
4. Ikuti panduan Capacitor untuk menambahkan Android: `npx cap add android`
5. Atur `webDir` dan salin aset web hasil build ke folder web project Capacitor.
6. Jalankan `npx cap sync android`, lalu `npx cap open android`.
7. Build > Build Bundle(s) / APK(s) di Android Studio.

Dokumentasi: https://capacitorjs.com/docs

## Batasan dan keselamatan sebelum peluncuran
- Data demo bukan rekomendasi atau penyedia nyata.
- Jangan mengklaim penyedia “terverifikasi” sebelum pemeriksaan identitas dan proses verifikasi benar-benar diterapkan.
- Minta izin lokasi dengan jelas; jangan simpan lokasi pelanggan tanpa kebutuhan dan persetujuan.
- Tampilkan kisaran harga, biaya kunjungan, area layanan, dan kebijakan pembatalan secara transparan.
- Sediakan kanal laporan/keluhan dan moderasi penyedia.
- Gunakan aturan keamanan Firebase yang sesuai; uji rules sebelum menerima data publik.
- Jangan meminta OTP, PIN, kata sandi, atau data kartu pembayaran melalui chat.
- Firebase/Maps/hosting memiliki kuota dan ketentuan yang dapat berubah; pantau penggunaan dan tagihan.
