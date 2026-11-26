const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'pengiriman',
  primaryKey: 'id_pengiriman',
  columns: ['id_pesanan', 'jenis_pengiriman', 'alamat_tujuan', 'nama_kurir', 'nomor_resi', 'status_pengiriman'],
});
