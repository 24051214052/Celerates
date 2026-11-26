const express = require('express');
const controller = require('../controllers/pembayaranController');

const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id_pembayaran', controller.getById);
router.post('/', controller.create);
router.put('/:id_pembayaran', controller.update);
router.delete('/:id_pembayaran', controller.remove);
module.exports = router;
