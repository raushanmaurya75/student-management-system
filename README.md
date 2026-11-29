# Student Management System

Assignment 1: A backend API to manage student records with authentication and
role-based access, plus a simple web UI.

## Tech stack

- Node.js + Express (API)
- MongoDB + Mongoose (database)
- bcrypt (password hashing)
- JWT (login tokens)
- Plain HTML, CSS and JavaScript (UI, no framework)

## Features

- Register and login with email and password
- Passwords are hashed with bcrypt before saving
- A JWT is generated on login and checked by auth middleware on every student route
- Two roles:
  - **admin** - can add, update and delete student records
  - **student** - can only view student records
- Student management: add, list, view one, update, delete
- Search and filters: by city, by department, marks greater than a value,
  age range, and sort by marks (ascending or descending)

## How to run

1. Install [Node.js](https://nodejs.org) (version 18 or newer).
2. Clone this repo and open a terminal in the project folder.
3. Install the packages:

   ```
   npm install
   ```

4. Start the server:

   ```
   npm start
   ```

5. Open http://localhost:3000 in a browser.

The app works out of the box without installing MongoDB: if no `MONGO_URI` is
set, it uses a temporary in-memory database (data resets when the server
restarts). To use a real MongoDB, copy `.env.example` to `.env` and set
`MONGO_URI` to your connection string.

### Optional demo data

```
npm run seed
```

This adds 8 sample students and two demo logins:

- Admin: `admin@example.com` / `admin123`
- Student: `student@example.com` / `student123`

## API endpoints

| Method | Endpoint             | Purpose               | Role    |
| ------ | -------------------- | --------------------- | ------- |
| POST   | /api/auth/register   | Register a user       | public  |
| POST   | /api/auth/login      | Log in, returns a JWT | public  |
| POST   | /api/students        | Add a student         | admin   |
| GET    | /api/students        | Get all students      | logged in |
| GET    | /api/students/:id    | Get a student by ID   | logged in |
| PUT    | /api/students/:id    | Update a student      | admin   |
| DELETE | /api/students/:id    | Delete a student      | admin   |

Send the token as `Authorization: Bearer <token>` on all `/api/students` calls.

### Filter query params for GET /api/students

- `?city=Delhi` - students from a city
- `?department=CSE` - students in a department
- `?minMarks=80` - students with marks greater than 80
- `?minAge=18&maxAge=25` - students within an age range
- `?sort=asc` or `?sort=desc` - sort by marks

These can be combined, for example:
`/api/students?department=CSE&minMarks=60&sort=desc`
