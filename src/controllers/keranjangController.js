const service = require('../services/keranjangService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'keranjang',
  primaryKey: 'id_keranjang',
  service,
  requiredCreate: ['id_user'],
  integerFields: ['id_user'],
});
