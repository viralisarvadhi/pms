'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface) {
    const passwordHash = await bcrypt.hash('admin123', 10);

    await queryInterface.bulkInsert(
      'users',
      [
        {
          email: 'admin@example.com',
          password_hash: passwordHash,
          role: 'ADMIN',
          hourly_rate: 0,
          is_active: true,
          created_at: new Date(),
          updated_at: new Date()
        }
      ],
      {}
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', {
      email: 'admin@example.com'
    });
  }
};
