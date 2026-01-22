import sequelize from '../../config/database.js';
import { AppError } from '../../utils/errors.js';
import { ROLES } from '../../utils/constants.js';

export const getEmployeeWorkReport = async (userId, requester, page = 1, limit = 10) => {
    // normalize userId to number because req.params are strings
    const uid = Number(userId);

    // Employee can see only own report (normalize requester id to number)
    const requesterId = Number(requester.id);
    if (requester.role === ROLES.EMPLOYEE && requesterId !== uid) {
        throw new AppError('Access denied', 403);
    }

    const offset = (page - 1) * limit;

    const [results] = await sequelize.query(
        `
        SELECT
            work_date,
            SUM(hours_logged) AS total_hours
        FROM timesheets
        WHERE user_id = :userId
        GROUP BY work_date
        ORDER BY work_date
        LIMIT :limit OFFSET :offset
        `,
        {
            replacements: { userId: uid, limit, offset }
        }
    );

    return results;
};

export const getProjectCostReport = async (projectId, requester) => {
    // Manager can see only own projects
    if (requester.role === ROLES.MANAGER) {
        const [projects] = await sequelize.query(
            `SELECT id FROM projects WHERE id = :projectId AND manager_id = :managerId`,
            {
                replacements: { projectId, managerId: requester.id }
            }
        );

        if (projects.length === 0) {
            throw new AppError('Access denied', 403);
        }
    }

    const [results] = await sequelize.query(
        `
    SELECT
      p.id,
      p.name,
      p.budget,
      SUM(t.hours_logged * u.hourly_rate) AS total_cost,
      CASE
        WHEN SUM(t.hours_logged * u.hourly_rate) > p.budget
        THEN true
        ELSE false
      END AS over_budget
    FROM projects p
    JOIN tasks tk ON tk.project_id = p.id
    JOIN timesheets t ON t.task_id = tk.id
    JOIN users u ON u.id = t.user_id
    WHERE p.id = :projectId
    GROUP BY p.id, p.name, p.budget
    `,
        { replacements: { projectId } }
    );

    return results[0];
};

export const getMonthlySummaryReport = async (year, month) => {
    const [results] = await sequelize.query(
        `
    SELECT 
      DATE_TRUNC('month', work_date) AS month,
      SUM(hours_logged) AS total_hours
    FROM timesheets
    WHERE EXTRACT(YEAR FROM work_date) = :year
      AND EXTRACT(MONTH FROM work_date) = :month
    GROUP BY month
    `,
        {
            replacements: { year, month }
        }
    );

    return results;
};

export const getTaskCompletionReport = async (projectId) => {
  const [results] = await sequelize.query(
    `
    SELECT
      tk.id AS task_id,
      tk.name AS task_name,
      tk.status,
      COALESCE(SUM(t.hours_logged), 0) AS total_hours
    FROM tasks tk
    LEFT JOIN timesheets t ON t.task_id = tk.id
    WHERE tk.project_id = :projectId
    GROUP BY tk.id, tk.name, tk.status
    ORDER BY tk.id
    `,
    { replacements: { projectId } }
  );

  return results;
};
