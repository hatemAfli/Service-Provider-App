//const mongoose = require("mongoose");
import mongoose from "mongoose";
const ServiceTypeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameArabic: { type: String },
  slug: { type: String },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
});

//module.exports = mongoose.model("ServiceType", ServiceTypeSchema);
export default mongoose.model("ServiceType", ServiceTypeSchema);
