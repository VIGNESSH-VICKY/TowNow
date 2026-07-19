require("dotenv").config();
const dns = require("dns");

// Force Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");
const connectDB = require("./config/db");
connectDB();

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});
app.set("io", io);

io.on("connection", (socket) => {
  console.log("✅ User Connected:", socket.id);

  // Driver joins their personal room
  socket.on("joinDriver", (driverId) => {
    socket.join(`driver_${driverId}`);
    console.log(`🚛 Driver ${driverId} joined room`);
  });

  socket.on("disconnect", () => {
    console.log("❌ User Disconnected:", socket.id);
  });
});
console.log("Mongo URI:", process.env.MONGODB_URI);
console.log("Node Version:", process.version);


const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`🚀 TowNow Server Running on Port ${PORT}`);
});