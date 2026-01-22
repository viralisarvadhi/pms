import Project from './project.model.js';
import User from '../users/user.model.js';
import { AppError } from '../../utils/errors.js';
import { PROJECT_STATUS, ROLES } from '../../utils/constants.js';

export const createProject = async (data, creatorRole) => {
    // Only ADMIN can create projects
    if (creatorRole !== ROLES.ADMIN) {
        throw new AppError('Only admin can create projects', 403);
    }

    // Check manager exists and is MANAGER
    const manager = await User.findByPk(data.manager_id);

    if (!manager || manager.role !== ROLES.MANAGER) {
        throw new AppError('Invalid manager assigned', 400);
    }

    return Project.create({
        name: data.name,
        manager_id: data.manager_id,
        budget: data.budget,
        status: PROJECT_STATUS.ONGOING,
        start_date: data.start_date,
        end_date: data.end_date
    });
};

export const getAllProjects = async () => {
    return Project.findAll();
};

export const getProjectById = async (projectId) => {
    const project = await Project.findByPk(projectId);

    if (!project) {
        throw new AppError('Project not found', 404);
    }

    return project;
};

export const updateProject = async (projectId, data, updaterRole) => {
    const project = await getProjectById(projectId);

    // Only ADMIN can update projects
    if (updaterRole !== ROLES.ADMIN) {
        throw new AppError('Only admin can update projects', 403);
    }

    // If manager_id is being updated, validate it
    if (data.manager_id) {
        const manager = await User.findByPk(data.manager_id);
        if (!manager || manager.role !== ROLES.MANAGER) {
            throw new AppError('Invalid manager assigned', 400);
        }
    }

    return project.update(data);
};

export const deleteProject = async (projectId, deleterRole) => {
    const project = await getProjectById(projectId);

    // Only ADMIN can delete projects
    if (deleterRole !== ROLES.ADMIN) {
        throw new AppError('Only admin can delete projects', 403);
    }

    await project.destroy();
    return project;
};
