const service = require('../services/kategoriService');
const createCrudController = require('./crudFactory');

module.exports = createCrudController({
  label: 'kategori',
  primaryKey: 'id_kategori',
  service,
  requiredCreate: ['nama_kategori'],
});
