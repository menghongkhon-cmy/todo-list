# My Todo List Backend API

A beginner-friendly REST API for the My Todo List frontend. It stores tasks in a real MongoDB database using Mongoose.

## Technologies
- Node.js and Express.js
- MongoDB and Mongoose
- dotenv for environment variables
- cors for frontend access
- nodemon for development

## Requirements
Install Node.js LTS and either MongoDB Community Server locally or create a MongoDB Atlas cluster. Check Node.js and npm:

```bash
node -v
npm -v
```

## Installation

Open this folder in VS Code and run:

```bash
npm install
```

This reads `package.json` and installs the required packages into `node_modules/`.

## MongoDB setup

The included local `.env` file is configured for a local MongoDB server:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/todo_list_db
FRONTEND_URL=http://127.0.0.1:5500
```

1. Start your local MongoDB service, or create a MongoDB Atlas cluster.
2. For Atlas, create a database user and add your development IP address under Network Access.
3. Select Connect → Drivers and copy the connection string.
4. Replace `MONGODB_URI` in your local `.env` with the Atlas URI. Example format: `mongodb+srv://USERNAME:PASSWORD@cluster.example.mongodb.net/todo_list_db`.
5. Replace the username and password with your database user's credentials. URL-encode special characters in the password.
6. Never commit `.env` or share its credentials. `.gitignore` excludes it from Git.

Mongoose uses the database name `todo_list_db`.

## Run the backend

Development mode (nodemon restarts the server when files change):

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

The API uses port 5000 by default and listens on `0.0.0.0`. Check `http://localhost:5000/api/health`. The server starts listening only after MongoDB connects successfully.

## API endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Server and database status |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get one task |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

Task fields: `title` (required string, max 100 chars), `description` (optional string, max 300 chars), `completed` (boolean, defaults false), and automatic `createdAt` / `updatedAt` timestamps.

## Test with Postman or Thunder Client

Start the backend. For POST and PUT requests, select JSON as the body type.

### Health check
```http
GET http://localhost:5000/api/health
```

### Get all tasks
```http
GET http://localhost:5000/api/tasks
```

### Create a task
```http
POST http://localhost:5000/api/tasks
Content-Type: application/json
```
```json
{
  "title": "Study JavaScript",
  "description": "Learn Node.js API"
}
```

### Get one task
Replace `TASK_ID` with the `_id` returned from the create request:
```http
GET http://localhost:5000/api/tasks/TASK_ID
```

### Update a task
```http
PUT http://localhost:5000/api/tasks/TASK_ID
Content-Type: application/json
```
```json
{
  "title": "Study JavaScript and Express",
  "description": "Practice the Todo List API",
  "completed": true
}
```
You can also update one field only, such as `{ "completed": false }`.

### Delete a task
```http
DELETE http://localhost:5000/api/tasks/TASK_ID
```

A valid but missing ID returns 404. A malformed MongoDB ID returns 400. Successful responses contain `success`, `message`, and `data` when applicable. Errors contain `success: false` and `message`.

## Connect your frontend

Set the frontend API base URL to:

```javascript
const API_BASE_URL = "http://localhost:5000/api/tasks";
```

Example GET request:

```javascript
const response = await fetch(API_BASE_URL);
const result = await response.json();
if (!response.ok) throw new Error(result.message || "Request failed");
console.log(result.data);
```

Example POST request:

```javascript
const response = await fetch(API_BASE_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    title: "Finish homework",
    description: "Complete the Todo List project"
  })
});
```

CORS allows the exact origin in `FRONTEND_URL`. If Live Server uses `http://localhost:5500` rather than `http://127.0.0.1:5500`, update `.env` to match. The protocol, hostname and port must match the browser's frontend origin.

## AWS EC2 deployment overview

1. Create an Ubuntu EC2 instance. Allow SSH (port 22) from your own IP in its security group.
2. Connect using SSH and install Node.js LTS and Git.
3. Clone your GitHub repository and enter `todo-list-backend`.
4. Install production packages with `npm install --omit=dev`.
5. Configure environment variables on the server: `PORT`, `MONGODB_URI` (MongoDB Atlas), and `FRONTEND_URL` (your deployed frontend origin). Do not commit or expose `.env`.
6. In Atlas Network Access, allow the EC2 server's outbound IP address. Use a strong database user password.
7. Start with `npm start`. For a persistent production service, configure PM2 or systemd to restart the process after a crash or reboot.
8. Allow inbound traffic to the API port in the EC2 security group only as required. For production, put Nginx and HTTPS/TLS in front of the Node app and use a domain.
9. Test `https://your-domain/api/health`, then update the frontend API URL to your deployed API address.

Do not expose MongoDB port 27017 publicly. Prefer HTTPS, restricted network access, and securely managed production environment variables.

## Project structure

```text
todo-list-backend/
├── config/db.js
├── models/Task.js
├── controllers/taskController.js
├── routes/taskRoutes.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```
