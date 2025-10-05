const express = require("express");
const catchAsync = require("../utility/catchAsync");
const { profile } = require("../controllers/userController");
const auth  = require("../middelwares/auth");
const userRoutes = express.Router();


userRoutes.get("/profile",auth,catchAsync(profile))

module.exports = userRoutes;