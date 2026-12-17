import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minLength: 3,
    maxLength: 50,
  },

  email: {
    type: String,
    required: true,
    trim: true,
    unique: true,
  },

  userName: {
    type: String,
    trim: true,
    maxLength: 10,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ["admin", "customer", "staff"],
    required: true,
    trim: true
  },
});

const User = mongoose.model("User", userSchema);

export default User;


// mode 
