const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'pembayaran',
  primaryKey: 'id_pembayaran',
  columns: ['id_pesanan', 'metode_pembayaran', 'status_pembayaran', 'tanggal_pembayaran'],
});
