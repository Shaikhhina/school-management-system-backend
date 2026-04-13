const Task = require("../models/taskAssignSchema");

const createTask = async (req, res) => {
  try {
    const { classGrade, studentId, title, description, dueDate } = req.body;

  
    if (!classGrade || !studentId || !title || !description) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be filled",
      });
    }

    const newTask = new Task({
      classGrade,
      studentId,
      title,
      description,
      dueDate,
    });

    await newTask.save();

    res.status(201).json({
      success: true,
      message: "Task assigned successfully",
      data: newTask,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


const updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body; 

    const task = await Task.findByIdAndUpdate(
      taskId,
      { status }, 
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Status updated",
      data: task,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = { updateTaskStatus };

const getCompletedTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ status: "completed" })
      .populate("studentId", "fullName studentId grade");

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getPendingTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ status: "pending" })
      .populate("studentId", "fullName studentId grade");

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("studentId", "fullName studentId grade")
      .sort({ createdAt: -1 }); 

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = { createTask, updateTaskStatus, getCompletedTasks, getPendingTasks, getAllTasks };