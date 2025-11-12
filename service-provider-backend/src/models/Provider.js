import mongoose from "mongoose";

const ProviderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  imageProfile: { type: String },
  city: String,
  services: [{ type: mongoose.Schema.Types.ObjectId, ref: "ServiceType" }],
  ratingAvg: { type: Number, default: 0 },
  photos: [String],
  bio: String,
  website: String,
  facebook: String,
  instagram: String,
});

export default mongoose.model("Provider", ProviderSchema);
