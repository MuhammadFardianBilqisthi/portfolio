'use strict';

// Proyek dari CV. Link repo dikosongkan sampai repo-nya publik; isi lewat panel admin.
const projects = [
  {
    title: 'BigFam Cake Pre-order App',
    summary: 'A cake shop pre-order app with AI-powered cake recommendations and online payments, built solo.',
    description:
      'Customers pre-order cakes, get recommendations from the catalog based on the occasion, guest count, and budget, then pay online. Admins manage products and orders from a separate dashboard.',
    techStack: ['Node.js', 'Express', 'PostgreSQL', 'React', 'Redux Toolkit', 'Tailwind CSS', 'Gemini API', 'Midtrans', 'AWS EC2', 'Vercel'],
    imageUrl: '/images/projects/bigfam.jpg',
    demoUrl: 'https://bigfam.web.id/',
    repoUrl: null,
    problem:
      'Cake shop customers often struggle to pick the right cake for their event, while pre-orders and payments were still handled manually.',
    solution:
      'A pre-order web app with a product catalog, cake recommendations from the Gemini API based on occasion, guest count, and budget, Google sign-in, and online payments via Midtrans Snap.',
    role:
      'Fullstack Developer, solo project: REST API with Express, Sequelize, and PostgreSQL for product CRUD, pre-orders, and order history; Google OAuth with JWT plus admin and customer authorization; Midtrans Snap (sandbox) integration with webhook verification; React (Vite) client with Redux Toolkit, React Router, and Tailwind CSS.',
    result:
      'The app is live at bigfam.web.id, with the API on AWS EC2 and the client on Vercel. The entire flow, from AI recommendations to payment, can be tried out directly.',
    displayOrder: 1,
  },
  {
    title: 'Dapu.co Coffee E-commerce',
    summary: 'An online store for Gayo Arabica coffee with product search, infinite scroll, and a wishlist, built solo.',
    description:
      'Visitors can search and filter the coffee catalog, scroll through products without changing pages, and save favorites to a wishlist after logging in. The home and product detail pages are server-rendered so search engines can find them easily.',
    techStack: ['Next.js', 'TypeScript', 'MongoDB Atlas', 'Tailwind CSS', 'JWT', 'Zod', 'Vercel'],
    imageUrl: '/images/projects/dapu-co.jpg',
    demoUrl: 'https://dapu-co.vercel.app',
    repoUrl: null,
    problem:
      'A local coffee shop needed its own online storefront that is easy to find through search engines, looks good when shared, and is comfortable for browsing many products.',
    solution:
      'An e-commerce site with the Next.js App Router: server-rendered (SSR) Home and Product Detail pages with dynamic meta tags and Open Graph images, a catalog with search, tag filters, sorting, and infinite scroll, plus a wishlist for logged-in users.',
    role:
      'Fullstack Developer, solo project: REST API with Next.js Route Handlers and MongoDB Atlas for register/login, product listing (search, tag filters, sorting, pagination), and wishlist; JWT authentication in cookies, bcrypt password hashing, and Zod validation; API and wishlist page protection via Next.js middleware; a responsive catalog with debounced search and infinite scroll using Tailwind CSS.',
    result:
      'The store is live at dapu-co.vercel.app. Product pages are server-rendered, so they can be indexed by search engines and show a clean preview when the link is shared.',
    displayOrder: 2,
  },
  {
    title: 'Kataflase Impostor Word Game',
    summary: 'A real-time multiplayer word-guessing game with AI-generated words, clues, and recaps. Built by a team of 3 developers.',
    description:
      'Players join a room, take turns giving clues, then vote to guess who the impostor is. The whole game stays in sync in real time.',
    techStack: ['React', 'React Router', 'Redux Toolkit', 'Tailwind CSS', 'daisyUI', 'Socket.IO', 'Axios', 'Vercel'],
    imageUrl: '/images/projects/kataflase.jpg',
    demoUrl: 'https://kataflase.dipatipaw.web.id',
    repoUrl: null,
    problem:
      'Social games like impostor require every player to see the same game state at the same time, including when a player refreshes the page.',
    solution:
      'Real-time communication via Socket.IO, sessions that resume after a refresh, and round timers that follow the server deadline so all players stay in sync.',
    role:
      'Frontend Developer: built the Home, Room, and Result pages plus responsive lobby, clue, and voting views; a game context for the Socket.IO connection, session resume after refresh, and player actions; a countdown timer synced with the server; an animated SVG mascot with different states for each game phase.',
    result: 'The game is live at kataflase.dipatipaw.web.id and can be played with friends in real time.',
    displayOrder: 3,
  },
];

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert(
      'Projects',
      projects.map((project) => ({ ...project, createdAt: now, updatedAt: now }))
    );
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Projects', null, {});
  },
};
