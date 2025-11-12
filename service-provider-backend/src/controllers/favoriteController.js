// backend/controllers/favoriteController.js
import FavoriteProvider from "../models/FavoriteProviders.js";

export const addFavoriteProvider = async (req, res) => {
  try {
    const userId = req.user._id; // from auth middleware
    const { providerId } = req.body;

    const favorite = await FavoriteProvider.findOneAndUpdate(
      { user: userId, provider: providerId },
      { user: userId, provider: providerId },
      { upsert: true, new: true }
    );

    res.status(200).json({ message: "Provider added to favorites", favorite });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error adding favorite", error: err.message });
  }
};

export const getFavorites = async (req, res) => {
  try {
    const favorites = await FavoriteProvider.find({
      user: req.user._id,
    }).populate({
      path: "provider",
      populate: { path: "user", select: "name email phone" },
    });

    res.json(favorites.map((fav) => fav.provider));
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch favorites", error: err });
  }
};

export const removeFavoriteProvider = async (req, res) => {
  try {
    const userId = req.user._id;
    const { providerId } = req.params;

    await FavoriteProvider.findOneAndDelete({
      user: userId,
      provider: providerId,
    });

    res.status(200).json({ message: "Provider removed from favorites" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error removing favorite", error: err.message });
  }
};
