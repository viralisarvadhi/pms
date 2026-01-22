import User from './user.model.js';
import { hashPassword } from '../auth/password.util.js';
import { AppError } from '../../utils/errors.js';

export const createUser = async (data) => {
    const existing = await User.findOne({ where: { email: data.email } });

    if (existing) {
        throw new AppError('Email already exists', 400);
    }

    const password_hash = await hashPassword(data.password);

    return User.create({
        email: data.email,
        password_hash,
        role: data.role,
        hourly_rate: data.hourly_rate
    });
};

export const setUserActiveStatus = async (userId, isActive) => {
    const user = await User.findByPk(userId);

    if (!user) {
        throw new AppError('User not found', 404);
    }

    user.is_active = isActive;
    await user.save();

    return user;
};
