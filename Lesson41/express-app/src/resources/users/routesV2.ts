import { Router } from 'express';
import userController from './controller';

// v2 routes: mounted under /v2/users
const router = Router();

router.route('/').post(userController.createV2);

export default router;
