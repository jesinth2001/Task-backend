module.exports = (err, req, res, next) => {
  console.error("====== ERROR LOG ======");
  console.error("Message:", err.message);
  console.error("Stack:", err.stack);
  console.error("Controller/Route:", req.originalUrl);
  console.error("Method:", req.method);
  console.error("Body:", req.body);
  console.error("Query:", req.query);
  console.error("=======================");

  if (err.isOperational) {
    return res.status(err.statusCode || 400).json({
      status: false,
      message: err.message,
    });
  }
  if (err.code === 11000) {
    return res.status(400).json({
      status: false,
      message: "Email already Exists",
    });
  }
  return res.status(500).json({
    status: false,
    message: "Internal Server Error",
  });
};
