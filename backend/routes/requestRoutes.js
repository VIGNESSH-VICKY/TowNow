const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createRequest,
  getMyRequests,
  acceptRequest,
} = require("../controllers/requestController");

// Create Tow Request
router.post("/create", protect, createRequest);

// Get My Requests
router.get("/my", protect, getMyRequests);
router.patch("/accept/:requestId", protect, acceptRequest);

module.exports = router;

// Driver Accept Request
exports.acceptRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const Driver = require("../models/Driver");

    const driver = await Driver.findOne({ user: req.user.id });

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    const Request = require("../models/Request");

    const request = await Request.findByIdAndUpdate(
      requestId,
      {
        status: "Accepted",
        assignedDriver: driver._id,
      },
      { new: true }
    )
      .populate("assignedDriver")
      .populate("user", "name phone");

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Request Accepted Successfully",
      request,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};