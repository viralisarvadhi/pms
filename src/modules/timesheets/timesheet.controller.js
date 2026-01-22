import {
    createTimesheet,
    getAllTimesheets,
    getTimesheetById,
    getEmployeeTimesheets
} from './timesheet.service.js';

export const createTimesheetController = async (req, res, next) => {
    try {
        const timesheet = await createTimesheet(req.body, req.user);

        res.status(201).json({
            status: 'success',
            data: timesheet
        });
    } catch (error) {
        next(error);
    }
};

export const getAllTimesheetsController = async (req, res, next) => {
    try {
        const timesheets = await getAllTimesheets();

        res.status(200).json({
            status: 'success',
            data: timesheets
        });
    } catch (error) {
        next(error);
    }
};

export const getTimesheetByIdController = async (req, res, next) => {
    try {
        const timesheet = await getTimesheetById(req.params.id);

        res.status(200).json({
            status: 'success',
            data: timesheet
        });
    } catch (error) {
        next(error);
    }
};

export const getEmployeeTimesheetsController = async (req, res, next) => {
    try {
        const timesheets = await getEmployeeTimesheets(req.params.userId);

        res.status(200).json({
            status: 'success',
            data: timesheets
        });
    } catch (error) {
        next(error);
    }
};
