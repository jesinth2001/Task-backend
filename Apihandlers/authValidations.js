const Joi = require("joi");

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.base": "Email must be a string",
    "string.email": "Email must be valid",
    "string.empty": "Email cannot be empty",
    "any.required": "Email field is missing",
  }),
  password: Joi.string().min(6).required().messages({
    "string.empty":"Password cannot be empty",
    "string.min":"Password must be at least 6 characters",
    "any.required":"Password field is missing",

  }),
});

const registerSchema = Joi.object({
  name: Joi.string().min(3).required().messages({
    "string.empty":"Name cannot be empty",
   "string.min":"Name must be at least 3 characters",
   "any.required":"Name field is missing",
  }),
  email: Joi.string().email().required().messages({
    "string.base": "Email must be a string",
    "string.email": "Email must be valid",
    "string.empty": "Email cannot be empty",
    "any.required": "Email field is missing",
  }),
  password: Joi.string().min(6).required().messages({
    "string.empty":"Password cannot be empty",
    "string.min":"Password must be at least 6 characters",
    "any.required":"Password field is missing",

  }),
});

const verifySchema =Joi.object({
    email: Joi.string().email().required().messages({
    "string.base": "Email must be a string",
    "string.email": "Email must be valid",
    "string.empty": "Email cannot be empty",
    "any.required": "Email field is missing",
  }),
  otp: Joi.string().min(4).required().messages({
    "string.base": "otp must be a string",
    "string.empty":"otp cannot be empty",
    "string.min":"otp must be at least 6 characters",
    "any.required":"otp field is missing",
  })
})

const requestOtpSchema =Joi.object({
    email: Joi.string().email().required().messages({
    "string.base": "Email must be a string",
    "string.email": "Email must be valid",
    "string.empty": "Email cannot be empty",
    "any.required": "Email field is missing",
  }),
})

const forgetPasswordSchema = Joi.object({
      email: Joi.string().email().required().messages({
    "string.base": "Email must be a string",
    "string.email": "Email must be valid",
    "string.empty": "Email cannot be empty",
    "any.required": "Email field is missing",
  }),
})

module.exports = { loginSchema, registerSchema, verifySchema,requestOtpSchema,forgetPasswordSchema};