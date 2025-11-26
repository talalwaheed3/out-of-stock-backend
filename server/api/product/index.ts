import * as productController from './product.controller';
import express from 'express';

const router = express.Router();
router.post('/createNewProduct', productController.createProduct);
router.post('/createNewMulipleProducts', productController.createMultipleProducts);
router.get('/getAllProducts', productController.getAllProducts);
router.get('/getProduct/:_id', productController.getProduct);
router.put('/updateProduct/:_id', productController.updateProductById);
router.delete('/deleteProduct/:_id', productController.deleteProductById)

router.get('/getProductByCategoryWhereProductIsInStockAndRatingIsGreaterThan5', productController.getProductByCategoryWhereProductIsInStockAndRatingIsGreaterThan5);
router.get('/getAveragPriceOfProductsForEachBrandWhereProductQunatityIsGreaterThan2', productController.getAveragPriceOfProductsForEachBrandWhereProductQunatityIsGreaterThan2);
router.get('/getTotalStockValueByCategory', productController.getTotalStockValueByCategory);
router.get('/getCountOfNewAndTrendingProductsByParentCategory', productController.getCountOfNewAndTrendingProductsByParentCategory);


module.exports = router;
