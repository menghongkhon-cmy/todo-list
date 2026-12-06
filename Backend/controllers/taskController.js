const Task = require("../models/Task");

// GET /api/tasks
async function getTasks(req, res, next) {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      data: tasks
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/tasks/:id
async function getTaskById(req, res, next) {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    res.status(200).json({
      success: true,
      message: "Task retrieved successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/tasks
async function createTask(req, res, next) {
  try {
    const { title, description } = req.body;
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ success: false, message: "Task title is required" });
    }

    const task = await Task.create({
      title: title.trim(),
      description: typeof description === "string" ? description.trim() : ""
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/tasks/:id
async function updateTask(req, res, next) {
  try {
    const allowedFields = ["title", "description", "completed"];
    const updates = {};

    // Only allow the fields defined by the Task model to be changed.
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update"
      });
    }

    if ("title" in updates) {
      if (typeof updates.title !== "string" || !updates.title.trim()) {
        return res.status(400).json({ success: false, message: "Task title cannot be empty" });
      }
      updates.title = updates.title.trim();
    }
    if ("description" in updates) {
      if (typeof updates.description !== "string") {
        return res.status(400).json({ success: false, message: "Description must be a string" });
      }
      updates.description = updates.description.trim();
    }
    if ("completed" in updates && typeof updates.completed !== "boolean") {
      return res.status(400).json({ success: false, message: "Completed must be true or false" });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/tasks/:id
async function deleteTask(req, res, next) {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }
    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };
