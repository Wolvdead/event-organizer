# Dapur Senja — Web App Restoran (3 Dashboard)

Aplikasi web restoran modern dengan 3 dashboard terpisah yang **tersinkronisasi real-time** menggunakan `localStorage` dan `BroadcastChannel`:

1. **Dashboard Customer (`#customer`)**
   - Katalog menu interaktif (cari, filter kategori, urutkan, detail & catatan pesanan).
   - Keranjang belanja slide-over & checkout web (Dine-in, Takeaway, Delivery).
   - Pilihan metode pembayaran (QRIS, Transfer Bank, Tunai, Kartu) dengan opsi bayar sekarang/nanti.
   - Pelacak status pesanan & pembayaran real-time.
   - Reservasi meja via web (otomatis masuk database Admin & Kasir).
   - Halaman Tentang Restoran, Kontak, Jam Buka, Fasilitas & Petunjuk Lokasi.

2. **Dashboard Kasir (`#kasir`)**
   - Menerima pesanan masuk dari Customer secara langsung (dilengkapi badge & notifikasi suara).
   - Alur kerja layanan dapur: `Menunggu` → `Diproses` → `Siap Disajikan` → `Selesai`.
   - Status pembayaran jelas (`Belum Bayar`, `Menunggu Verifikasi`, `Lunas`), verifikasi pembayaran & kalkulator kembalian tunai.
   - Cetak Struk thermal (siap print).
   - Input pesanan Walk-in langsung via modal **POS Kasir**.
   - Tab **Reservasi Hari Ini** untuk konfirmasi & check-in tamu.

3. **Dashboard Admin (`#admin`)**
   - Ringkasan KPI: **Total Omzet**, Total Pengeluaran, Laba Bersih, Pesanan & Reservasi.
   - Grafik interaktif **Pendapatan vs Pengeluaran** (filter 7/14/30 hari dengan hover tooltip), donut omzet per kategori, dan 5 menu terlaris.
   - **Kustom Katalog Menu**: Tambah, Edit, Hapus, toggle Tersedia/Habis, hitung margin otomatis, pilih foto preset/URL.
   - **Kustom Info Restoran**: Edit nama, hero, cerita Tentang Kami, kontak, jam buka, fasilitas, pajak/PPN, label QRIS/rekening bank (langsung sinkron ke Customer & Struk Kasir).
   - **Database Terpadu**: Pemesanan, Pembelian/Pengeluaran (otomatis masuk grafik!), dan Reservasi.
   - Ekspor **CSV**, Backup/Restore **JSON**, opsional kunci **PIN** (default Kasir: `1234`, Admin: `2027`), dan Reset Data Demo.

## Cara Menjalankan

- **Opsi 1 (Paling Cepat):** Klik dua kali file `index.html` untuk membuka langsung di browser.
- **Opsi 2 (Server Lokal Windows):** Jalankan di PowerShell:
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\server.ps1
  ```
  Lalu buka `http://127.0.0.1:8787`.
