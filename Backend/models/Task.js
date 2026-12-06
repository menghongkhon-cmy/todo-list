const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Task title is required"],
    trim: true,
    maxlength: [100, "Title cannot exceed 100 characters"]
  },
  description: {
    type: String,
    trim: true,
    maxlength: [300, "Description cannot exceed 300 characters"],
    default: ""
  },
  completed: {
    type: Boolean,
    default: false
  }
}, {
  // Adds createdAt and updatedAt automatically.
  timestamps: true
});

module.exports = mongoose.model("Task", taskSchema);
