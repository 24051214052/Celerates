const express = require('express');
const controller = require('../controllers/riwayatStatusPesananController');

const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id_riwayat', controller.getById);
router.post('/', controller.create);
router.put('/:id_riwayat', controller.update);
router.delete('/:id_riwayat', controller.remove);
module.exports = router;
