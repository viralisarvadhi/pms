import { AppError } from '../utils/errors.js';

export const validateBody = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, {
            abortEarly: false
        });

        if (error) {
            const message = error.details
                .map(detail => detail.message)
                .join(', ');

            return next(new AppError(message, 400));
        }

        next();
    };
};
