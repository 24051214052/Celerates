const express = require('express');
const controller = require('../controllers/detailPesananController');

const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id_detail_pesanan', controller.getById);
router.post('/', controller.create);
router.put('/:id_detail_pesanan', controller.update);
router.delete('/:id_detail_pesanan', controller.remove);
module.exports = router;
