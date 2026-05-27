# Vue 3 + Express + MongoDB Todo App

A full-stack Todo application built with **Vue 3**, **Vite**, **Express.js**, **MongoDB**, **Mongoose**, and **Axios**.

This project is a modern learning implementation of a classic Todo CRUD app. It is designed to strengthen full-stack development fundamentals by connecting a Vue 3 frontend to an Express API backed by MongoDB.

## Tech Stack

### Frontend

- Vue 3
- Vite
- Composition API
- Axios
- Bootstrap CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- Dotenv
- Helmet
- Morgan

## Features

- Create new todos
- View all todos
- Update todo names
- Mark todos as completed or incomplete
- Delete todos
- RESTful API structure
- MongoDB data persistence
- Centralized frontend API service
- Basic backend validation and error handling

## Project Structure

```text
vue3-express-mongodb-todo
├── backend
│   ├── .env
│   ├── package.json
│   └── src
│       ├── app.js
│       ├── server.js
│       ├── config
│       │   ├── database.js
│       │   └── env.js
│       ├── middleware
│       │   ├── error-handler.js
│       │   └── not-found.js
│       ├── models
│       │   └── todo.model.js
│       ├── repositories
│       │   └── todo.repository.js
│       └── routes
│           └── todo.routes.js
└── frontend
    ├── .env
    ├── package.json
    └── src
        ├── App.vue
        ├── main.js
        ├── components
        │   ├── CreateTodo.vue
        │   └── TodoList.vue
        └── services
            ├── http.js
            └── todo-service.js
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API health |
| GET | `/todos` | Get all todos |
| GET | `/todos/:id` | Get one todo by ID |
| POST | `/todos` | Create a new todo |
| PUT | `/todos/:id` | Update a todo |
| DELETE | `/todos/:id` | Delete a todo |

## Requirements

Make sure these are installed on your machine:

- Node.js
- npm
- MongoDB

You can use either a local MongoDB installation or Docker.

## Backend Setup

Go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
NODE_ENV=development
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/vue3_express_todos
CORS_ORIGIN=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

The API should run at:

```text
http://localhost:4000
```

Test the health endpoint:

```text
GET http://localhost:4000/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "vue3-express-todo-api"
}
```

## Frontend Setup

Go to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:4000/todos
```

Start the frontend development server:

```bash
npm run dev
```

The frontend should run at:

```text
http://localhost:5173
```

## Testing the API with Postman

### Create Todo

```text
POST http://localhost:4000/todos
```

Body → raw → JSON:

```json
{
  "name": "Learn Vue 3"
}
```

### Get All Todos

```text
GET http://localhost:4000/todos
```

### Update Todo

```text
PUT http://localhost:4000/todos/YOUR_TODO_ID
```

Body → raw → JSON:

```json
{
  "name": "Learn Vue 3 Composition API",
  "done": true
}
```

### Delete Todo

```text
DELETE http://localhost:4000/todos/YOUR_TODO_ID
```

## Example Todo Document

```json
{
  "_id": "665f2a9f123456789abc0001",
  "name": "Learn Vue 3",
  "done": false,
  "createdAt": "2026-01-01T10:00:00.000Z",
  "updatedAt": "2026-01-01T10:00:00.000Z"
}
```

## Learning Objectives

This project helps reinforce:

- Building REST APIs with Express.js
- Connecting Express to MongoDB using Mongoose
- Creating reusable repository functions
- Validating request body data
- Handling API errors cleanly
- Calling backend APIs from Vue 3 using Axios
- Managing frontend state with the Composition API
- Structuring a small full-stack application

## Common Issues

### `req.body` is empty

Make sure the backend has JSON middleware enabled:

```js
app.use(express.json({ limit: '10kb' }));
```

Also make sure your request uses this header:

```text
Content-Type: application/json
```

### Frontend cannot connect to backend

Check the backend CORS setting:

```env
CORS_ORIGIN=http://localhost:5173
```

Check the frontend API base URL:

```env
VITE_API_BASE_URL=http://localhost:4000/todos
```

Restart both servers after changing `.env` files.

### MongoDB connection failed

Make sure MongoDB is running locally at:

```text
mongodb://127.0.0.1:27017
```

## Future Improvements

- Add user authentication
- Add pagination
- Add search and filtering
- Add Pinia for state management
- Add backend request validation library
- Add unit and integration tests
- Add Docker setup for frontend, backend, and MongoDB
- Add deployment configuration

## Repository Description

```text
A full-stack Todo application built with Vue 3, Express.js, MongoDB, Mongoose, and Axios.
```

## License

This project is open-source and available under the MIT License.
