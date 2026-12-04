# Artisan Alley — CS4032 Full-Stack Semester Project

**Topic:** Handmade craft marketplace (Assignment 3 topic retained)  
**Group:** G05 (individual submission, subject to instructor approval)  
**Developer:** Insharah Aman · i22-1653  
**Repository:** https://github.com/in5h/artisan-alley

## Stack
Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, MongoDB, Prisma ORM 6, Auth.js Credentials, bcryptjs and Zod.

## Features
- Existing Artisan Alley visual identity retained
- Database-backed crafts, artisan profiles, categories, favourites and requests
- 3 roles: USER, ARTISAN and ADMIN with server-side permission checks
- Registration with bcrypt password hashing, session login and logout
- Own-data restrictions on requests and artisan craft management
- Server Components and Server Actions
- Protected routing through Next.js 16 `proxy.ts` plus route-level checks
- Search and category filtering, API CRUD and consistent JSON error responses

## Setup

Use Node.js 22+ and a MongoDB Atlas cluster. MongoDB requires a replica-set-capable deployment; Atlas provides one.

```bash
npm install
cp .env.example .env
# Edit DATABASE_URL and AUTH_SECRET (never commit .env)
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev
```

Create AUTH_SECRET using `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`.
On Windows PowerShell use `Copy-Item .env.example .env`. Open http://localhost:3000.

**Important:** The assignment's MongoDB requirement conflicts with its `prisma migrate dev` requirement. MongoDB uses `prisma db push` rather than Prisma migration files. See `prisma/migrations/README.md`.

## Demo accounts (seeded for development only)

| Role | Email | Password | Page |
| --- | --- | --- | --- |
| Admin | admin@test.com | Admin@123 | /admin |
| Customer | user@test.com | User@123 | /dashboard |
| Artisan | clay@test.com | Artisan@123 | /artisan |

**Remove/change public demonstration passwords before real deployment.**

## Site routes

| Page | Access |
| --- | --- |
| /, /about, /crafts, /crafts/[id], /artisans, /artisans/[id] | Public |
| /login, /register | Logged-out visitors |
| /dashboard, /favourites | Authenticated |
| /request | USER |
| /artisan | ARTISAN |
| /admin | ADMIN |

## API documentation

| Method | Endpoint | Authentication | Role | Request body | Success |
| --- | --- | --- | --- | --- | --- |
| GET | /api/crafts?q=&category= | No | Public | — | 200 array |
| GET | /api/crafts/[id] | No | Public | — | 200 craft |
| POST | /api/crafts | Yes | ARTISAN/ADMIN | name,category,price,image,description, optional sellerId for admin | 201 craft |
| PATCH/PUT | /api/crafts/[id] | Yes | Craft owner/ADMIN | craft fields | 200 craft |
| DELETE | /api/crafts/[id] | Yes | Craft owner/ADMIN | — | 200 |
| GET | /api/artisans | No | Public | — | 200 array |
| POST | /api/register | No | Public | name,email,password | 201 account |
| GET | /api/requests | Yes | Role-filtered | — | 200 array |
| POST | /api/requests | Yes | USER | craftId,quantity | 201 request |
| PATCH | /api/requests/[id] | Yes | Owner or assigned artisan/ADMIN | quantity/status | 200 request |
| DELETE | /api/requests/[id] | Yes | Owner/ADMIN | — | 200 |
| GET | /api/favourites | Yes | Account owner | — | 200 array |
| POST | /api/favourites | Yes | Authenticated | craftId | 201 favourite |
| DELETE | /api/favourites/[id] | Yes | Account owner | — | 200 |
| GET | /api/admin/users | Yes | ADMIN | — | 200 safe user summaries |

All API errors use `{"error":"Explanation"}`; expected statuses: 400 bad input, 401 unauthenticated, 403 forbidden, 404 missing entity, 500 unexpected server error. List search parameters are `q` and `category`.

## Data model and seed
Six Prisma models: User, ArtisanProfile, Category, Craft, CustomRequest, Favourite. The `Favourite` model implements the many-to-many relationship. The seed loads three or more accounts, 18 crafts, artisan profiles and categories (over 20 records). Database diagram source: `docs/erd.md`.

## Deployment
Create MongoDB Atlas connection, add `DATABASE_URL`, `AUTH_SECRET`, `AUTH_TRUST_HOST=true` to Vercel environment variables and deploy. Apply `npx prisma db push` and `npx prisma db seed` to the chosen database before first use. Avoid publicly displaying seeded passwords on a real deployment.

**Deployment and build have not been verified in this branch.** Do not claim bonus deployment marks until the live site and role flows are tested.

## Developer contributions
| Member | Work |
| --- | --- |
| Insharah Aman (i22-1653) | Frontend UI, database design, APIs, Auth.js, server actions, role protection, tests and docs |

## Submission
Create `Project_G05_i22-1653.zip` without `node_modules`, `.next` or `.env`. Confirm the single-member submission and MongoDB migration exception with the course instructor. Add the final demo video and deployed site links here once available.

## AI disclosure
ChatGPT assisted with backend scaffolding, route design, schema, permissions and documentation. Review and validate all generated code before submission.
