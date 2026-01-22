import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Project = sequelize.define(
    'Project',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        manager_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        budget: {
            type: DataTypes.DECIMAL(12, 2),
            allowNull: false
        },

        status: {
            type: DataTypes.STRING,
            allowNull: false
        },

        start_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },

        end_date: {
            type: DataTypes.DATEONLY
        }
    },
    {
        tableName: 'projects',
        timestamps: true,
        underscored: true
    }
);

export default Project;
