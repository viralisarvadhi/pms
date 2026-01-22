import express from 'express';
import { authenticate } from '../../middlewares/auth.middleware.js';
import {
    employeeWorkReportController,
    projectCostReportController,
    monthlySummaryReportController,
    taskCompletionReportController
} from './report.controller.js';

const router = express.Router();

// Employee / Admin / Manager
router.get(
    '/employee/:userId',
    authenticate,
    employeeWorkReportController
);

// Manager / Admin
router.get(
    '/project/:projectId',
    authenticate,
    projectCostReportController
);

// Admin only (usually)
router.get(
    '/monthly-summary',
    authenticate,
    monthlySummaryReportController
);

router.get(
  '/tasks/:projectId',
  authenticate,
  taskCompletionReportController
);


export default router;
