'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Adiciona google_id
    await queryInterface.addColumn('users', 'google_id', {
      type: Sequelize.STRING,
      allowNull: true,
      unique: true,
    });

    // 2. Permite password_hash null (usuário do Google não tem senha)
    await queryInterface.changeColumn('users', 'password_hash', {
      type: Sequelize.STRING,
      allowNull: true,
    });

    // 3. Garante admin NOT NULL com default false
    await queryInterface.changeColumn('users', 'admin', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    });

    // 4. Garante email único
    await queryInterface.addConstraint('users', {
      fields: ['email'],
      type: 'unique',
      name: 'users_email_unique',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeConstraint('users', 'users_email_unique');
    await queryInterface.removeColumn('users', 'google_id');
    await queryInterface.changeColumn('users', 'password_hash', {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },
};