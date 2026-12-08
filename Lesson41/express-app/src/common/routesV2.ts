import { Router } from 'express';

const router: Router = Router();

// import routes
import userRouterV2 from '../resources/users/routesV2';

// Higher level routes definition
router.use('/users', userRouterV2);

export default router;
