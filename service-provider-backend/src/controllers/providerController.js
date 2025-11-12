import Provider from "../models/Provider.js";
import User from "../models/User.js";

// Create provider profile
export const createProvider = async (req, res) => {
  try {
    const { name, phone, city, region, services } = req.body;

    if (!name || !phone || !city || !region || !services) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const providerData = {
      name,
      phone,
      city,
      region,
      services,
    };

    if (req.file) {
      providerData.image = `/uploads/providers/${req.file.filename}`;
    }

    const provider = new Provider(providerData);
    await provider.save();
    res.status(201).json(provider);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get providers near location (geo search)
export const getNearbyProviders = async (req, res) => {
  try {
    const { serviceId } = req.query;
    const query = {};
    if (serviceId) query.services = serviceId;
    const providers = await Provider.find(query).populate("services");
    res.json(providers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all providers
export const getAllProviders = async (req, res) => {
  try {
    const providers = await Provider.find().populate("services");
    res.json(providers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get provider details by ID
export const getProviderById = async (req, res) => {
  try {
    const { providerId } = req.params;

    const provider = await Provider.findById(providerId)
      .populate("user", "name email phone") // populate user basic info
      .populate("services", "name"); // populate services they provide

    if (!provider) {
      return res.status(404).json({ message: "Provider not found" });
    }

    res.json(provider);
  } catch (error) {
    console.error("Error fetching provider:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get providers by service
export const getProvidersByService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const providers = await Provider.find({ services: serviceId })
      .populate("user", "name email")
      .populate("services", "name");

    res.json(providers);
  } catch (error) {
    console.error("Error fetching providers by service:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get the logged in provider's services
export const getServicesOFLoggedProvider = async (req, res) => {
  try {
    // Find the provider that belongs to the logged-in user
    const provider = await Provider.findOne({ user: req.user._id }).populate(
      "services"
    );

    if (!provider) {
      return res.status(404).json({ message: "Provider not found" });
    }

    res.json(provider.services || []);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching services", error: err.message });
  }
};

// Get logged-in provider profile
export const getLoggedInProviderProfile = async (req, res) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id }).populate(
      "user",
      "name email phone"
    );
    if (!provider)
      return res.status(404).json({ message: "Provider not found" });

    res.json(provider);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching profile", error: err.message });
  }
};

// Update logged-in provider profile
export const updateLoggedInProviderProfile = async (req, res) => {
  try {
    const {
      city,
      services,
      photos,
      imageProfile,
      website,
      facebook,
      instagram,
      bio,
    } = req.body;

    const provider = await Provider.findOne({ user: req.user._id });
    if (!provider)
      return res.status(404).json({ message: "Provider not found" });

    if (city) provider.city = city;
    if (services) provider.services = services; // array of service IDs
    if (photos) provider.photos = photos;
    if (imageProfile) provider.imageProfile = imageProfile;
    if (website) provider.website = website;
    if (facebook) provider.facebook = facebook;
    if (instagram) provider.instagram = instagram;
    if (bio) provider.bio = bio;

    await provider.save();
    // Re-fetch with populated user/services to return a stable shape
    const updated = await Provider.findById(provider._id)
      .populate("user", "name email phone")
      .populate("services", "name");
    res.json({ message: "Provider profile updated", provider: updated });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating profile", error: err.message });
  }
};
