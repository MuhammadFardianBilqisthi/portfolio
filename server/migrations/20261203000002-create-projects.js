'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Projects', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
      title: { type: Sequelize.STRING, allowNull: false },
      summary: { type: Sequelize.STRING(300), allowNull: false },
      description: { type: Sequelize.TEXT },
      techStack: { type: Sequelize.ARRAY(Sequelize.STRING), allowNull: false, defaultValue: [] },
      imageUrl: { type: Sequelize.STRING },
      demoUrl: { type: Sequelize.STRING },
      repoUrl: { type: Sequelize.STRING },
      problem: { type: Sequelize.TEXT },
      solution: { type: Sequelize.TEXT },
      role: { type: Sequelize.TEXT },
      result: { type: Sequelize.TEXT },
      displayOrder: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Projects');
  },
};
