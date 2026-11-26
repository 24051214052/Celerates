const service = require('../services/umkmService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'UMKM',
  primaryKey: 'id_umkm',
  service,
  requiredCreate: ['id_user', 'nama_usaha', 'alamat'],
  integerFields: ['id_user'],
});
