import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from '../users/user.model.js';
import { comparePassword } from './password.util.js';
import { AppError } from '../../utils/errors.js';

dotenv.config();

export const login = async (email, password) => {
    const user = await User.findOne({ where: { email } });

    if (!user || !user.is_active) {
        throw new AppError('Invalid credentials', 401);
    }

    const isMatch = await comparePassword(password, user.password_hash);

    if (!isMatch) {
        throw new AppError('Invalid credentials', 401);
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return token;
};
