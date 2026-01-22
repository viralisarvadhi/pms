import express from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import {
    createTaskController,
    getAllTasksController,
    getTaskByIdController,
    updateTaskController,
    deleteTaskController,
    updateTaskStatusController
} from './task.controller.js';
import { ROLES } from '../../utils/constants.js';

const router = express.Router();


// Create task (MANAGER only)
router.post(
    '/',
    authenticate,
    authorizeRoles(ROLES.MANAGER),
    createTaskController
);

// Get all tasks (Authenticated)
router.get(
    '/',
    authenticate,
    getAllTasksController
);

// Get task by ID (Authenticated)
router.get(
    '/:id',
    authenticate,
    getTaskByIdController
);

// Update task (MANAGER and ADMIN)
router.put(
    '/:id',
    authenticate,
    authorizeRoles(ROLES.MANAGER, ROLES.ADMIN),
    updateTaskController
);

// Delete task (MANAGER and ADMIN)
router.delete(
    '/:id',
    authenticate,
    authorizeRoles(ROLES.MANAGER, ROLES.ADMIN),
    deleteTaskController
);

router.patch(
  '/:id/status',
  authenticate,
  authorizeRoles(ROLES.MANAGER),
  updateTaskStatusController
);

export default router;
