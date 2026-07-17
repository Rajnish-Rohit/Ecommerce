# 🛡️ Nexora — Backend REST API

This is the backend RESTful API service that powers the Nexora e-commerce boutique experience. Built with Node.js, Express, TypeScript, and MongoDB.

---

## ⚙️ Core Architecture & Features

- **Language & Framework**: Node.js, Express (v5), and TypeScript for strict type checking.
- **Database Interaction**: MongoDB with Mongoose ODM for schemas, models, and queries.
- **Security & Authorization**: JWT (JSON Web Tokens) with custom cookie-parser middleware for secure session authentication.
- **Password Protection**: Salting and hashing via `bcryptjs`.
- **MVC Structure**: Standard Model-View-Controller modular components:
  - `src/models`: Mongoose database schemas.
  - `src/controllers`: Request handlers and business logic.
  - `src/routes`: Express route endpoints.
  - `src/middlewares`: Custom auth guards, validation checks, and error boundaries.
  - `src/config`: Connection states and database configurations.

---

## 🛠️ Technology Stack

- **Server**: Express
- **Database**: MongoDB (via Mongoose)
- **Runtime**: ts-node (dev), Node.js (prod)
- **Encryption**: bcryptjs, jsonwebtoken
- **Development tools**: nodemon, ts-node-dev

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (`.env`)
Create a `.env` file in the backend root directory (do not commit this file to Git):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/nexora
JWT_SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173
```

### 3. Run Development Server
Launches Nodemon with TypeScript auto-reload:
```bash
npm run dev
```

### 4. Build for Production
Compiles the TypeScript source files to JavaScript:
```bash
npm run build
```
Compiled files will be exported to `/dist`.

---

## 📂 Codebase Directory Structure

```
backend/
├── src/
│   ├── config/             # Database connection setups
│   ├── controllers/        # Request handlers (Auth, Products, Cart)
│   ├── middlewares/        # Authentication and validation intercepts
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routing registration
│   ├── services/           # Helper business services
│   ├── types/              # TS interface declarations
│   └── server.ts           # REST API entry point
├── package.json
└── tsconfig.json
```
