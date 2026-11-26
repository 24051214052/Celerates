const service = require('../services/detailPesananService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'detail pesanan',
  primaryKey: 'id_detail_pesanan',
  service,
  requiredCreate: ['id_pesanan', 'id_produk', 'jumlah', 'harga_satuan'],
  integerFields: ['id_pesanan', 'id_produk', 'jumlah'],
});
