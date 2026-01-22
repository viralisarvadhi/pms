import { body } from 'express-validator';

export const validateTimesheet = [
  body('task_id').isInt(),
  body('hours_logged').isFloat({ gt: 0 }),
  body('work_date').isISO8601()
];
