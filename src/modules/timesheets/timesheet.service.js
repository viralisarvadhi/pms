import Timesheet from './timesheet.model.js';
import Task from '../tasks/task.model.js';
import Project from '../projects/project.model.js';
import { AppError } from '../../utils/errors.js';
import { ROLES } from '../../utils/constants.js';

const DAILY_HOUR_LIMIT = 24;

export const createTimesheet = async (data, loggedInUser) => {
    // Only EMPLOYEE can log time
    if (loggedInUser.role !== ROLES.EMPLOYEE) {
        throw new AppError('Only employees can log time', 403);
    }

    // Validate hours
    if (data.hours_logged <= 0) {
        throw new AppError('Logged hours must be greater than zero', 400);
    }

    // Validate date (no future date)
    const today = new Date().toISOString().split('T')[0];
    if (data.work_date > today) {
        throw new AppError('Timesheet date cannot be in the future', 400);
    }

    // Check task exists
    const task = await Task.findByPk(data.task_id);
    if (!task) {
        throw new AppError('Task not found', 404);
    }

    // Check task assigned to logged-in user
    if (task.assigned_user_id !== loggedInUser.id) {
        throw new AppError('Task not assigned to this user', 403);
    }

    // Check project is active
    const project = await Project.findByPk(task.project_id);
    if (!project || project.status !== 'ONGOING') {
        throw new AppError('Project is not active', 400);
    }

    // Daily hour limit check
    const existingEntries = await Timesheet.findAll({
        where: {
            user_id: loggedInUser.id,
            work_date: data.work_date
        }
    });

    const totalHours = existingEntries.reduce(
        (sum, t) => sum + Number(t.hours_logged),
        0
    );

    if (totalHours + Number(data.hours_logged) > DAILY_HOUR_LIMIT) {
        throw new AppError('Daily hour limit exceeded', 400);
    }

    return Timesheet.create({
        user_id: loggedInUser.id,
        task_id: data.task_id,
        work_date: data.work_date,
        hours_logged: data.hours_logged,
        description: data.description
    });
};

export const getAllTimesheets = async () => {
    return Timesheet.findAll();
};

export const getTimesheetById = async (timesheetId) => {
    const timesheet = await Timesheet.findByPk(timesheetId);

    if (!timesheet) {
        throw new AppError('Timesheet not found', 404);
    }

    return timesheet;
};

export const getEmployeeTimesheets = async (userId) => {
    return Timesheet.findAll({
        where: { user_id: userId }
    });
};
