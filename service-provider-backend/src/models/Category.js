import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String },
  services: [{ type: mongoose.Schema.Types.ObjectId, ref: "ServiceType" }],
});

export default mongoose.model("Category", CategorySchema);
