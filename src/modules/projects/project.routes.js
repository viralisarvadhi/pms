import express from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import {
    createProjectController,
    getAllProjectsController,
    getProjectByIdController,
    updateProjectController,
    deleteProjectController
} from './project.controller.js';
import { ROLES } from '../../utils/constants.js';

const router = express.Router();

// Create project (ADMIN only)
router.post(
    '/',
    authenticate,
    authorizeRoles(ROLES.ADMIN),
    createProjectController
);

// Get all projects (Authenticated users)
router.get(
    '/',
    authenticate,
    getAllProjectsController
);

// Get project by ID (Authenticated users)
router.get(
    '/:id',
    authenticate,
    getProjectByIdController
);

// Update project (ADMIN only)
router.put(
    '/:id',
    authenticate,
    authorizeRoles(ROLES.ADMIN),
    updateProjectController
);

// Delete project (ADMIN only)
router.delete(
    '/:id',
    authenticate,
    authorizeRoles(ROLES.ADMIN),
    deleteProjectController
);

export default router;
