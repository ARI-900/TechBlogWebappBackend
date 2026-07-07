<h1 align="center">
  📝 TechBlog — REST API Backend
</h1>

<p align="center">
  A scalable, production-ready RESTful API for a full-featured tech blogging platform — built with <strong>Node.js</strong>, <strong>Express.js</strong>, and <strong>MongoDB Atlas</strong>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-v24+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/pnpm-Package%20Manager-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm" />
</p>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [API Reference](#-api-reference)
  - [User Routes](#-user-routes)
  - [Blog Routes](#-blog-routes)
  - [Comment Routes](#-comment-routes)
- [Authentication](#-authentication)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)

---

## 🚀 Overview

TechBlog Backend is the server-side engine for a modern blogging platform. It handles user authentication (with role-based access), full blog post CRUD operations, and a commenting system — all exposed through a clean, versioned REST API (`/api/v1`).

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure, stateless token-based auth stored in HTTP-only cookies
- 👥 **Role-Based Access Control** — Separate `user` and `admin` roles with protected routes
- 📝 **Full Blog CRUD** — Create, read, update, and delete blog posts with category support
- 🔗 **Related Posts** — Endpoint to fetch related content by post ID
- 💬 **Comment System** — Post and retrieve comments linked to blog entries
- 🛡️ **Security** — Passwords hashed with `bcryptjs`, CORS configured for the frontend origin
- 📦 **Clean Architecture** — MVC pattern with separate layers for Routes, Controllers, Models, and Middlewares

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Runtime** | Node.js v24+ |
| **Framework** | Express.js 4.x |
| **Database** | MongoDB Atlas (via Mongoose 8.x) |
| **Auth** | JSON Web Tokens (`jsonwebtoken`) |
| **Password Hashing** | `bcryptjs` |
| **Config** | `dotenv` |
| **Dev Server** | `nodemon` |
| **Package Manager** | `pnpm` |

---

## 📁 Project Structure

```
backend/
├── config/
│   └── Database.js          # MongoDB Atlas connection logic
├── controllers/
│   ├── UserController.js    # Register, login, logout, manage users
│   ├── blogController.js    # Blog CRUD & related posts logic
│   └── commentController.js # Post & fetch comments
├── middlewares/
│   ├── verifyToken.js       # JWT verification middleware
│   ├── admin.js             # Admin role guard middleware
│   └── generateToken.js     # JWT token generation utility
├── models/
│   ├── UserModel.js         # User schema (username, email, password, role)
│   ├── BlogModel.js         # Blog schema (title, content, category, author, etc.)
│   └── CommentModel.js      # Comment schema
├── routes/
│   ├── userRoute.js         # /api/v1/users/*
│   ├── blogRoute.js         # /api/v1/blogs/*
│   └── commentRoute.js      # /api/v1/comments/*
├── .env                     # Environment variables (not committed)
├── .gitignore
├── index.js                 # App entry point — Express setup & middleware registration
└── package.json
```

---

## 📡 API Reference

> **Base URL:** `http://localhost:3000/api/v1`

---

### 👤 User Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| `POST` | `/users/user-register` | Register a new user | ❌ |
| `POST` | `/users/user-login` | Log in & receive auth cookie | ❌ |
| `POST` | `/users/user-logout` | Clear auth cookie | ❌ |
| `GET` | `/users/get-all-user` | Fetch all registered users | ❌ |
| `GET` | `/users/get-user-id/:id` | Get a specific user by ID | ❌ |
| `PUT` | `/users/update-role/:id` | Update a user's role | ❌ |
| `DELETE` | `/users/delete-account/:id` | Delete a user account | ❌ |

---

### 📝 Blog Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| `GET` | `/blogs/get-all-posts` | Fetch all blog posts | ❌ |
| `GET` | `/blogs/get-post/:id` | Fetch a single blog post by ID | ❌ |
| `GET` | `/blogs/related-posts/:id` | Fetch related posts | ❌ |
| `POST` | `/blogs/create-post` | Create a new blog post | ✅ Admin |
| `PUT` | `/blogs/update-post/:id` | Update a blog post | ✅ Admin |
| `DELETE` | `/blogs/delete-post/:id` | Delete a blog post | ✅ Admin |

---

### 💬 Comment Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| `POST` | `/comments/post-comment` | Submit a new comment | ❌ |
| `GET` | `/comments/get-comments` | Fetch all comments | ❌ |

---

## 🔐 Authentication

This API uses **JWT (JSON Web Tokens)** for authentication.

1. Upon a successful `POST /users/user-login`, a signed JWT is set as an **HTTP-only cookie** named `token`.
2. Protected routes use the `verifyToken` middleware, which reads this cookie and decodes the payload (`userId`, `email`, `role`).
3. Admin-only routes additionally pass through the `isAdmin` middleware, which verifies `role === 'admin'`.
4. To log out, call `POST /users/user-logout` — the cookie is cleared server-side.

---

## ⚡ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [pnpm](https://pnpm.io/) (`npm install -g pnpm`)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account with a cluster configured

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/ARI-900/TechBlogWebappBackend.git
cd TechBlogWebappBackend/backend

# 2. Install dependencies
pnpm install

# 3. Set up your environment variables
cp .env.example .env
# (Edit .env with your own values — see section below)

# 4. Start the development server
pnpm run dev
```

The server will start on `http://localhost:3000`.

### Scripts

| Command | Description |
|---------|-------------|
| `pnpm run dev` | Start server with hot-reload via `nodemon` |
| `pnpm start` | Start server in production mode |

---

## 🔑 Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

```env
# Server
PORT=3000

# MongoDB Atlas Connection String
DATABASE_URL=mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/?appName=Cluster0

# JWT Secret Key (use a long, random string in production)
JWT_SECRET_KEY=your_super_secret_key_here
```

> ⚠️ **Important:** Never commit your `.env` file to version control. It is already included in `.gitignore`.

> ⚠️ **MongoDB Atlas:** Make sure your current IP address is whitelisted in your Atlas cluster under **Security → Network Access**.

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/ARI-900"><strong>Arijit Chowdhury</strong></a>
  &nbsp;|&nbsp;
  <a href="https://github.com/ARI-900/TechBlogWebappBackend">🔗 View on GitHub</a>
</p>
