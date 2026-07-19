const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const {
  registerDriver,
  updateAvailability,
  updateLocation,
  getNearbyDrivers,
} = require("../controllers/driverController");

// Register Driver
router.post("/register", protect, registerDriver);
router.patch("/availability", protect, updateAvailability);
router.patch("/location", protect, updateLocation);
router.get("/nearby", protect, getNearbyDrivers);

module.exports = router;