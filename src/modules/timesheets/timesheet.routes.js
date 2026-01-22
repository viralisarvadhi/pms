import express from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { authorizeRoles } from '../../middlewares/role.middleware.js';
import {
    createTimesheetController,
    getAllTimesheetsController,
    getTimesheetByIdController,
    getEmployeeTimesheetsController
} from './timesheet.controller.js';
import { ROLES } from '../../utils/constants.js';
import { createTimesheetSchema } from './timesheet.validator.js';
import { validateBody } from '../../middlewares/validate.middleware.js'

const router = express.Router();

// Create timesheet (EMPLOYEE only)
router.post(
    '/',
    authenticate,
    authorizeRoles(ROLES.EMPLOYEE),
    validateBody(createTimesheetSchema),
    createTimesheetController
);

// Get all timesheets (ADMIN and MANAGER)
router.get(
    '/',
    authenticate,
    authorizeRoles(ROLES.ADMIN, ROLES.MANAGER),
    getAllTimesheetsController
);

// Get timesheet by ID (Authenticated)
router.get(
    '/:id',
    authenticate,
    getTimesheetByIdController
);

// Get employee timesheets (ADMIN, MANAGER, or self)
router.get(
    '/user/:userId',
    authenticate,
    getEmployeeTimesheetsController
);

export default router;
