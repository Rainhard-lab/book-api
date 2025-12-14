# REST API Toko Buku

Proyek Express sederhana untuk CRUD koleksi buku dengan middleware logging, validasi, dan error handling.

## Menjalankan
- `npm install`
- `npm run dev` (auto-restart) atau `npm start`
- Server default di `http://localhost:3000`

## Endpoint
- `GET /books` — daftar buku
- `POST /books` — tambah buku (`{ "title": "...", "author": "..." }`)
- `GET /books/:id` — detail buku
- `PUT /books/:id` — update buku (`title` dan `author` wajib)
- `DELETE /books/:id` — hapus buku
- Statik: `/images/...` menyajikan file pada folder `images`

## Testing via Postman (contoh)
1. Set `{{baseUrl}} = http://localhost:3000`.
2. `GET {{baseUrl}}/books` → 200, daftar awal.
3. `POST {{baseUrl}}/books` dengan Body JSON `{"title":"Clean Architecture","author":"Robert C. Martin"}` → 201, objek baru dengan `id`.
4. `GET {{baseUrl}}/books/3` (gunakan id hasil POST) → 200, objek buku.
5. `PUT {{baseUrl}}/books/3` dengan Body JSON `{"title":"Clean Architecture (Rev)","author":"Robert C. Martin"}` → 200, objek terbarui.
6. `DELETE {{baseUrl}}/books/3` → 204, tidak ada konten.
7. `POST {{baseUrl}}/books` tanpa `title` atau `author` → 400 dengan pesan kesalahan.

Log server tampil sebagai `[timestamp] METHOD /url`, dan semua error yang tidak tertangani akan diberi respons JSON 500 oleh middleware error handler.
