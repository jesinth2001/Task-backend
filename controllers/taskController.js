const Task = require("../models/taskModel");
const AppError = require("../utility/AppError");


exports.getTasks = async (req, res, next) => {
  const userId = req.auth.id;

  const tasks = await Task.find({ userId });
  return res.status(200).json({
    status: true,
    data: tasks,
  });
};


exports.createTask = async (req, res, next) => {
  const userId = req.auth.id;
  const { title } = req.body;

  if (!title) {
    return next(new AppError("Title is required", 400));
  }

  const newTask = await Task.create({
    title,
    userId,
  });

  return res.status(201).json({
    status: true,
    message: "Task created successfully",
    data: newTask,
  });
};


exports.updateTask = async (req, res, next) => {
  const userId = req.auth.id;
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return next(new AppError("Status is required", 400));
  }

  const updatedTask = await Task.findOneAndUpdate(
    { _id: id, userId },
    { status },
    { new: true, runValidators: true }
  );

  if (!updatedTask) {
    return next(new AppError("Task not found or unauthorized", 404));
  }

  return res.status(200).json({
    status: true,
    message: "Task status updated successfully",
    data: updatedTask,
  });
};


exports.deleteTask = async (req, res, next) => {
  const userId = req.auth.id;
  const { id } = req.params;

  const deletedTask = await Task.findOneAndDelete({ _id: id, userId });

  if (!deletedTask) {
    return next(new AppError("Task not found or unauthorized", 404));
  }

  return res.status(200).json({
    status: true,
    message: "Task deleted successfully",
  });
};
