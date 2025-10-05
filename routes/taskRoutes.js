const express = require("express");
const catchAsync = require("../utility/catchAsync");
const auth  = require("../middelwares/auth");
const { getTasks, createTask, updateTask, deleteTask } = require("../controllers/taskController");
const taskRoutes = express.Router();


taskRoutes.get("/tasks",auth,catchAsync(getTasks))
taskRoutes.post("/tasks",auth,catchAsync(createTask))
taskRoutes.put("/tasks/:id",auth,catchAsync(updateTask))
taskRoutes.delete("/tasks/:id",auth,catchAsync(deleteTask))


module.exports = taskRoutes;