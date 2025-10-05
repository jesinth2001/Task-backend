const nodemailer = require("nodemailer");
const hbs = require("nodemailer-handlebars");
const path = require("path");
const dotenv = require('dotenv').config()

console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS exists:",process.env.EMAIL_PASS);

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.use(
  "compile",
  hbs({
    viewEngine: {
      extname: ".hbs",
      partialsDir: path.resolve("./views/email"),
      layoutsDir: path.resolve("./views/email"),
      defaultLayout: false,
    },
    viewPath: path.resolve("./views/email"),
    extName: ".hbs",
  })
);

async function sendEmail(to, subject, template, context) {
  try {
    await transporter.sendMail({
      from: `"My App" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      template,
      context, 
    });
    console.log("Email sent successfully");
  } catch (err) {
    console.error("Email sending failed:", err);
  }
}

module.exports = sendEmail;
