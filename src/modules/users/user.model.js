import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const User = sequelize.define(
    'User',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },

        password_hash: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        role: {
            type: DataTypes.STRING,
            allowNull: false
        },

        hourly_rate: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            defaultValue: 0
        },

        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    },
    {
        tableName: 'users',
        timestamps: true,
        underscored: true
    }
);

export default User;
