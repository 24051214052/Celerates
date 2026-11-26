const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'kategori',
  primaryKey: 'id_kategori',
  columns: ['nama_kategori'],
});
