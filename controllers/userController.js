const User = require("../models/userModel");
const AppError = require("../utility/AppError");

const profile = async (req,res,next) =>{
    
 const user = await User.findById(req.auth.id);
 if(!user){
    next(new AppError('User not found',404))
 }


 const formattedUser = {
  id: user._id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
};

 return res.status(200).json({
   status:true,
   data:formattedUser
 })

}

module.exports = { profile }