const express = require('express');
const controller = require('../controllers/pengirimanController');

const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id_pengiriman', controller.getById);
router.post('/', controller.create);
router.put('/:id_pengiriman', controller.update);
router.delete('/:id_pengiriman', controller.remove);
module.exports = router;
