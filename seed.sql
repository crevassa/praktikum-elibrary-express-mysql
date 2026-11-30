-- Data uji untuk Tugas 3. Jalankan SETELAH `npm run migrate`.
-- (migrate.js menghapus & membuat ulang semua tabel, jadi data ini ikut hilang saat migrasi diulang.)
USE praktikum_db;

INSERT INTO authors (name, email) VALUES
  ('Tere Liye', 'tereliye@example.com'),
  ('Andrea Hirata', 'andrea@example.com');

INSERT INTO books (title, author_id, published_year, stock) VALUES
  ('Bumi', 1, 2014, 10),
  ('Bulan', 1, 2015, 8),
  ('Laskar Pelangi', 2, 2005, 5);
