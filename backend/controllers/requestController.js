const Request = require("../models/Request");

// Create Tow Request
exports.createRequest = async (req, res) => {
  try {
    const {
      vehicleType,
      problemType,
      pickupLocation,
      destinationLocation,
    } = req.body;

    const request = await Request.create({
      user: req.user.id,
      vehicleType,
      problemType,
      pickupLocation,
      destinationLocation,
    });
    // Get Socket.IO instance
const io = req.app.get("io");

// Find nearest available driver
const Driver = require("../models/Driver");

const nearbyDriver = await Driver.findOne({
  isAvailable: true,
}).populate("user", "name phone");

if (nearbyDriver) {
  io.to(`driver_${nearbyDriver._id}`).emit("newTowRequest", {
    message: "🚨 New Tow Request",
    request,
  });

  console.log(
    `📢 Notification sent to driver ${nearbyDriver._id}`
  );
}

    res.status(201).json({
      success: true,
      message: "Tow Request Created Successfully",
      request,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get My Requests
exports.getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({
      user: req.user.id,
    })
      .populate("assignedDriver")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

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