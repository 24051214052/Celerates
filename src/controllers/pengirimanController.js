const service = require('../services/pengirimanService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'pengiriman',
  primaryKey: 'id_pengiriman',
  service,
  requiredCreate: ['id_pesanan', 'jenis_pengiriman', 'alamat_tujuan'],
  enumFields: {
    jenis_pengiriman: ['kurir_desa', 'ekspedisi'],
    status_pengiriman: ['menunggu', 'diproses', 'dikirim', 'diterima'],
  },
  integerFields: ['id_pesanan'],
});
