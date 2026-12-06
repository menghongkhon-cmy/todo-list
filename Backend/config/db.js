const mongoose = require("mongoose");

// Connect to the database selected by MONGODB_URI.
async function connectDB() {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "todo_list_db"
    });
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}
module.exports = connectDB;
