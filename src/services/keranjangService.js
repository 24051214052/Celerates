const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'keranjang',
  primaryKey: 'id_keranjang',
  columns: ['id_user'],
});
