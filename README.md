<div align="center">

<!-- Animated Waving Gradient Banner (GitHub-Native SVG Animation)
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:1e293b,100:38bdf8&height=230&section=header&text=Todo%20List%20Application&fontSize=46&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Full-Stack%20Task%20Management%20with%20REST%20API%20%26%20MongoDB%20Atlas&descAlignY=58&descSize=18" width="100%" alt="Todo List Application Animated Banner" />
 -->
<!-- Animated Multi-Line Typing SVG
<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=2800&pause=900&color=38BDF8&center=true&vCenter=true&multiline=true&repeat=true&width=780&height=75&lines=✨+Create%2C+Edit%2C+Complete+%26+Delete+Tasks+in+Real-Time;🚀+Powered+by+Node.js+%E2%80%A2+Express+%E2%80%A2+MongoDB+Atlas+%E2%80%A2+AWS+EC2" alt="Animated Typing Subtitle" />
</a>   -->

<br/>

<!-- Animated & Flat-Square Technology Badges -->
<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JavaScript" />
  <img src="https://img.shields.io/badge/Fetch_API-38BDF8?style=for-the-badge&logo=fastapi&logoColor=black" alt="Fetch API" />
</p>
<p>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
  <img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose" />
  <img src="https://img.shields.io/badge/AWS_EC2-FF9900?style=for-the-badge&logo=amazonec2&logoColor=black" alt="AWS EC2" />
</p>

<!-- Animated Glowing Divider Line -->
<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="Animated Rainbow Divider" />

<p>
  <a href="#-project-overview">Overview</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-local-installation-guide">Installation</a> •
  <a href="#-api-documentation">API Docs</a> •
  <a href="#-aws-ec2-deployment-guide">AWS Deployment</a>
</p>

</div>

---

## 📖 Project Overview

<img align="right" width="260" src="https://media.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif" alt="Coding Animation" />

The **Todo List Application** is a beginner-friendly, full-stack web application designed to help users organize their daily tasks efficiently. Built with a decoupled client-server architecture, the frontend provides a responsive and intuitive user interface written in **HTML5, CSS3, and Vanilla JavaScript**, communicating asynchronously via the **Fetch API** with a custom **Node.js and Express.js REST API**.

All task data is modeled using **Mongoose** and persisted in **MongoDB Atlas**, ensuring reliability and real-time state updates across sessions. The entire stack is production-ready and configured for cloud deployment on an **AWS EC2 Ubuntu Server**.

<br clear="right"/>

<div align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="Animated Divider" />
</div>

## ✨ Key Features

| Icon | Feature | Description |
| :---: | :--- | :--- |
| ➕ | **Create New Tasks** | Quickly add new daily tasks with instant UI feedback and database persistence. |
| 📋 | **Display All Tasks** | Automatically fetches and renders all stored tasks from MongoDB on page load. |
| ✏️ | **Edit Task Information** | Modify existing task titles or descriptions seamlessly through the UI. |
| ✅ | **Mark Tasks Completed** | Toggle task completion status between active and completed states. |
| 🗑️ | **Delete Tasks** | Permanently remove finished or unwanted tasks from both the UI and database. |
| ☁️ | **Cloud Persistence** | Stores all task records reliably in **MongoDB Atlas** using Mongoose schemas. |
| 🔄 | **Fetch API Integration** | Connects frontend and backend cleanly using native asynchronous JavaScript `fetch()`. |
| 📱 | **Responsive UI** | Adapts smoothly across desktop, tablet, and mobile screen sizes. |
| 🏗️ | **RESTful Architecture** | Follows clean HTTP verb conventions (`GET`, `POST`, `PUT`, `DELETE`) and status codes. |

<div align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="Animated Divider" />
</div>

## 📸 Screenshots & Live Demo Preview

> *Replace the placeholder image paths below with your actual screenshots or screen-recorded `.gif` demos inside `screenshots/`.*

<div align="center">

### 🎬 Interactive UI Demo (GIF Placeholder)
![Todo App Animated Demo](screenshots/demo.gif)

| Todo List Homepage | Add & Edit Tasks |
| :---: | :---: |
| ![Todo List Homepage](screenshots/homepage.png) | ![Add Task](screenshots/add-task.png) |

| Completed Tasks View | MongoDB Atlas Database |
| :---: | :---: |
| ![Completed Tasks](screenshots/completed-task.png) | ![MongoDB Atlas](screenshots/mongodb-database.png) |

</div>

<div align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="Animated Divider" />
</div>

## 🏗️ System Architecture

The application follows a clean three-tier architecture where the browser frontend communicates over HTTP/JSON with the Express REST API, which interacts with MongoDB Atlas via Mongoose ODM:

```mermaid
flowchart LR
    A["🌐 Browser Frontend<br/>(HTML5 / CSS3 / Vanilla JS)"]
    B["⚙️ Node.js + Express REST API<br/>(Controllers & Routes)"]
    C[("🍃 MongoDB Atlas<br/>(Cloud NoSQL Database)")]

    A -- "1. HTTP Request (JSON)<br/>via Fetch API" --> B
    B -- "2. Mongoose Query<br/>(Create/Read/Update/Delete)" --> C
    C -- "3. Document Result" --> B
    B -- "4. HTTP Response<br/>(Status Code & JSON)" --> A

    style A fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    style B fill:#0f172a,stroke:#22c55e,stroke-width:2px,color:#f8fafc
    style C fill:#0f172a,stroke:#eab308,stroke-width:2px,color:#f8fafc
```

<div align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="Animated Divider" />
</div>

## 📁 Project Folder Structure

```text
todo-list/
├── Backend/
│   ├── config/
│   │   └── db.js               # MongoDB Atlas connection logic
│   ├── controllers/
│   │   └── taskController.js   # Request handlers for Task CRUD operations
│   ├── models/
│   │   └── Task.js             # Mongoose schema and model definition
│   ├── routes/
│   │   └── taskRoutes.js       # Express API route endpoints (/api/tasks)
│   ├── .env.example            # Template for environment variables
│   ├── package.json            # Backend dependencies and npm scripts
│   └── server.js               # Express app initialization and server entry point
│
├── Frontend/
│   ├── index.html              # Semantic HTML5 structure of the Todo UI
│   ├── style.css               # Custom CSS3 styling and responsive layout
│   └── script.js               # Vanilla JS DOM manipulation & Fetch API calls
│
├── screenshots/                # Application UI screenshots & GIFs for documentation
└── README.md                   # Project documentation
```

## 📋 Installation Requirements

Before running this project locally, ensure you have the following installed on your machine:

* [**Node.js**](https://nodejs.org/) (v18.x or higher recommended) & **npm**
* [**Git**](https://git-scm.com/) for cloning the repository
* A free [**MongoDB Atlas**](https://www.mongodb.com/cloud/atlas) account
* A code editor such as [**VS Code**](https://code.visualstudio.com/) (with the **Live Server** extension recommended for the frontend)

## 🚀 Local Installation Guide

Follow these step-by-step instructions to set up and run the project on your local machine.

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install Backend Dependencies

Navigate into the `Backend` directory and install all required packages:

```bash
cd Backend
npm install
```

### 3. Configure Environment Variables

Create your local `.env` file by copying the provided `.env.example` template:

```bash
cp .env.example .env
```

Open `.env` and fill in your actual values (see the [Environment Variables](#-environment-variables) section below).

### 4. Start the Backend Server

Run the Express server from inside the `Backend` directory:

```bash
node server.js
```

*(Alternatively, run `npm start` or `npm run dev` depending on the scripts defined in your `package.json`.)*

### 5. Launch the Frontend

1. Open the `Frontend/` folder in VS Code.
2. Verify that the API endpoint URL in `Frontend/script.js` is set to `http://localhost:5000/api/tasks`.
3. Right-click `Frontend/index.html` and select **Open with Live Server** (default: `http://127.0.0.1:5500`), or open `index.html` directly in your browser.

<div align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="Animated Divider" />
</div>

## 🍃 MongoDB Atlas Configuration

1. **Create a Cluster:** Sign in to [MongoDB Atlas](https://cloud.mongodb.com/) and create a free **M0 Shared Cluster**.
2. **Create a Database User:**
   * Go to **Security > Database Access** and click **Add New Database User**.
   * Choose **Password** authentication, enter a username and strong password, and grant **Read and write to any database** privileges.
3. **Configure Network Access:**
   * Go to **Security > Network Access** and click **Add IP Address**.
   * Select **Add Current IP Address** (or **Allow Access from Anywhere** `0.0.0.0/0` for development/testing).
4. **Get Your Connection String:**
   * Navigate to **Deployment > Database**, click **Connect** on your cluster, and select **Drivers**.
   * Copy the connection string and paste it into your `.env` file as `MONGODB_URI`, replacing `<username>` and `<password>` with your database user credentials.

## 🔐 Environment Variables

The `Backend/.env.example` file defines the required environment variables without exposing sensitive credentials:

```env
# Server Port
PORT=5000

# MongoDB Atlas Connection URI
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/todolist?retryWrites=true&w=majority

# Allowed Frontend Origin for CORS
FRONTEND_URL=http://127.0.0.1:5500
```

> **Note:** Always copy `.env.example` to `.env` locally. Never commit your `.env` file to version control.

<div align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="Animated Divider" />
</div>

## 📡 API Documentation

**Base URL (Local):** `http://localhost:5000`

### Endpoints Summary

| HTTP Method | Endpoint | Description | Request Body | Success Status |
| :---: | :--- | :--- | :--- | :---: |
| `GET` | `/api/tasks` | Retrieve all tasks | None | `200 OK` |
| `POST` | `/api/tasks` | Create a new task | JSON (`title`) | `201 Created` |
| `PUT` | `/api/tasks/:id` | Update task title or completion status | JSON (`title`, `completed`) | `200 OK` |
| `DELETE` | `/api/tasks/:id` | Delete a specific task by ID | None | `200 OK` |

<details>
<summary><b>🔍 Click to Expand Detailed JSON Request & Response Examples</b></summary>
<br/>

#### 1. Get All Tasks (`GET /api/tasks`)
**Sample Response (`200 OK`):**
```json
[
  {
    "_id": "664b1f2c8e4a2b0012a34567",
    "title": "Build RESTful API with Express",
    "completed": true,
    "createdAt": "2026-05-20T09:15:00.000Z"
  },
  {
    "_id": "664b1f5a8e4a2b0012a34568",
    "title": "Deploy application to AWS EC2",
    "completed": false,
    "createdAt": "2026-05-20T09:20:00.000Z"
  }
]
```

#### 2. Create a New Task (`POST /api/tasks`)
**Sample Request Body:**
```json
{
  "title": "Review Fetch API error handling"
}
```
**Sample Response (`201 Created`):**
```json
{
  "_id": "664b20108e4a2b0012a34569",
  "title": "Review Fetch API error handling",
  "completed": false,
  "createdAt": "2026-05-20T09:30:00.000Z"
}
```

#### 3. Update an Existing Task (`PUT /api/tasks/:id`)
**Sample Request Body:**
```json
{
  "title": "Review Fetch API error handling",
  "completed": true
}
```
**Sample Response (`200 OK`):**
```json
{
  "_id": "664b20108e4a2b0012a34569",
  "title": "Review Fetch API error handling",
  "completed": true,
  "createdAt": "2026-05-20T09:30:00.000Z"
}
```

#### 4. Delete a Task (`DELETE /api/tasks/:id`)
**Sample Response (`200 OK`):**
```json
{
  "message": "Task deleted successfully"
}
```

</details>

## 🔗 Frontend & Backend Integration

The frontend (`Frontend/script.js`) communicates with the backend (`Backend/`) using the browser's native **Fetch API**:

1. **Initial Load (`DOMContentLoaded`):** Sends a `GET` request to `/api/tasks`, parses the JSON response, and dynamically builds HTML task elements in the DOM.
2. **Form Submission:** Captures user input, prevents default page reload (`e.preventDefault()`), and sends a `POST` request with `Content-Type: application/json` headers and a JSON-stringified body.
3. **Editing & Toggling Completion:** Sends a `PUT` request to `/api/tasks/${id}` containing the updated `title` or toggled `completed` boolean, then re-renders the updated UI state.
4. **Task Deletion:** Sends a `DELETE` request to `/api/tasks/${id}` and removes the corresponding element from the DOM upon receiving a `200 OK` response.
5. **CORS Handling:** The Express backend uses the `cors` middleware to permit requests originating from the frontend host.

<div align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="Animated Divider" />
</div>

## ☁️ AWS EC2 Deployment Guide

Follow these steps to deploy the application to an **AWS EC2 Ubuntu Server**.

### Step 1: Launch an EC2 Ubuntu Instance
1. Log in to the **AWS Management Console** and open **EC2**.
2. Click **Launch Instance**, choose **Ubuntu Server 22.04 LTS** (or **24.04 LTS**), and select `t2.micro` (Free Tier eligible).
3. Create and download a `.pem` SSH key pair.
4. Under **Network Settings (Security Group)**, allow inbound traffic on:
   * **Port 22 (SSH)** — Your IP
   * **Port 80 (HTTP)** — `0.0.0.0/0`
   * **Port 5000 (Custom TCP)** — `0.0.0.0/0`

### Step 2: Connect via SSH & Install Dependencies
```bash
chmod 400 <your-key>.pem
ssh -i "<your-key>.pem" ubuntu@<YOUR_EC2_PUBLIC_IP>

# Update packages and install Node.js 20.x, Git & Nginx
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git nginx
```

### Step 3: Clone Project & Configure Backend
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>/Backend
npm install

# Create production .env file
cp .env.example .env
nano .env
```
Update `MONGODB_URI` and set `FRONTEND_URL=http://<YOUR_EC2_PUBLIC_IP>`. Save and exit (`Ctrl + O`, `Enter`, `Ctrl + X`).

*(Remember to whitelist `<YOUR_EC2_PUBLIC_IP>` in **MongoDB Atlas > Network Access**.)*

### Step 4: Run the API Server with PM2
```bash
sudo npm install -g pm2
pm2 start server.js --name "todo-backend"
pm2 startup
pm2 save
```

### Step 5: Serve the Frontend with Nginx
1. Update the API URL in `Frontend/script.js` to `http://<YOUR_EC2_PUBLIC_IP>:5000/api/tasks`.
2. Copy the frontend files to Nginx's web root:
```bash
sudo rm -rf /var/www/html/*
sudo cp -r ~/todo-list/Frontend/* /var/www/html/
sudo systemctl restart nginx
```
3. Visit `http://<YOUR_EC2_PUBLIC_IP>` in your browser to verify the live application!

## 🛡️ Security Notes

* **Protect `.env` Files:** Ensure `.env` is listed in your `.gitignore` file so database URIs and API secrets are never pushed to GitHub.
* **Least Privilege Database Access:** Use dedicated MongoDB Atlas database credentials rather than your primary Atlas admin account.
* **Restrict SSH & Ports:** In production, limit SSH (Port 22) access strictly to your own IP address in AWS Security Groups.
* **Configure CORS Properly:** Set `FRONTEND_URL` in production to your exact domain or EC2 public IP instead of leaving wildcard origins open.

## 🛠️ Common Errors & Troubleshooting

| Error / Issue | Possible Cause | Solution |
| :--- | :--- | :--- |
| **`CORS policy: No 'Access-Control-Allow-Origin'`** | Backend CORS config does not match frontend URL/port. | Ensure `app.use(cors())` is enabled in `server.js` and `FRONTEND_URL` matches your browser URL (e.g., `http://127.0.0.1:5500`). |
| **`MongooseServerSelectionError` / IP Whitelist** | Current IP address is blocked by MongoDB Atlas. | Go to **MongoDB Atlas > Network Access** and add your current local or EC2 public IP address. |
| **`ERR_CONNECTION_REFUSED` in Browser Console** | Backend Express server is not running or wrong port is used. | Verify `node server.js` or `pm2 status` is active and check the port number in `Frontend/script.js`. |
| **`CastError: Cast to ObjectId failed`** | Invalid task ID format sent in `PUT` or `DELETE` URL. | Ensure the `:id` parameter passed in `/api/tasks/:id` is a valid 24-character MongoDB `_id`. |
| **`.env` Variables Return `undefined`** | `dotenv.config()` is missing or `.env` is in the wrong folder. | Place `.env` inside `Backend/` and call `require('dotenv').config()` at the very top of `server.js`. |

## 🔮 Future Improvements

* [ ] **User Authentication:** Implement JWT-based signup/login so users have private, personalized task lists.
* [ ] **Task Filtering & Search:** Filter tasks by *All*, *Active*, and *Completed*, plus real-time keyword search.
* [ ] **Due Dates & Priority Levels:** Add deadlines, priority badges (Low, Medium, High), and sorting options.
* [ ] **HTTPS & Reverse Proxy:** Configure Nginx as a reverse proxy for `/api` and secure the domain with Let's Encrypt SSL.
* [ ] **Automated Testing:** Add unit and integration tests using Jest and Supertest.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/<your-username>/<your-repo-name>/issues) if you want to contribute.

1. **Fork** the project repository.
2. **Create** your feature branch (`git checkout -b feature/AmazingFeature`).
3. **Commit** your changes (`git commit -m "Add some AmazingFeature"`).
4. **Push** to the branch (`git push origin feature/AmazingFeature`).
5. **Open** a Pull Request.

## 👨‍💻 Developer Credits & Contact

<div align="center">

Created with 💻 and ☕ by **[Your Name]**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/your-username)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/your-profile)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:your.email@example.com)

<br/>

<!-- Animated Footer Wave -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:38bdf8,50:1e293b,100:0f172a&height=120&section=footer" width="100%" alt="Animated Footer Wave" />

</div>
