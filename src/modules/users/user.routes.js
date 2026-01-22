import express from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import {
    createUserController,
    activateDeactivateUserController
} from './user.controller.js';

const router = express.Router();

router.post(
    '/',
    authenticate,
    authorizeRoles('ADMIN'),
    createUserController
);

router.patch(
    '/:id/status',
    authenticate,
    authorizeRoles('ADMIN'),
    activateDeactivateUserController
);

export default router;
