const AppError = require("../utility/AppError");
const User = require("../models/userModel");
const sendEmail = require("../utility/sendEmail");
const crypto = require("crypto");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utility/jwt");

const login = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError("Cannot find the user with this mail", 404));
  }
  // if(!user.isVerified){
  //   return next(new  AppError("User Email is not verified", 401))
  // }
  const credentials = await user.comparePassword(password);
  if (!credentials) {
    return next(new AppError("Invalid credentials ", 401));
  }

  const accessToken = generateToken({ id: user._id }, "2h");
  const refreshToken = generateToken({ id: user._id }, "7d");
  (user.refreshToken = refreshToken), await user.save();


  return res.status(200).json({
    status: true,
    message: "Logged In Successful",
    accessToken: accessToken,
  });
};

const signup = async (req, res) => {
  let { name, email, password } = req.body;
  const user = new User({
    name: name,
    email: email,
    password: password,
  });

  await user.save();
  // const otp = user.emailToken;
  // await sendEmail(user.email, "Verify your account - My App", "otpTemplate", {
  //   name: user.name,
  //   otp,
  //   isNewUser: true,
  // });
  return res.status(200).json({
    status: true,
    message: "User account created successfully.",
  });
};

const verifyEmail = async (req, res, next) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });
  console.log(user);
  if (!user) {
    return next(new AppError("User not found with this mail id", 400));
  }

  if (user.emailToken !== otp) {
    return next(new AppError("Invalid Otp", 400));
  }

  if (user.emailTokenExpires < Date.now()) {
    return next(new AppError("OTP expired. Please request a new one.", 400));
  }

  user.isVerified = true;
  user.emailToken = undefined;
  user.emailTokenExpires = undefined;
  await user.save();

  return res.status(200).json({
    status: true,
    message: "Email verified successfully",
  });
};

const requestOtp = async (req, res, next) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError("User not found with this email", 404));
  }

  if (user.isVerified) {
    return next(new AppError("User is already verified", 400));
  }

  const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
  user.emailToken = newOtp;
  user.emailTokenExpires = Date.now() + 15 * 60 * 1000;
  await user.save();

  await sendEmail(user.email, "Resend OTP - My App", "otpTemplate", {
    name: user.name,
    otp: newOtp,
    isNewUser: false,
  });

  return res.status(200).json({
    status: true,
    message: "New OTP sent to your email",
  });
};

const forgotPassword = async (req, res, next) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError("User not found with this email", 404));
  }
  const resetToken = await user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });
  console.log(resetToken);
  const resetUrl = `http://localhost:${process.env.PORT}/api/auth/reset-password?token=${resetToken}&email=${email}`;
  try {
    await sendEmail(
      user.email,
      "Reset Password Link - My App",
      "forgotPasswordTemplate",
      {
        name: user.name,
        resetUrl,
        expiresIn: 15,
        supportEmail: "support@yourapp.com",
        appName: "My App",
        year: new Date().getFullYear(),
        isResend: false,
      }
    );
    return res.status(200).json({
      status: true,
      message:
        "Reset password link has been sent to your email.Kindly check your inbox",
      link: resetUrl,
    });
  } catch (error) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });

    return next(
      new AppError("There was an error sending email. Try again later.", 500)
    );
  }
};

const resetPassword = async (req, res, next) => {
  const { token, email } = req.query;
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({ email, passwordResetToken: hashedToken });

  if (!user || user.passwordResetExpires < Date.now()) {
    return res.render("reset-failure", {
      title: "Reset Failed",
      message: "Your session expired. Please request a new reset link.",
    });
  }

  res.render("reset-password", {
    title: "Reset Password",
    email,
    token,
  });
};

const updatePassword = async (req, res) => {
  const { email, password, token } = req.body;
  if (!email || !token) {
    return res.render("reset-password", {
      email: req.body.email,
      token: req.body.token,
      error: "Your session is closed.Try new session",
    });
  }

  if (!password) {
    return res.render("reset-password", {
      email: req.body.email,
      token: req.body.token,
      error: "Password cannot be empty.",
    });
  }

  if (password.length < 6) {
    return res.render("reset-password", {
      email: req.body.email,
      token: req.body.token,
      error: "Password must be atleast 6 characters long.",
    });
  }
  console.log("token", token);
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  console.log("hashed", hashedToken);
  const user = await User.findOne({ email, passwordResetToken: hashedToken });
  if (!user || user.passwordResetExpires < Date.now()) {
    return res.render("reset-failure", {
      title: "Reset Failed",
      message: "Your session expired. Please request a new reset link.",
    });
  }
  user.password =password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();
  return res.render("reset-success", {
    title: "Password Reset Successful",
    message: "Your password was updated successfully. You can now log in.",
  });
};

module.exports = {
  login,
  signup,
  verifyEmail,
  requestOtp,
  forgotPassword,
  resetPassword,
  updatePassword,
};
