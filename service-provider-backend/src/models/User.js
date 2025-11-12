import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  phone: { type: String },
  passwordHash: { type: String, required: true },
  role: {
    type: String,
    enum: ["customer", "provider", "admin"],
    default: "customer",
  },
});

export default mongoose.model("User", UserSchema);
