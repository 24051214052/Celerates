const service = require('../services/pembayaranService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'pembayaran',
  primaryKey: 'id_pembayaran',
  service,
  requiredCreate: ['id_pesanan', 'metode_pembayaran'],
  enumFields: {
    status_pembayaran: ['menunggu', 'berhasil', 'gagal'],
  },
  integerFields: ['id_pesanan'],
});
