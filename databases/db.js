const mongoose = require("mongoose");
module.exports.connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGODB_URI)
          console.log("Mongodb connection succeeded.");
    }catch(err){
        console.log(err)
        console.log("Mongodb connection failed.");
    }
}