const service = require('../services/produkService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'produk',
  primaryKey: 'id_produk',
  service,
  requiredCreate: ['id_umkm', 'nama_produk', 'harga'],
  integerFields: ['id_umkm', 'id_kategori', 'stok'],
});
