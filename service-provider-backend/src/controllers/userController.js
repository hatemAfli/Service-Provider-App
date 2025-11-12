// backend/src/controllers/userController.js
import bcrypt from "bcrypt";
import User from "../models/User.js";

/** get the logged in user : GET /api/users/me */
export const getMe = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;
    const user = await User.findById(userId).select("-passwordHash");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/** Update logged in User : PUT /api/users/me (name, email, phone) */
export const updateMe = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;
    const { name, email, phone } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (email && email !== user.email) {
      const exists = await User.findOne({ email });
      if (exists && exists._id.toString() !== userId.toString()) {
        return res.status(400).json({ message: "Email already in use" });
      }
      user.email = email;
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;

    await user.save();
    const safe = user.toObject();
    delete safe.passwordHash;
    res.json({ message: "Profile updated", user: safe });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/** Change logged in user's password :  PUT /api/users/me/password (currentPassword, newPassword) */
export const changePassword = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Missing password fields" });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password too short" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const ok = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!ok)
      return res.status(400).json({ message: "Current password is incorrect" });

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: "Password updated" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
