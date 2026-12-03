'use strict';

// Skills dari CV dan proyek: [nama, kategori, slug ikon simpleicons.org atau null]
const skills = [
  ['JavaScript', 'frontend', 'javascript'],
  ['TypeScript', 'frontend', 'typescript'],
  ['HTML & CSS', 'frontend', 'html5'],
  ['React', 'frontend', 'react'],
  ['Next.js', 'frontend', 'nextdotjs'],
  ['Redux Toolkit', 'frontend', 'redux'],
  ['React Router', 'frontend', 'reactrouter'],
  ['Tailwind CSS', 'frontend', 'tailwindcss'],
  ['Bootstrap', 'frontend', 'bootstrap'],
  ['Socket.IO', 'frontend', 'socketdotio'],
  ['EJS', 'frontend', 'ejs'],
  ['Node.js', 'backend', 'nodedotjs'],
  ['Express', 'backend', 'express'],
  ['REST API', 'backend', 'openapiinitiative'],
  ['JWT', 'backend', 'jsonwebtokens'],
  ['Zod', 'backend', 'zod'],
  ['Google OAuth', 'backend', 'google'],
  ['Gemini API', 'backend', 'googlegemini'],
  ['Midtrans Snap', 'backend', null],
  ['Multer', 'backend', null],
  ['PostgreSQL', 'database', 'postgresql'],
  ['SQL', 'database', null],
  ['Sequelize', 'database', 'sequelize'],
  ['MongoDB Atlas', 'database', 'mongodb'],
  ['ERD (draw.io)', 'database', 'diagramsdotnet'],
  ['DBeaver', 'database', 'dbeaver'],
  ['Git', 'tools', 'git'],
  ['GitHub', 'tools', 'github'],
  ['AWS EC2', 'tools', null],
  ['PM2', 'tools', 'pm2'],
  ['Vercel', 'tools', 'vercel'],
];

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert(
      'Skills',
      skills.map(([name, category, icon], index) => ({
        name,
        category,
        icon,
        displayOrder: index + 1,
        createdAt: now,
        updatedAt: now,
      }))
    );
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Skills', null, {});
  },
};
