require('dotenv').config();
const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const umkmRoutes = require('./routes/umkmRoutes');
const kategoriRoutes = require('./routes/kategoriRoutes');
const produkRoutes = require('./routes/produkRoutes');
const keranjangRoutes = require('./routes/keranjangRoutes');
const detailKeranjangRoutes = require('./routes/detailKeranjangRoutes');
const pesananRoutes = require('./routes/pesananRoutes');
const detailPesananRoutes = require('./routes/detailPesananRoutes');
const pembayaranRoutes = require('./routes/pembayaranRoutes');
const pengirimanRoutes = require('./routes/pengirimanRoutes');
const riwayatStatusPesananRoutes = require('./routes/riwayatStatusPesananRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ success: true, message: 'API Portal Lapor Desa berjalan' });
});

app.use('/users', userRoutes);
app.use('/umkm', umkmRoutes);
app.use('/kategori', kategoriRoutes);
app.use('/produk', produkRoutes);
app.use('/keranjang', keranjangRoutes);
app.use('/detail-keranjang', detailKeranjangRoutes);
app.use('/pesanan', pesananRoutes);
app.use('/detail-pesanan', detailPesananRoutes);
app.use('/pembayaran', pembayaranRoutes);
app.use('/pengiriman', pengirimanRoutes);
app.use('/riwayat-status-pesanan', riwayatStatusPesananRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint tidak ditemukan' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));