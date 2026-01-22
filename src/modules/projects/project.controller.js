import {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
} from './project.service.js';

export const createProjectController = async (req, res, next) => {
    try {
        const project = await createProject(req.body, req.user.role);

        res.status(201).json({
            status: 'success',
            data: project
        });
    } catch (error) {
        next(error);
    }
};

export const getAllProjectsController = async (req, res, next) => {
    try {
        const projects = await getAllProjects();

        res.status(200).json({
            status: 'success',
            data: projects
        });
    } catch (error) {
        next(error);
    }
};

export const getProjectByIdController = async (req, res, next) => {
    try {
        const project = await getProjectById(req.params.id);

        res.status(200).json({
            status: 'success',
            data: project
        });
    } catch (error) {
        next(error);
    }
};

export const updateProjectController = async (req, res, next) => {
    try {
        const project = await updateProject(req.params.id, req.body, req.user.role);

        res.status(200).json({
            status: 'success',
            data: project
        });
    } catch (error) {
        next(error);
    }
};

export const deleteProjectController = async (req, res, next) => {
    try {
        await deleteProject(req.params.id, req.user.role);

        res.status(204).json({
            status: 'success'
        });
    } catch (error) {
        next(error);
    }
};
