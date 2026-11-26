const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'umkm',
  primaryKey: 'id_umkm',
  columns: ['id_user', 'nama_usaha', 'deskripsi', 'alamat', 'no_whatsapp', 'latitude', 'longitude'],
});
