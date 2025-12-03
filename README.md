✅ Features


🔐 Authentication

User Registration (POST /auth/register)

User Login (POST /auth/login)

JWT-based Authentication

Protected Routes using JwtAuthGuard


👤 User Management (CRUD)

All routes under /users are protected:

POST /users – Create user

GET /users – Get all users

GET /users/:id – Get user by ID

PATCH /users/:id – Update user

DELETE /users/:id – Delete user


🗄 Database (Neon)

Hosted PostgreSQL on Neon

Secure connection with SSL

Managed using TypeORM


🧪 Unit Testing (Jest)

Tests for AuthService

Tests for UsersService

Fully mock-based unit tests


🛡 Validation & Error Handling

DTO validation using class-validator

Clean exception handling with NestJS HttpExceptions


🏗 Tech Stack

NestJS (Node.js Framework)

TypeORM (ORM)

PostgreSQL (Neon Database)

JWT Authentication


Jest (Unit Testing)

📦 Installation
npm install


⚙ Environment Variables

Create a .env file in the project root:

DATABASE_URL=postgresql://<user>:<password>@<neon-host>/<database>?sslmode=require
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=1h


▶ Running the Project
Development
npm run start:dev

Production
npm run start:prod


🧪 Running Tests
Unit Tests
npm run test


Test Coverage
npm run test:cov
