const express = require("express");
const router = express.Router();

const {
  createTask,
  updateTaskStatus,
  getCompletedTasks,
  getPendingTasks,
  getAllTasks,
} = require("../controllers/taskAssign");

// ✅ Create Task
router.post("/assign-task", createTask);

// ✅ Update Task Status (tick mark)
router.put("/update-status/:taskId", updateTaskStatus);

// ✅ Get All Tasks
router.get("/get-all-assign-task", getAllTasks);

// ✅ Get Completed Tasks
router.get("/completed-assigned-task", getCompletedTasks);

// ✅ Get Pending Tasks
router.get("/pending-assigned-task", getPendingTasks);

module.exports = router;