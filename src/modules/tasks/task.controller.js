import {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    updateTaskStatus
} from './task.service.js';

export const createTaskController = async (req, res, next) => {
    try {
        const task = await createTask(req.body, req.user);

        res.status(201).json({
            status: 'success',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

export const getAllTasksController = async (req, res, next) => {
    try {
        const tasks = await getAllTasks();

        res.status(200).json({
            status: 'success',
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

export const getTaskByIdController = async (req, res, next) => {
    try {
        const task = await getTaskById(req.params.id);

        res.status(200).json({
            status: 'success',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

export const updateTaskController = async (req, res, next) => {
    try {
        const task = await updateTask(req.params.id, req.body, req.user);

        res.status(200).json({
            status: 'success',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

export const deleteTaskController = async (req, res, next) => {
    try {
        await deleteTask(req.params.id, req.user);

        res.status(204).json({
            status: 'success'
        });
    } catch (error) {
        next(error);
    }
};

export const updateTaskStatusController = async (req, res, next) => {
  try {
    const task = await updateTaskStatus(
      req.params.id,
      req.body.status,
      req.user
    );

    res.json({
      status: 'success',
      data: task
    });
  } catch (err) {
    next(err);
  }
};
