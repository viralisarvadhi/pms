import { createUser, setUserActiveStatus } from './user.service.js';

export const createUserController = async (req, res, next) => {
    try {
        const user = await createUser(req.body);

        res.status(201).json({
            status: 'success',
            data: {
                id: user.id,
                email: user.email,
                role: user.role,
                hourly_rate: user.hourly_rate,
                is_active: user.is_active
            }
        });
    } catch (error) {
        next(error);
    }
};

export const activateDeactivateUserController = async (req, res, next) => {
    try {
        const { is_active } = req.body;
        const user = await setUserActiveStatus(req.params.id, is_active);

        res.status(200).json({
            status: 'success',
            data: {
                id: user.id,
                email: user.email,
                role: user.role,
                is_active: user.is_active
            }
        });
    } catch (error) {
        next(error);
    }
};
