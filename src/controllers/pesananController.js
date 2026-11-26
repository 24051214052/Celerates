const service = require('../services/pesananService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'pesanan',
  primaryKey: 'id_pesanan',
  service,
  requiredCreate: ['id_user'],
  enumFields: {
    status_pesanan: ['menunggu_pembayaran', 'diproses', 'dikirim', 'selesai', 'dibatalkan'],
  },
  integerFields: ['id_user'],
});
