import { login } from './auth.service.js';

export const loginController = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const token = await login(email, password);

        res.status(200).json({
            status: 'success',
            token
        });
    } catch (error) {
        next(error);
    }
};
