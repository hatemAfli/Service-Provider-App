// controllers/serviceController.js
import ServiceType from "../models/ServiceType.js";
import Category from "../models/Category.js";
import Provider from "../models/Provider.js";

// Add a new service
export const addService = async (req, res) => {
  try {
    const { name, nameArabic, categoryId } = req.body;
    const providerId = req.user._id; // comes from authMiddleware

    if (!name || !categoryId) {
      return res
        .status(400)
        .json({ message: "Name and category are required" });
    }

    const slug = name.toLowerCase().replace(/\s+/g, "-");

    // Create the new service
    const service = new ServiceType({
      name,
      nameArabic,
      slug,
      category: categoryId,
    });

    await service.save();

    // Link service to category
    await Category.findByIdAndUpdate(categoryId, {
      $push: { services: service._id },
    });

    // Link service to provider
    await Provider.findOneAndUpdate(
      { user: providerId },
      { $push: { services: service._id } },
      { new: true }
    );

    res.status(201).json({
      message: "Service added and linked successfully",
      service,
    });
  } catch (err) {
    console.error("Error adding service:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get all categories with services (useful for provider form)
export const getCategoriesWithServices = async (req, res) => {
  try {
    const categories = await Category.find().populate("services");
    res.json(categories);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch categories", error: err.message });
  }
};
