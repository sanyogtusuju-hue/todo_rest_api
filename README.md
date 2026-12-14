<<<<<<< HEAD
# To Do List REST API

A collaborative To Do List REST API built with Node.js, Express and MongoDB (Mongoose).

## Project structure

```
todo_api/
  server.js                  entry point (loads env, connects DB, starts server)
  app.js                     Express app, middleware and route mounting
  config/db.js               MongoDB connection
  models/Task.js             Task schema
  routes/tasks.js            CRUD routes
  middleware/errorHandler.js global error handler
  api.http                   sample requests (VS Code REST Client)
  todo_api.postman_collection.json   Postman collection
  .env.example               environment variable template
```

## Database setup

1. Install Node.js 18 or later.
2. Install dependencies: `npm install`
3. Copy the environment template: `cp .env.example .env` (on Windows: `copy .env.example .env`)
4. Set `MONGO_URI` in `.env` using ONE of the options below.

### Option A: Local MongoDB

Install MongoDB Community Server and make sure the service is running, then use:

```
MONGO_URI=mongodb://127.0.0.1:27017/todo_db
```

### Option B: MongoDB Atlas (cloud)

1. Create a free cluster at https://www.mongodb.com/atlas
2. Database Access: add a database user with a password.
3. Network Access: add your current IP address (or 0.0.0.0/0 for testing only).
4. Click Connect, choose Drivers, and copy the connection string.
5. Put it in `.env`, adding the database name and your password:

```
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/todo_db?retryWrites=true&w=majority
```

### Run

```
npm start
```

Expected terminal output:

```
MongoDB connected
Server running on port 5000
```

## Endpoints

| Method | Path | Description | Success |
|--------|------|-------------|---------|
| POST | /api/tasks | Create a task (title required) | 201 |
| GET | /api/tasks | List tasks, optional `?completed=true` or `false` | 200 |
| GET | /api/tasks/:id | Get one task | 200 |
| PATCH | /api/tasks/:id | Update a task | 200 |
| DELETE | /api/tasks/:id | Delete a task | 200 |

Errors: 400 for validation or invalid JSON, 404 for unknown task or route, 500 for unexpected server or database errors (no stack trace is returned).

## Testing

Open `api.http` in VS Code with the REST Client extension, or import `todo_api.postman_collection.json` into Postman. Create a task first, then copy its `_id` into the `id` variable (or the Postman `taskId` variable).
=======
# todo_rest_api
To-Do List REST API using Node.js, Express and MongoDB
>>>>>>> 28e8017c2c4788fe83b507ade937a00a67be9397
