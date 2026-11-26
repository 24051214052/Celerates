const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'detail_keranjang',
  primaryKey: 'id_detail_keranjang',
  columns: ['id_keranjang', 'id_produk', 'jumlah'],
});
