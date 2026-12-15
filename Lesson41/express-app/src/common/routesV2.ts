import { Router } from 'express';

const router: Router = Router();

// import routes
import userRouter from '../resources/users/v2/routes';

// Higher level routes definition
router.use('/user', userRouter);

export default router;
