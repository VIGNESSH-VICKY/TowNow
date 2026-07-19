const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    vehicleType: {
      type: String,
      enum: ["Bike", "Car", "Auto", "Mini Truck", "Truck"],
      required: true,
    },

    problemType: {
      type: String,
      enum: [
        "Breakdown",
        "Accident",
        "Puncture",
        "Battery",
        "Engine Failure",
        "Other",
      ],
      required: true,
    },

    pickupLocation: {
      address: {
        type: String,
        required: true,
      },
      latitude: {
        type: Number,
        required: true,
      },
      longitude: {
        type: Number,
        required: true,
      },
    },

    destinationLocation: {
      address: {
        type: String,
        required: true,
      },
      latitude: {
        type: Number,
        required: true,
      },
      longitude: {
        type: Number,
        required: true,
      },
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Accepted",
        "Driver Arriving",
        "In Progress",
        "Completed",
        "Cancelled",
      ],
      default: "Pending",
    },

    assignedDriver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      default: null,
    },

    estimatedPrice: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Request", requestSchema);