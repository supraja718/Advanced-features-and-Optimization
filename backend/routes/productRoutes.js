const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { getAllProducts, createProduct, searchProducts } = require('../controllers/productController');

router.get('/', getAllProducts);
router.post('/', upload.single('image'), createProduct);
router.get('/search', searchProducts);

module.exports = router;
