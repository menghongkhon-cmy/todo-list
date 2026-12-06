require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// CORS allows the exact frontend origin configured in .env.
const frontendUrl = process.env.FRONTEND_URL;
app.use(cors(frontendUrl ? { origin: frontendUrl } : {}));
app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "..", "Frontend")));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Todo List API is running",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
});

app.use("/api/tasks", taskRoutes);

// Return JSON for unknown API paths.
app.use((req, res) => {
  res.status(404).json({ success: false, message: "API endpoint not found" });
});

// Central error handler.
app.use((error, req, res, next) => {
  console.error(error);

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ success: false, message: error.message });
  }
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ success: false, message: "Invalid JSON request body" });
  }
  res.status(500).json({ success: false, message: "Internal server error" });
});

async function startServer() {
  // Do not accept API requests until MongoDB is connected.
  await connectDB();
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Todo List API running on port ${PORT}`);
  });
}

startServer();
