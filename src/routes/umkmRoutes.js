const express = require('express');
const controller = require('../controllers/umkmController');

const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id_umkm', controller.getById);
router.post('/', controller.create);
router.put('/:id_umkm', controller.update);
router.delete('/:id_umkm', controller.remove);
module.exports = router;
