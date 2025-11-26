import express from 'express';
import * as orderController from './order.controller'

const router = express.Router();

router.post('/createOrder', orderController.createOrder);
router.get('/getAllOrders', orderController.getAllOrders)

module.exports = router;
