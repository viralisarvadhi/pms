import Task from './task.model.js';
import Project from '../projects/project.model.js';
import User from '../users/user.model.js';
import { AppError } from '../../utils/errors.js';
import { TASK_STATUS, ROLES } from '../../utils/constants.js';

export const createTask = async (data, loggedInUser) => {
    // Only MANAGER can create tasks
    if (loggedInUser.role !== ROLES.MANAGER) {
        throw new AppError('Only manager can create tasks', 403);
    }

    // Check project exists
    const project = await Project.findByPk(data.project_id);

    if (!project) {
        throw new AppError('Project not found', 404);
    }

    // Manager can create tasks only for their project
    if (project.manager_id !== loggedInUser.id) {
        throw new AppError('Not authorized for this project', 403);
    }

    // Check assigned user exists and is EMPLOYEE
    const employee = await User.findByPk(data.assigned_user_id);

    if (!employee || employee.role !== ROLES.EMPLOYEE) {
        throw new AppError('Invalid employee assigned', 400);
    }

    return Task.create({
        project_id: data.project_id,
        assigned_user_id: data.assigned_user_id,
        name: data.name,
        estimated_hours: data.estimated_hours,
        status: TASK_STATUS.OPEN
    });
};

export const getAllTasks = async () => {
    return Task.findAll();
};

export const getTaskById = async (taskId) => {
    const task = await Task.findByPk(taskId);

    if (!task) {
        throw new AppError('Task not found', 404);
    }

    return task;
};

export const updateTask = async (taskId, data, loggedInUser) => {
    const task = await getTaskById(taskId);

    // Get project to check authorization
    const project = await Project.findByPk(task.project_id);

    // Manager can only update their own project tasks
    if (loggedInUser.role === ROLES.MANAGER && project.manager_id !== loggedInUser.id) {
        throw new AppError('Not authorized for this project', 403);
    }

    // Only MANAGER and ADMIN can update tasks
    if (![ROLES.MANAGER, ROLES.ADMIN].includes(loggedInUser.role)) {
        throw new AppError('Not authorized to update tasks', 403);
    }

    // If assigning new employee, validate
    if (data.assigned_user_id) {
        const employee = await User.findByPk(data.assigned_user_id);
        if (!employee || employee.role !== ROLES.EMPLOYEE) {
            throw new AppError('Invalid employee assigned', 400);
        }
    }

    return task.update(data);
};

export const deleteTask = async (taskId, loggedInUser) => {
    const task = await getTaskById(taskId);

    // Get project to check authorization
    const project = await Project.findByPk(task.project_id);

    // Manager can only delete their own project tasks
    if (loggedInUser.role === ROLES.MANAGER && project.manager_id !== loggedInUser.id) {
        throw new AppError('Not authorized for this project', 403);
    }

    // Only MANAGER and ADMIN can delete tasks
    if (![ROLES.MANAGER, ROLES.ADMIN].includes(loggedInUser.role)) {
        throw new AppError('Not authorized to delete tasks', 403);
    }

    await task.destroy();
    return task;
};

const ALLOWED_TRANSITIONS = {
  OPEN: ['IN_PROGRESS'],
  IN_PROGRESS: ['COMPLETED'],
  COMPLETED: []
};

export const updateTaskStatus = async (taskId, newStatus, user) => {
  if (user.role !== 'MANAGER') {
    throw new AppError('Only manager can update task status', 403);
  }

  const task = await Task.findByPk(taskId);
  if (!task) {
    throw new AppError('Task not found', 404);
  }

  const allowed = ALLOWED_TRANSITIONS[task.status] || [];

  if (!allowed.includes(newStatus)) {
    throw new AppError(
      `Invalid status transition from ${task.status} to ${newStatus}`,
      400
    );
  }

  task.status = newStatus;
  await task.save();

  return task;
};
