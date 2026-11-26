# API Portal Lapor Desa

REST API untuk Portal Kanal Aspirasi dan Lapor Desa. Warga mengirim laporan, mendapat nomor tiket, dan memantau status penanganan. Perangkat desa menanggapi laporan dan memperbarui statusnya.

## Teknologi
Node.js, Express.js, PostgreSQL

## Cara menjalankan
1. Pasang Node.js dan PostgreSQL.
2. Buat database `laporan_desa`, lalu jalankan `database/schema.sql`. Data contoh opsional: `database/seed.sql`.
3. Salin `.env.example` menjadi `.env`, lalu isi `DB_PASSWORD`.
4. Install dan jalankan:
   ```
   npm install
   npm run dev
   ```
5. Buka `http://localhost:3000`.

## Struktur tabel
Tabel UMKM: `users`, `umkm`, `kategori`, `produk`, `keranjang`,
`detail_keranjang`, `pesanan`, `detail_pesanan`, `pembayaran`,
`pengiriman`, dan `riwayat_status_pesanan` (lihat folder `database`).

## Endpoint
| Method | Endpoint | Fungsi |
| :- | :- | :- |
| GET | /reports | Menampilkan semua laporan. Filter: `?ticket_number=...` |
| POST | /reports | Mengirim laporan baru |
| PUT | /reports/:id | Admin menanggapi laporan dan memperbarui status |
| DELETE | /reports/:id | Menghapus laporan |

## Endpoint tabel UMKM

Setiap endpoint berikut mendukung `GET`, `POST`, `PUT`, dan `DELETE`:

| Base endpoint | Tabel |
| :- | :- |
| `/umkm` | UMKM |
| `/kategori` | Kategori produk |
| `/produk` | Produk |
| `/keranjang` | Keranjang |
| `/detail-keranjang` | Detail keranjang |
| `/pesanan` | Pesanan |
| `/detail-pesanan` | Detail pesanan |
| `/pembayaran` | Pembayaran |
| `/pengiriman` | Pengiriman |
| `/riwayat-status-pesanan` | Riwayat status pesanan |

## Contoh body
POST /reports
```json
{ "user_id": 1, "category": "Penerangan", "title": "Lampu jalan mati",
  "description": "Lampu jalan di gang masjid mati.", "location": "Gang Masjid" }
```
PUT /reports/:id
```json
{ "admin_id": 2, "response_text": "Sudah dilaporkan.", "new_status": "diproses" }
```

## Keterbatasan
Belum ada autentikasi. `user_id` dan `admin_id` dikirim lewat body request.