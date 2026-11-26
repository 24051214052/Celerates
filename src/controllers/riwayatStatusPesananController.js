const service = require('../services/riwayatStatusPesananService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'riwayat status pesanan',
  primaryKey: 'id_riwayat',
  service,
  requiredCreate: ['id_pesanan', 'status'],
  integerFields: ['id_pesanan'],
});
