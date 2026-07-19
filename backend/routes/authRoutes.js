const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

const {
  register,
  login,
  getMe,
} = require("../controllers/authController");

// Register
router.post("/register", register);

// Login
router.post("/login", login);
router.get("/me", protect, getMe);

module.exports = router;