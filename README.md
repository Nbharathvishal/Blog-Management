# Blog Management Application

A full-stack Blog Management Application built with **Next.js (App Router)**, **Node.js + Express.js**, and **MySQL**.

## Features

- **Public Website**:
  - Homepage displaying a responsive grid of blog cards (featured image, title, publish date, excerpt).
  - Individual blog detail pages (`/blogs/[id]`) with full content and back navigation.
  - Consistent loading, empty, and error states.
- **Blog Administration**:
  - Admin dashboard (`/admin`) with total blog count and quick actions.
  - Management list (`/admin/blogs`) with edit and delete actions.
  - Create (`/admin/blogs/create`) and Edit (`/admin/blogs/edit/[id]`) forms with client-side & server-side validation and live image preview.
  - Delete confirmation modal that removes both the database record and uploaded image file.
- **Security & Reliability**:
  - Parameterized MySQL queries (`mysql2/promise` connection pool).
  - Multer file upload validation (JPEG, PNG, WebP, 5MB limit, magic-byte signature verification, safe cleanup on failure/update/delete).
  - Helmet security headers, CORS, and API rate limiting.

## Prerequisites

- Node.js 20+
- MySQL 8+

## Database Setup

Import `database/schema.sql` into your MySQL server:

```bash
mysql -u root -p < database/schema.sql
```

## Environment Variables

Copy `.env.example` to `backend/.env` and `frontend/.env.local` and update values as needed:

- `PORT`: Backend server port (default `5000`)
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`: MySQL connection settings
- `CORS_ORIGIN`: Allowed frontend origin (default `http://localhost:3000`)
- `NEXT_PUBLIC_API_BASE_URL`: Backend API base URL (default `http://localhost:5000/api/v1`)

## Running Locally

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
