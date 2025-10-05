const express = require("express");
const dotenv = require("dotenv");
const errorHandler = require("./middelwares/errorHandler");
const exphbs = require("express-handlebars");
const { connectDB } = require("./databases/db");
const path =require("path");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
const cors =require('cors')
const app = express();
dotenv.config();

app.use(cors({
  origin:'http://localhost:3000'
}))
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.engine("hbs", exphbs.engine({ 
  extname: ".hbs",
  defaultLayout: "main",
  layoutsDir: path.join(__dirname, "views/layouts")
}));
app.set("view engine", "hbs");
app.set("views", "./views/pages");

connectDB()

app.use("/auth",authRoutes)
app.use("/user",userRoutes)
app.use("/",taskRoutes)
app.use(errorHandler);
app.listen(process.env.PORT,()=>{
    console.log(`server is running on port ${process.env.PORT}`);
})