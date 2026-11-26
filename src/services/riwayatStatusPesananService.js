const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'riwayat_status_pesanan',
  primaryKey: 'id_riwayat',
  columns: ['id_pesanan', 'status', 'waktu', 'keterangan'],
});
