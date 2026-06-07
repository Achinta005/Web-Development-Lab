const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/userController");

const { authenticateToken, requireAdmin } = require("../middleware/auth");
const User = require("../models/user");

// Public routes
router.post("/login", loginUser);
router.post("/register", registerUser);

// Admin only route to get list of users
router.get(
  "/admin/users",
  authenticateToken,
  requireAdmin,
  async (req, res) => {
    try {
      const users = await User.find().select("-password");
      res.json({
        success: true,
        data: { users },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error fetching users",
      });
    }
  }
);

module.exports = router;
