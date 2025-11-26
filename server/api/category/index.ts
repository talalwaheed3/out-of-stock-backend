import express from 'express'
import * as categoryController from './category.controller'

const router = express.Router()
router.post('/addNewCategory', categoryController.addNewCategory)

module.exports = router;
