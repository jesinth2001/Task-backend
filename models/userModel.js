const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      // select:false,
    },
    passwordResetToken:{
      type:String,
    },
    passwordResetExpires:{
      type:Date,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    status:{
      type:Number,
      default:1
    },
    emailToken: {
      type: String,
      // select:false,
    },
    emailTokenExpires: {  
      type: Date,
      // select: false,
    },
  },
  {
    timestamps: true,
  }
);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

UserSchema.pre("save", function (next) {
  if (this.isNew && !this.isVerified) {
    this.emailToken = Math.floor(1000 + Math.random() * 9000).toString();
    this.emailTokenExpires = Date.now() + 15 * 60 * 1000;
  }
  next();
});

UserSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

UserSchema.methods.createPasswordResetToken  = async function (){
  const resetToken = crypto.randomBytes(32).toString("hex");
  this.passwordResetToken = crypto.createHash("sha256").update(resetToken).digest("hex");
  this.passwordResetExpires = Date.now() + 15 * 60 * 1000;
  return resetToken;
}


const User = mongoose.model("User", UserSchema);
module.exports = User;
