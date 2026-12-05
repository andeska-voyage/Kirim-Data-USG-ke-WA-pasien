
<table>
  <tr>
    <td align="center" width="33%">
      <img src="https://github.com/user-attachments/assets/8256ff93-bf0b-4e61-96dd-4eb9d8f2f610" width="100%" alt="Screenshot aplikasi 1" />
    </td>
    <td align="center" width="33%">
      <img src="https://github.com/user-attachments/assets/7228c656-fec8-4086-a16c-27d665948529" width="100%" alt="Screenshot aplikasi 2" />
    </td>
    <td align="center" width="33%">
      <img src="https://github.com/user-attachments/assets/bb259d6c-d9f7-4d74-9017-e4765e6fd6e7" width="100%" alt="Screenshot aplikasi 3" />
    </td>
  </tr>
</table>



# Kirim-Data-USG-ke-WA-pasien (Belum Full Source)
## Dokumentasi & Penawaran Aplikasi

[📄 Lihat Panduan Aplikasi (PDF)](Penawaran.pdf)
**#Full_source_code_hubungi_WA_:_08990094194**

🩻 USG-WA Sender (Integrasi Orthanc, SIMRS & WhatsApp Gateway)
Aplikasi web-based (PWA) yang dirancang khusus untuk Rumah Sakit/Klinik guna mengotomatisasi pengiriman hasil gambar USG (Ultrasonography) langsung ke nomor WhatsApp pasien. Aplikasi ini menjembatani data pasien dari SIMRS Khanza, gambar DICOM dari Server PACS Orthanc, dan WhatsApp Gateway berbasis Node.js.

Dibangun dengan tampilan mobile-first (menyerupai aplikasi Android native), aplikasi ini memungkinkan petugas radiografer maupun dokter untuk mencari, mempreview, dan mengirim gambar USG hanya dengan beberapa sentuhan dari smartphone mereka.

🏗️ Arsitektur Sistem
Aplikasi ini menggunakan arsitektur mikro-hybrid yang terdiri dari 3 komponen utama:

Frontend (PWA - Progressive Web App)
Dibangun dengan PHP Native, HTML5, CSS3, JavaScript, dan Bootstrap 5.
Memiliki manifest.json dan Service Worker (sw.js) sehingga dapat di-install langsung di layar utama Android/iOS.
Strategi caching cerdas: Network-first untuk data dinamis, Cache-first untuk aset statis.
Backend API (PHP)
Menangani logika bisnis, autentikasi multi-role, dan komunikasi antar-server.
Menggunakan PDO Prepared Statements untuk keamanan SQL Injection 100%.
Mengonsumi REST API Orthanc untuk mengambil gambar preview (PNG) dari instance DICOM.
WhatsApp Gateway (Node.js + Baileys)
Server mini berjalan di background (dikelola oleh PM2) di server Orthanc.
Menggunakan library @whiskeysockets/baileys untuk terhubung ke WhatsApp Web secara gratis tanpa biaya API bulanan.
Menyediakan endpoint REST untuk generate QR Code, cek status, dan mengirim gambar (Base64) ke nomor tujuan.

✨ Fitur Utama

👤 Multi-Role Access Control (RBAC)
Admin: Memiliki akses penuh. Dapat mengelola pengaturan aplikasi, manajemen user, dan kontrol WhatsApp Gateway.
Dokter / Radiografer (User Biasa): Hanya dapat mencari pasien, melihat USG hari ini, dan mengirim WA. Menu pengaturan dan manajemen user disembunyikan.

📱 Tampilan Mobile-App (Android-like)
Navigasi bawah (Bottom Navigation) untuk kemudahan jempol (Thumb-friendly).
Desain elegan dengan efek radiologi (Grid background & Sonar wave di halaman login).
Responsif penuh dan support PWA (bisa diinstall di HP).

🩺 Integrasi Radiologi & SIMRS
Pencarian Pasien SIMRS: Otomatis mengambil Nama dan No HP pasien berdasarkan No RM dari database SIMRS Khanza.
Filter Cerdas: Pencarian USG di Orthanc menggunakan wildcard (mengabaikan nol di depan No RM) dan filter rentang tanggal.
Preview Galeri DICOM: Menampilkan semua gambar/slice dalam 1 study USG. Petugas dapat mencentang gambar mana saja yang ingin dikirim (tidak harus semua gambar dikirim).
Anti Dobel Kirim: Sistem log otomatis mencegah gambar USG yang sama dikirim berulang kali ke pasien.

⚙️ Pengaturan Dinamis (Khusus Admin)
Ganti Nama Aplikasi, Nama RS, dan Upload Logo RS.
Ganti Warna Tema Aplikasi (Color Picker) yang langsung berdampak ke seluruh UI.
Kustomisasi Teks Chat WhatsApp (mendukung variabel {nama_pasien}).
Manajemen User (Tambah/Hapus akun petugas).
Kontrol WhatsApp Gateway langsung dari web (Scan QR Code & Putuskan koneksi untuk menghemat resource server).

🔒 Keamanan
SQL Injection Prevention: Semua query database menggunakan PDO Bind Parameters.
Session Protected: Halaman dilindungi sesi login, anti back-forward cache bandel.
HTTPS Enforced: .htaccess memaksa seluruh transaksi data melalui enkripsi SSL/HTTPS.
File Protection: File sensitif (config.php, api.php) diblokir dari akses langsung via browser.

🚀 Cara Kerja (Flow Sistem)
Petugas login (Admin/User) melalui PWA.
Petugas memasukkan No RM pasien.
Sistem menampilkan data pasien (dari SIMRS Khanza) dan riwayat pemeriksaan USG (dari Orthanc).
Petugas mengklik pemeriksaan USG, sistem menampilkan galeri gambar preview (dikonversi dari DICOM ke PNG oleh Orthanc).
Petugas mencentang gambar terbaik dan menekan "Kirim ke WhatsApp".
Backend PHP mengambil gambar, mengubahnya ke Base64, dan mengirimkannya ke Node.js Gateway.
Node.js Gateway mengirimkan teks caption dan gambar secara bertahap (1 per 1 dengan jeda 0.5 detik) ke WhatsApp pasien.
Log pengiriman disimpan di database aplikasi.

🛠️ Tech Stack
Frontend: PHP, JavaScript, Bootstrap 5, Font Awesome, PWA.
Backend: PHP Native, PDO MySQL, cURL.
Gateway: Node.js, Express, @whiskeysockets/baileys, PM2.
Database: MySQL (SIMRS Khanza DB & App Local DB).
PACS: Orthanc Server (REST API & DICOM Web Plugin).
