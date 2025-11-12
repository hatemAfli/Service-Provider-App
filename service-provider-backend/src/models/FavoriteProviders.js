// backend/models/FavoriteProvider.js
import mongoose from "mongoose";

const FavoriteProviderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Provider",
      required: true,
    },
  },
  { timestamps: true }
);

// Ensure a user cannot favorite the same provider twice
FavoriteProviderSchema.index({ user: 1, provider: 1 }, { unique: true });

export default mongoose.model("FavoriteProvider", FavoriteProviderSchema);
