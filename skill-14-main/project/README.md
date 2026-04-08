# User Authentication & Session Management

A full-stack web application built with **React** (frontend) and **Spring Boot** (backend) that implements user registration, login, session management, and profile display.

---

## Project Structure

```
auth-app/
├── frontend/      ← React application (Create React App)
└── backend/       ← Spring Boot REST API
```

---

## Features

- **Register** — Create a new account (username, email, password, first/last name)
- **Login** — Authenticate and store session in `localStorage`
- **Home** — Protected page, only accessible when logged in
- **Profile** — Fetches full user details from the backend by stored `userId`
- **Logout** — Clears `localStorage` and redirects to Login
- **Redirect** — Unauthenticated users are redirected to `/login` automatically
- **BCrypt** — Passwords are hashed with BCrypt before saving

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, React Router v6, Axios  |
| Backend   | Spring Boot 3.2, Spring Data JPA  |
| Database  | H2 (dev) / MySQL (prod)           |
| Security  | BCrypt (Spring Security Crypto)   |

---

## Getting Started

### Prerequisites

- Node.js 18+
- Java 17+
- Maven 3.8+
- MySQL (optional — H2 is used by default)

---

### Backend Setup

```bash
cd backend
mvn spring-boot:run
```

The API starts at `http://localhost:8080`.

> **H2 Console** (dev only): `http://localhost:8080/h2-console`
> - JDBC URL: `jdbc:h2:mem:authdb`
> - User: `sa` | Password: *(empty)*

#### Switch to MySQL

Edit `src/main/resources/application.properties`:

```properties
# Comment out the H2 block and uncomment MySQL:
spring.datasource.url=jdbc:mysql://localhost:3306/authdb?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The React app starts at `http://localhost:3000`.

---

## API Endpoints

| Method | Endpoint              | Description              | Auth Required |
|--------|-----------------------|--------------------------|---------------|
| POST   | `/api/auth/register`  | Register a new user      | No            |
| POST   | `/api/auth/login`     | Login and get userId     | No            |
| GET    | `/api/users/{id}`     | Get user profile by ID   | No*           |

> *Auth is managed on the frontend via `localStorage`. A JWT layer can be added as an enhancement.

### Request/Response Examples

**POST `/api/auth/register`**
```json
// Request
{
  "username": "janedoe",
  "email": "jane@example.com",
  "password": "secret123",
  "firstName": "Jane",
  "lastName": "Doe"
}

// Response 201
{ "message": "User registered successfully.", "userId": 1, "username": "janedoe" }
```

**POST `/api/auth/login`**
```json
// Request
{ "username": "janedoe", "password": "secret123" }

// Response 200
{ "message": "Login successful.", "userId": 1, "username": "janedoe" }
```

**GET `/api/users/1`**
```json
// Response 200
{
  "id": 1,
  "username": "janedoe",
  "email": "jane@example.com",
  "firstName": "Jane",
  "lastName": "Doe",
  "createdAt": "2024-01-15T10:30:00"
}
```

---

## Session Management

- On successful login, `{ userId, username }` is saved to `localStorage` under the key `authUser`.
- All protected routes (`/home`, `/profile`) check `localStorage` before rendering.
- Logout clears `localStorage` and redirects to `/login`.
- The Profile page reads `userId` from `localStorage` and calls `GET /api/users/{id}` to fetch full details.

---

## Folder Structure (Frontend)

```
frontend/src/
├── components/
│   └── Navbar.js          ← Navigation bar with Home, Profile, Logout
├── pages/
│   ├── Register.js        ← Registration form
│   ├── Login.js           ← Login form
│   ├── Home.js            ← Protected home dashboard
│   └── Profile.js         ← Fetches and displays user profile
├── styles/
│   └── global.css         ← All styles
├── utils/
│   ├── api.js             ← Axios instance
│   └── auth.js            ← localStorage helpers
└── App.js                 ← Routes + PrivateRoute guard
```

## Folder Structure (Backend)

```
backend/src/main/java/com/auth/app/
├── AuthApplication.java           ← Entry point
├── config/
│   ├── CorsConfig.java            ← CORS configuration
│   ├── SecurityConfig.java        ← Disable default Spring Security login
│   └── GlobalExceptionHandler.java
├── controller/
│   ├── AuthController.java        ← /api/auth/register & /login
│   └── UserController.java        ← /api/users/{id}
├── model/
│   └── User.java                  ← JPA Entity
├── repository/
│   └── UserRepository.java        ← Spring Data JPA
└── service/
    ├── AuthService.java           ← Register + Login logic (BCrypt)
    └── UserService.java           ← Fetch user by ID
```

---

## GitHub Repository Structure

```
your-repo/
├── frontend/
├── backend/
└── README.md
```

Push with:
```bash
git init
git add .
git commit -m "feat: user authentication with React + Spring Boot"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```
