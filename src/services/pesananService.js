const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'pesanan',
  primaryKey: 'id_pesanan',
  columns: ['id_user', 'tanggal_pesanan', 'total_harga', 'status_pesanan'],
});
