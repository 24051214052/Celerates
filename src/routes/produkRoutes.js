const express = require('express');
const controller = require('../controllers/produkController');

const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id_produk', controller.getById);
router.post('/', controller.create);
router.put('/:id_produk', controller.update);
router.delete('/:id_produk', controller.remove);
module.exports = router;
