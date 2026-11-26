const express = require('express');
const controller = require('../controllers/kategoriController');

const router = express.Router();
router.get('/', controller.getAll);
router.get('/:id_kategori', controller.getById);
router.post('/', controller.create);
router.put('/:id_kategori', controller.update);
router.delete('/:id_kategori', controller.remove);
module.exports = router;
