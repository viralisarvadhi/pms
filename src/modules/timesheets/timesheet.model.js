import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Timesheet = sequelize.define(
    'Timesheet',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        task_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        work_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },

        hours_logged: {
            type: DataTypes.DECIMAL(5, 2),
            allowNull: false
        },

        description: {
            type: DataTypes.TEXT
        }
    },
    {
        tableName: 'timesheets',
        timestamps: true,
        underscored: true
    }
);

export default Timesheet;
