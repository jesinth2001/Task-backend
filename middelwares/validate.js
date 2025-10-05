const AppError = require("../utility/AppError");
module.exports = (schema) => {
  return (req, res, next) => {
    const options = {
      abortEarly: true,  
      allowUnknown: false, 
      stripUnknown: true, 
    };

    if (!req.body || Object.keys(req.body).length === 0) {
  return next(new AppError("Request body cannot be empty", 400));
}


    const { error, value } = schema.validate(req.body, options);

    if (error) {

      const messages = error.details.map((err) => err.message);
      return next(new AppError(messages.join(", "), 400));
    }

    req.body = value;
    next();
  };
};
