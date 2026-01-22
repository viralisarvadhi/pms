import Joi from 'joi';

export const createTimesheetSchema = Joi.object({
    task_id: Joi.number()
        .integer()
        .required()
        .messages({
            'number.base': 'Task ID must be a number',
            'number.integer': 'Task ID must be an integer',
            'any.required': 'Task ID is required'
        }),

    work_date: Joi.date()
        .iso()
        .required()
        .messages({
            'date.base': 'Work date must be a valid date',
            'date.format': 'Work date must be in ISO format (YYYY-MM-DD)',
            'any.required': 'Work date is required'
        }),

    hours_logged: Joi.number()
        .positive()
        .required()
        .messages({
            'number.base': 'Hours must be a number',
            'number.positive': 'Hours must be greater than zero',
            'any.required': 'Logged hours are required'
        }),

    description: Joi.string()
        .optional()
        .allow('')
});
