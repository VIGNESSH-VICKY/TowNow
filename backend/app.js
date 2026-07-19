const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express();
const authRoutes = require("./routes/authRoutes");
const driverRoutes = require("./routes/driverRoutes");
const requestRoutes = require("./routes/requestRoutes");

// Middlewares
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Routes
app.use("/api/auth", authRoutes);
app.use("/api/driver", driverRoutes);
app.use("/api/request", requestRoutes);

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        app: "TowNow Backend API",
        version: "1.0.0",
        message: "Server Running Successfully 🚀"
    });
});

module.exports = app;