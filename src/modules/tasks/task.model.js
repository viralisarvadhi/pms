import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Task = sequelize.define(
    'Task',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        project_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        assigned_user_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        estimated_hours: {
            type: DataTypes.DECIMAL(8, 2),
            allowNull: true
        },

        status: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        tableName: 'tasks',
        timestamps: true,
        underscored: true
    }
);

export default Task;
