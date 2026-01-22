import { AppError } from '../utils/errors.js';

export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            return next(new AppError('Access denied', 403));
        }
        next();
    };
};
