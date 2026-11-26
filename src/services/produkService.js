const createCrudService = require('./crudFactory');

module.exports = createCrudService({
  table: 'produk',
  primaryKey: 'id_produk',
  columns: ['id_umkm', 'id_kategori', 'nama_produk', 'deskripsi', 'harga', 'stok', 'foto_url'],
});
