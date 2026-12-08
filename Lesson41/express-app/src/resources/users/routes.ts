import { Router } from 'express';
import userController from './controller';

// v1 routes: mounted under /v1/users
const router = Router();

router.route('/').get(userController.getAll).post(userController.createV1);

export default router;
