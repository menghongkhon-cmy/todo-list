const express = require("express");
const {
  getTasks, getTaskById, createTask, updateTask, deleteTask
} = require("../controllers/taskController");

const router = express.Router();

// Reject malformed MongoDB ObjectIds before querying the database.
function validateTaskId(req, res, next) {
  if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID" });
  }
  next();
}

router.get("/", getTasks);
router.post("/", createTask);
router.get("/:id", validateTaskId, getTaskById);
router.put("/:id", validateTaskId, updateTask);
router.delete("/:id", validateTaskId, deleteTask);

module.exports = router;
