import { Router } from 'express';
import userController from './controller';

const router = Router();

// define routes
router.route('/').get(userController.getAll); // GET localhost:7000/v1/users
router.route('/').post(userController.createUser); // POST localhost:7000/v1/users

export default router;
