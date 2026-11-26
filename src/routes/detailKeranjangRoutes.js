const express = require('express');
const controller = require('../controllers/detailKeranjangController');

const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id_detail_keranjang', controller.getById);
router.post('/', controller.create);
router.put('/:id_detail_keranjang', controller.update);
router.delete('/:id_detail_keranjang', controller.remove);
module.exports = router;
