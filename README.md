# Full Stack JavaScript Portfolio

My personal portfolio website: a public site plus an admin panel, built end to end with JavaScript.

- **client/**: React 19 + Vite, React Router, Tailwind CSS v4, Framer Motion, three.js
- **server/**: Node.js + Express (MVC), PostgreSQL + Sequelize, JWT + bcryptjs

Features:

- A terminal in the hero that shows the real response from my own `GET /projects` endpoint
- A 3D particle background (three.js) that morphs between shapes and reacts to the cursor
- Dark/light mode, project filter, and a case study page for each project
- A contact form that stores messages in the database
- An admin panel (`/admin`) to manage projects, skills, and messages

## Folder structure

```
client/
  public/              favicon, og-image.png, cv.pdf, project images
  scripts/             generator for og-image, favicon, and apple-touch-icon
  src/
    admin/             admin panel (lazy-loaded as a separate bundle)
    components/        UI components and home page sections
    context/           ToastContext
    data/profile.js    PERSONAL DATA: name, bio, social links
    hooks/             useFetch, useTheme, useScrollSpy, useTypedText
    lib/               api.js (fetch wrapper), particleScene.js (three.js scene, lazy-loaded)
    pages/             HomePage, ProjectDetailPage, NotFoundPage
server/
  config/              database configuration
  controllers/         logic for each endpoint
  middlewares/         authenticate, errorHandler, rateLimit, findById
  migrations/          table schemas and data migrations
  models/              Admin, Project, Skill, Message
  routes/              endpoint definitions
  tests/               API tests (node:test)
  seeders/             initial data from my CV: 3 projects, 31 skills, 1 admin
```

## Running locally

Requirements: Node.js 20+ and a running PostgreSQL 14+.

```bash
npm run install:all                 # install server and client dependencies

cp server/.env.example server/.env  # set DB_*, JWT_SECRET, ADMIN_*
cp client/.env.example client/.env

npm run setup:db                    # create the database, migrate, and seed

npm run dev:server                  # terminal 1 → http://localhost:4000
npm run dev:client                  # terminal 2 → http://localhost:5173
```

Check the API connection: `http://localhost:4000/health`.

### Running tests

```bash
npm test        # from the root, or inside server/
```

The API tests use Node's built-in test runner (`node:test`) and `fetch`, with no extra libraries. They run against a separate database (`DB_NAME` + `_test`, created automatically), so development data is never touched. Covered: login, admin endpoint protection, validation, project and skill CRUD, contact messages, and the error format.

Other database commands (run inside `server/`):

| Command | Purpose |
|---|---|
| `npm run db:migrate` | Create or update tables, and run data migrations |
| `npm run db:seed` | Insert the sample data |
| `npm run db:reset` | Drop all tables, then migrate and seed again (deletes all data) |

### Environment variables

**server/.env**

| Name | Description |
|---|---|
| `PORT` | API port (default 4000) |
| `CLIENT_URL` | Frontend origins allowed by CORS; separate multiple values with commas |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Local PostgreSQL connection |
| `DATABASE_URL` | Used when `NODE_ENV=production` (replaces `DB_*`, SSL enabled) |
| `DB_SSL` | Optional. Set to `false` only to test production mode against a local Postgres without SSL |
| `JWT_SECRET` | Long random string; the server refuses to start without it |
| `JWT_EXPIRES_IN` | How long an admin login lasts, e.g. `1d` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin account created by the seeder |

**client/.env**

| Name | Description |
|---|---|
| `VITE_API_URL` | API address |
| `VITE_SITE_URL` | Website address after deployment, used for the canonical URL and Open Graph |

## Customizing

- `client/src/data/profile.js`: name, greeting, role, pitch, bio, education, email, GitHub, LinkedIn. The page title and SEO meta tags in `index.html` are filled from this file automatically.
- `npm run generate:assets` inside `client/`: regenerates `og-image.png`, `favicon.svg`, and `apple-touch-icon.png` from profile.js (requires Google Chrome).
- `client/public/cv.pdf`: the downloadable CV.
- `client/public/images/profile.webp`: profile photo (6:7 ratio).
- Projects and skills: edit them in the admin panel, or edit the seeders in `server/seeders/` and run `npm run db:reset`.
- Hero background: the particle shapes are listed in `SHAPES` in `client/src/components/HeroBackground.jsx`.

**Project images**: use WebP, about 1200 px wide, 16:10 ratio, under 200 KB. Save them in `client/public/images/projects/` and enter the path in the admin Image field, e.g. `/images/projects/project-name.webp`. All images below the first screen are lazy-loaded.

The accent color (vermilion) and fonts (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono) are set in the `@theme` block of `client/src/index.css`; the Google Fonts link is in `client/index.html`. If you change the color, keep the contrast of white text on `accent-600` buttons at 4.5:1 or higher.

**Performance**: three.js is loaded with a dynamic `import()` after the page renders, so it does not block the first paint. The scene stops rendering when the hero is off screen, and the animation is disabled for visitors who enable "reduce motion" in their OS.

## Admin panel

Open `/admin` and log in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

- **Projects**: add, edit, and delete. The lowest display order appears first.
- **Skills**: grouped by category; icons use slugs from [simpleicons.org](https://simpleicons.org).
- **Messages**: read messages from the contact form, reply by email, or delete them.

The login token is stored in localStorage. If the token expires or the server rejects it, the admin is logged out automatically.

## API

Admin endpoints require an `Authorization: Bearer <token>` header from `/auth/login`.

| Method | Endpoint | Access | Notes |
|---|---|---|---|
| POST | `/auth/login` | public | Body `{ email, password }`, limited to 10 attempts per 15 minutes |
| GET | `/projects` | public | Sorted by `displayOrder` |
| GET | `/projects/:id` | public | |
| POST | `/projects` | admin | Required: `title`, `summary`, `techStack` (array) |
| PUT | `/projects/:id` | admin | Send only the fields that change |
| DELETE | `/projects/:id` | admin | |
| GET | `/skills` | public | |
| POST | `/skills` | admin | Required: `name`, `category` (`frontend`/`backend`/`database`/`tools`) |
| PUT | `/skills/:id` | admin | |
| DELETE | `/skills/:id` | admin | |
| POST | `/messages` | public | Body `{ name, email, content }`, limited to 5 messages per hour per IP |
| GET | `/messages` | admin | Newest first |
| DELETE | `/messages/:id` | admin | |

**Response format**
- Success: `{ "data": ... }`. `DELETE` replies `204` with no body.
- Error: `{ "error": { "message": "...", "details": [{ "field", "message" }] } }`. `details` is only present on validation errors.
- Status codes: `200`, `201` created, `204` deleted, `400` invalid data, `401` not logged in or invalid token, `404` not found, `409` duplicate, `429` too many requests, `500` server error.

Example:
```bash
TOKEN=$(curl -s -X POST localhost:4000/auth/login -H 'Content-Type: application/json' \
  -d '{"email":"admin@example.com","password":"admin12345"}' | node -pe "JSON.parse(require('fs').readFileSync(0)).data.token")
curl -X POST localhost:4000/skills -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"name":"Docker","category":"tools","icon":"docker"}'
```

## Deployment

Stack used: **Neon** (PostgreSQL, free tier), **AWS EC2** (server, PM2 + Nginx), **Vercel** (client, free subdomain).

> The client on Vercel is served over HTTPS, so the API must use HTTPS too (browsers block HTTP requests from HTTPS pages). Without your own domain, use [sslip.io](https://sslip.io): `api.<IP-with-dashes>.sslip.io` points to the EC2 IP automatically and can get a Let's Encrypt certificate.

### 1. Database (Neon)

Create a project at [neon.tech](https://neon.tech) and copy the connection string (format `postgresql://user:pass@host/db?sslmode=require`). This is your `DATABASE_URL`.

### 2. Server (EC2)

1. Create an Ubuntu 24.04 instance (t2.micro/t3.micro) and attach an **Elastic IP** so the address does not change. Security group: open port 22 (SSH, ideally only from your IP), 80, and 443.
2. SSH in and install Node 22, Nginx, PM2, and certbot:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
   sudo apt install -y nodejs nginx certbot python3-certbot-nginx git
   sudo npm install -g pm2
   ```
3. Get the code and install the server dependencies:
   ```bash
   git clone https://github.com/USERNAME/REPO.git portfolio
   cd portfolio/server && npm ci
   cp .env.example .env && nano .env
   ```
   Fill in `.env`: `NODE_ENV=production`, `DATABASE_URL` from Neon, a random `JWT_SECRET` (generate one with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`), `CLIENT_URL=https://project-name.vercel.app`, and a strong `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The `DB_*` values can be left as they are.
4. Create the tables and initial data (seed only once), then start with PM2:
   ```bash
   NODE_ENV=production npm run db:migrate
   NODE_ENV=production npm run db:seed
   pm2 start ecosystem.config.js
   pm2 save && pm2 startup   # run the command that pm2 startup prints
   ```
5. Set up Nginx as a reverse proxy with HTTPS (replace `API_DOMAIN`, e.g. `api.13-250-10-20.sslip.io` for IP `13.250.10.20`):
   ```bash
   sudo cp ../deploy/nginx-portfolio-api.conf /etc/nginx/sites-available/portfolio-api
   sudo sed -i 's/API_DOMAIN/api.13-250-10-20.sslip.io/' /etc/nginx/sites-available/portfolio-api
   sudo ln -s /etc/nginx/sites-available/portfolio-api /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d api.13-250-10-20.sslip.io
   ```
6. Check: `https://API_DOMAIN/health` should reply `{"status":"ok",...}`.

Updating the code later: `git pull && npm ci && NODE_ENV=production npm run db:migrate && pm2 reload portfolio-api`.

### 3. Client (Vercel)

1. Import the repo at [vercel.com](https://vercel.com/new) and set **Root Directory** to `client` (Vite is detected automatically).
2. Environment variables: `VITE_API_URL=https://API_DOMAIN` and `VITE_SITE_URL=https://project-name.vercel.app`, then deploy.
3. `vercel.json` is already set up so refreshing `/projects/1` or `/admin` does not return 404.
4. If the Vercel address differs from `CLIENT_URL` on the server, update `.env` on EC2 and run `pm2 reload portfolio-api --update-env`.

After deploying: open `/health`, make sure the hero terminal lists the projects, send a message from the contact form, log in to `/admin`, and check the link preview at [opengraph.xyz](https://www.opengraph.xyz).
