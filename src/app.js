import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/database.js';
import { errorHandler } from './utils/errors.js';
import authRoutes from './modules/auth/auth.routes.js';
import userRoutes from './modules/users/user.routes.js';
import projectRoutes from './modules/projects/project.routes.js';
import taskRoutes from './modules/tasks/task.routes.js';
import timesheetRoutes from './modules/timesheets/timesheet.routes.js';
import reportRoutes from './modules/reports/report.routes.js';


dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/timesheets', timesheetRoutes);
app.use('/api/reports', reportRoutes);

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

// Connect DB
connectDB();

// Error handler (MUST be last)
app.use(errorHandler);

export default app;
