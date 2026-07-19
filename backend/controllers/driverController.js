const Driver = require("../models/Driver");

// Register Driver
exports.registerDriver = async (req, res) => {
  try {
    const { vehicleType, vehicleNumber, licenseNumber } = req.body;

    // Check if already registered
    const existingDriver = await Driver.findOne({ user: req.user.id });

    if (existingDriver) {
      return res.status(400).json({
        success: false,
        message: "Driver already registered",
      });
    }

    const driver = await Driver.create({
      user: req.user.id,
      vehicleType,
      vehicleNumber,
      licenseNumber,
    });

    res.status(201).json({
      success: true,
      message: "Driver Registered Successfully",
      driver,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Driver Availability
exports.updateAvailability = async (req, res) => {
  try {
    const { isAvailable } = req.body;

    const driver = await Driver.findOneAndUpdate(
      { user: req.user.id },
      { isAvailable },
      { new: true }
    );

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Driver availability updated",
      driver,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Driver Live Location
exports.updateLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    const driver = await Driver.findOneAndUpdate(
      { user: req.user.id },
      {
       currentLocation: {
  type: "Point",
  coordinates: [longitude, latitude], // GeoJSON format
},
      },
      { new: true }
    );

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: "Driver not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Location Updated Successfully",
      driver,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Nearby Available Drivers
exports.getNearbyDrivers = async (req, res) => {
  try {
    const { longitude, latitude, maxDistance = 5000 } = req.query;

    const drivers = await Driver.find({
      isAvailable: true,
      currentLocation: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [
              parseFloat(longitude),
              parseFloat(latitude),
            ],
          },
          $maxDistance: parseInt(maxDistance),
        },
      },
    }).populate("user", "name phone");

    res.status(200).json({
      success: true,
      count: drivers.length,
      drivers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};