Swagger-App-Integration
Description

This is a sample Node.js project demonstrating Express API integration with Swagger for API documentation.
The project includes endpoints for user management and demonstrates basic CRUD operations.

Features

RESTful API built with Express.js

Swagger UI integration for API documentation

Sample user endpoints:

Get all users

Get user by ID

Middleware for:

Security (helmet)

CORS (cors)

Rate limiting (express-rate-limit)

Global error handling

MongoDB connection setup (stubbed for future database integration)

Project Structure
├── src/
│   ├── configs/           # Configuration files (Swagger, DB)
│   ├── controllers/       # Route controllers
│   ├── routes/            # Route definitions
│   ├── services/          # Business logic / services
│   ├── utils/             # Utility functions and mock data
│   └── middlewares/       # validation  
├── dist/                  # Compiled JS files
├── .env                   # Environment variables
├── package.json
└── index.ts               # Main server entry point

Installation

Clone the repository:

git clone <your-repo-url>
cd Swagger-App-Integration


Install dependencies:

npm install


Create a .env file (example):

PORT=5000

NODE_ENV=development


Start the server:

npm run dev

Usage

Open your browser and navigate to:

http://localhost:5000/api-docs


Swagger UI will display your API endpoints for testing.

Example API Calls

Get all users:

GET http://localhost:5000/api/users/get-all-users


Get user by ID:

GET http://localhost:5000/api/users/get-user/:id

Dependencies

Express

Swagger UI Express

Swagger JSDoc

Helmet

CORS

Express Rate Limit

TypeScript
