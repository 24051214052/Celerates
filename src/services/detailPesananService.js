const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'detail_pesanan',
  primaryKey: 'id_detail_pesanan',
  columns: ['id_pesanan', 'id_produk', 'jumlah', 'harga_satuan'],
});
