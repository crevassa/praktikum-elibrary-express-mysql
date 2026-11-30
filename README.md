# Praktikum Web - E-Library (Express + MySQL + Joi + EJS + bcrypt + session)

## Cara menjalankan
1. Pastikan MySQL/MariaDB (XAMPP) sudah menyala.
2. Buka `.env`, ganti `DB_PASSWORD` dengan password MySQL kamu (kosongkan jika root tanpa password).
3. Install dependency:  `npm install`
4. Buat database, tabel, dan akun admin:  `npm run migrate`
5. (Opsional, untuk Tugas 3) isi data uji penulis dan buku:  jalankan isi `seed.sql` di SQLyog/phpMyAdmin/CLI.
6. Jalankan server:  `npm start`  lalu buka http://localhost:3000

Akun admin bawaan: `admin@elibrary.com` / `admin123`. Member baru lewat halaman /register.

> `npm run migrate` menghapus dan membuat ulang semua tabel, jadi data `seed.sql` perlu dimuat lagi setelah migrasi diulang.

## Perubahan dibanding kode di modul
- Tugas 2 sudah diimplementasikan: `updateRequestStatusSchema` (request.schema.js), `updateRequestStatus` (request.service.js), `updateStatus` (request.controller.js), route `PATCH /api/v1/requests/:id/status` dan `POST /requests/:id/status` (app.js), serta tombol Setujui/Tolak di views/dashboard.ejs.
- error.middleware.js dan auth.middleware.js: permintaan ke `/api/...` selalu dijawab JSON (Postman mengirim `Accept: */*`, sehingga `req.accepts('html')` bernilai true dan error malah keluar sebagai `<script>alert(...)`).
- views/dashboard.ejs dilengkapi (navbar, tabel katalog buku, tabel usulan).
- seed.sql ditambahkan untuk data uji.

## Catatan
- author.controller.js dan book.controller.js ada di struktur folder modul tetapi kodenya tidak ada di modul, jadi tidak disertakan. Karena itu tidak ada halaman untuk menambah penulis; gunakan `seed.sql` atau INSERT manual.
