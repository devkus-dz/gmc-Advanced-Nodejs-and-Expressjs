# Secure Task Manager API (MVC Architecture)

A robust, secure Node.js Task Management API built with Express 4. This project demonstrates advanced authentication flows (JWT & Google OAuth), security best practices, and a clean MVC (Model-View-Controller) architecture.

## 🚀 Features

- **Authentication:** Dual-system support for manual JWT-based login and Google OAuth 2.0.
- **Security Layers:**
  - **Helmet:** Secures HTTP headers.
  - **XSS-Clean:** Sanitizes user input to prevent Cross-Site Scripting.
  - **Mongo-Sanitize:** Prevents NoSQL Query Injection.
  - **Rate Limiting:** Protects against Brute-force and DoS attacks.
  - **HTTP-Only Cookies:** Securely stores JWTs, inaccessible via client-side JavaScript.
- **CRUD Operations:** Full Task management with strict ownership checks (Users only see/edit their own data).
- **Centralized Error Handling:** Global middleware for consistent JSON error responses.

---

## 📂 Project Structure

```text
/
├── src/
│   ├── config/
│   │   └── passport.js         # Google OAuth Strategy configuration
│   ├── controllers/
│   │   └── taskController.js   # Logical processing for tasks
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT protection gatekeeper
│   ├── models/
│   │   └── taskModel.js        # Mock data model (Encapsulated logic)
│   ├── routes/
│   │   ├── authRoutes.js       # Routes for Login/Logout/Google OAuth
│   │   └── taskRoutes.js       # Routes for Task CRUD
│   ├── utils/
│   │   ├── AppError.js         # Custom operational error class
│   │   └── catchAsync.js       # Wrapper to eliminate try-catch blocks
│   └── app.js                  # Express app orchestration
├── .env                        # Environment variables (private)
├── .env_copy                   # Environment template
├── server.js                   # Entry point (Starts the server)
└── package.json                # Dependencies and scripts
```

## 🛠️ Installation & Setup

- Rename .env_copy to .env.

- Fill in your JWT_SECRET and Google OAuth credentials.

- Start the server:

```Bash
npm start
```

## 🧪 API Testing Guide (Using Bruno/Postman)

### 1. Authentication (JWT)

- Route: POST /api/auth/login

- Body: Use the username/password defined in your .env.

- Result: You will receive a jwt cookie automatically.

### 2. Task Management (Protected)

- GET /api/tasks: Retrieve all tasks owned by your logged-in user.

- POST /api/tasks: Create a new task.

- PATCH /api/tasks/:id: Update task status or title.

- DELETE /api/tasks/:id: Remove a task (Ownership is verified).

### 3. Google OAuth

- Navigate to http://localhost:3000/api/auth/google in your browser.

- After successful login, you will be redirected to the tasks list.

### 4. Logout

- GET /api/auth/logout: Clears the secure cookie.

## 🛡️ Security Implementation Notes

- Ownership Check: Every request to update or delete a task verifies the ownerId against the req.user.id extracted from the JWT.

- Sanitization: Input is automatically cleaned of malicious scripts and NoSQL operators before reaching the controller logic.
