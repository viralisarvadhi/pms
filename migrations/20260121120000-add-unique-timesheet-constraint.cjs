'use strict';

module.exports = {
    async up(queryInterface) {
        await queryInterface.addConstraint('timesheets', {
            fields: ['user_id', 'task_id', 'work_date'],
            type: 'unique',
            name: 'unique_timesheet_per_day'
        });
    },

    async down(queryInterface) {
        await queryInterface.removeConstraint(
            'timesheets',
            'unique_timesheet_per_day'
        );
    }
};
