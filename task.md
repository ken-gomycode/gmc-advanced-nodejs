
In this checkpoint, you will build a Task Manager REST API that allows users to authenticate (via JWT or Google), and manage their personal tasks securely. You will apply core security practices, implement clean error handling, and enforce basic access control.

This project checks your understanding of:

Handling errors consistently
Authenticating users using JWT and Passport.js (Google OAuth)
Securing routes and sanitizing input

Instructions
Focus on completing the following essential tasks:

Authentication

Implement JWT-based login/signup
Add Google OAuth login with Passport.js
Store the JWT in an HTTP-only secure cookie
Protect private routes using verifyToken middleware
Task Routes

Users can:
POST /tasks → create a task
GET /tasks → view their tasks
DELETE /tasks/:id → delete their task
Ensure only the owner of the task can access or delete it
Security Best Practices

Use helmet to secure headers
Use xss-clean and express-mongo-sanitize to sanitize input
Add basic rate limiting (e.g., on login route)
Error Handling

Create a reusable AppError class
Add centralized error-handling middleware
Wrap async route logic with a catchAsync() utility



