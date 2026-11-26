const service = require('../services/detailKeranjangService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'detail keranjang',
  primaryKey: 'id_detail_keranjang',
  service,
  requiredCreate: ['id_keranjang', 'id_produk', 'jumlah'],
  integerFields: ['id_keranjang', 'id_produk', 'jumlah'],
});
