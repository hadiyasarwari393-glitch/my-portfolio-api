# Assignment 2: Personal Portfolio Management System

**Name:** Hadiya Sarwari
**Group:** SE-2510

## Objective
A backend application built with Node.js and Express.js to manage profiles and skills, using MVC architecture, modular routing, middleware and error handling.

## Setup
```
npm install
npm start
```
The server runs on http://localhost:3000

## Project structure
- `app.js`: creates the server and connects middleware and routes
- `models/`: stores data in arrays and changes it
- `controllers/`: processes requests and sends responses
- `routes/`: defines endpoints with `express.Router()`
- `middleware/`: logging, validation and error handling

## Description of each step
1. Created the project with `npm init -y` and installed Express.
2. Created a server on port 3000 with `express.json()`.
3. Separated the code into models, controllers and routes.
4. Created modular routes for profiles and skills.
5. Implemented CRUD operations.
6. Added validation, logging and centralized error handling.
7. Tested the endpoints with Postman.

## API endpoints
| Method | Endpoint | Success |
|---|---|---|
| GET | /api/profiles, /api/skills | 200 |
| GET | /api/profiles/:id, /api/skills/:id | 200 |
| POST | /api/profiles, /api/skills | 201 |
| PUT | /api/profiles/:id, /api/skills/:id | 200 |
| DELETE | /api/profiles/:id, /api/skills/:id | 200 |

Errors: 400 (invalid data or JSON), 404 (not found), 500 (server error).

## Postman screenshots
### 1. Server running
![Server running](screenshots/01-server.png)

### 2. Get all profiles (200)
![Get all profiles (200)](screenshots/02-get-all.png)

### 3. Get profile by ID (200)
![Get profile by ID (200)](screenshots/03-get-one.png)

### 4. Create profile (201)
![Create profile (201)](screenshots/04-post.png)

### 5. Update profile (200)
![Update profile (200)](screenshots/05-put.png)

### 6. Delete profile (200)
![Delete profile (200)](screenshots/06-delete.png)

### 7. Missing fields (400)
![Missing fields (400)](screenshots/07-missing.png)

### 8. Invalid email (400)
![Invalid email (400)](screenshots/08-email.png)

### 9. Invalid JSON (400)
![Invalid JSON (400)](screenshots/09-json.png)

### 10. Profile not found (404)
![Profile not found (404)](screenshots/10-not-found.png)

### 11. Unknown route (404)
![Unknown route (404)](screenshots/11-route.png)

### 12. Create skill (201)
![Create skill (201)](screenshots/12-skill-post.png)

### 13. Get all skills (200)
![Get all skills (200)](screenshots/13-skills.png)

### 14. Update skill (200)
![Update skill (200)](screenshots/14-skill-put.png)

### 15. Delete skill (200)
![Delete skill (200)](screenshots/15-skill-delete.png)

## Summary
In this project I practiced splitting an Express application into models, controllers and routes. Middleware checks the data before it reaches the controller, and one error handler returns errors as JSON.
