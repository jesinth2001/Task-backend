const express = require('express')
const authRoutes = express.Router();
const catchAsync =require("../utility/catchAsync");
const { login, signup, verifyEmail, requestOtp, forgotPassword, resetPassword, updatePassword } = require('../controllers/authController');
const validate = require('../middelwares/validate');
const { loginSchema, registerSchema, verifySchema, requestOtpSchema, forgetPasswordSchema } = require('../Apihandlers/authValidations');

authRoutes.post("/login",validate(loginSchema),catchAsync(login));
authRoutes.post("/signup",validate(registerSchema),catchAsync(signup))
authRoutes.post("/verify-email",validate(verifySchema),catchAsync(verifyEmail))
authRoutes.post("/request-otp",validate(requestOtpSchema),catchAsync(requestOtp))
authRoutes.post("/forgot-password",validate(forgetPasswordSchema),catchAsync(forgotPassword))
authRoutes.get("/reset-password",catchAsync(resetPassword))
authRoutes.post("/reset-password",catchAsync(updatePassword))

module.exports = authRoutes;