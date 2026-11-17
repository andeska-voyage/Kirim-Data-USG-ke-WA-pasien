<img width="604" height="842" alt="618041325-29034b12-034a-40c0-bea3-b055a60d1988" src="https://github.com/user-attachments/assets/282e6206-16ef-43b7-b7de-a4b64e504af6" />
<img width="681" height="841" alt="618042052-b538302d-497d-4252-87ce-86104bc17f0f" src="https://github.com/user-attachments/assets/da138fd7-d4af-474c-a740-287ca8e287fd" />
<img width="647" height="831" alt="618042111-f3f90e87-d5b9-4167-b2b9-5a99a1e0eb20" src="https://github.com/user-attachments/assets/72e4eefc-efc8-4f87-a3a5-ec28300d0ccb" />



# Kirim-Data-USG-ke-WA-pasien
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
