const express = require('express');
const controller = require('../controllers/keranjangController');

const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id_keranjang', controller.getById);
router.post('/', controller.create);
router.put('/:id_keranjang', controller.update);
router.delete('/:id_keranjang', controller.remove);
module.exports = router;
