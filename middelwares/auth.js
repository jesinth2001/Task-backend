const jwt = require("jsonwebtoken");
const AppError = require("../utility/AppError");
const User = require("../models/userModel");

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Unauthorized Access", 401));
  }

  const token = authHeader.split(" ")[1];

  try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log(decoded);
    const user = await User.findById(decoded.id).select("_id email status role");
    console.log(user)
    if (!user) {
      return next(new AppError("User not found", 404));
    }

    if (user.status === 2) {
      return next(new AppError("Your account has been blocked. Please contact support.", 403));
    }
    if (user.status === 0) {
      return next(new AppError("Your account has been deleted. Please contact support.", 403));
    }

    req.auth = {
      id: user._id,
      email: user.email,
      // role: user.role
    };

    next();
  } catch (err) {
    return next(new AppError("Invalid or expired token", 401));
  }
};
