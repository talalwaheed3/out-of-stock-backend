import express from 'express';
import * as UserController from '../user/user.controller'

const router = express.Router();

router.post('/createUser', UserController.createUser);
router.get('/getAllUsers', UserController.getAllUsers)

module.exports = router;
