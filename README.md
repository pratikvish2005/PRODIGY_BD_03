# JWT Authentication & Authorization Demo

This project is a ready-to-run Node.js + Express.js backend that uses:
- user registration and login
- bcryptjs for password hashing
- JWT for authentication
- role-based authorization (admin/user)
- an in-memory user array (no database)
- a simple browser UI to test the API

## Features
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile (protected)
- GET /api/auth/admin (admin only)

## Folder Structure
- public/ - simple UI files
- src/app.js - Express app configuration
- src/routes/authRoutes.js - auth endpoints
- src/middleware/authMiddleware.js - JWT verification and role checks
- src/data/users.js - in-memory user store

## Setup
1. npm install
2. npm start
3. Open http://localhost:3000/

## Notes
- The JWT secret defaults to `dev_secret_key` if `JWT_SECRET` is not defined in your environment.
- For a real production app, replace the secret and add a real database.
