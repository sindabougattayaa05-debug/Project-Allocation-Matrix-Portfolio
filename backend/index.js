
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { bd } = require("./src/config/bd");

// Load models and associations
require("./src/modules/associations");

// Routes
const userRoutes = require("./src/modules/users/user.router");
const bidRoutes = require("./src/modules/Bid/bidRoutes");
const jobRoutes = require("./src/modules/jobs/job.routes");

const app = express();

// CORS Configuration
app.use(cors({
    origin: "http://localhost:4200",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Request Logger
app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.url);
    next();
});

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/bids", bidRoutes);
app.use("/api/jobs", jobRoutes);

// Test Route
app.get("/test", (req, res) => {
    res.send("TEST ROUTE WORKS");
});

// Home Route
app.get("/", (req, res) => {
    res.send("Student Micro-Job Marketplace API is working!");
});

// Server Configuration
const PORT = 3000;

async function startServer() {
    try {
        await bd.authenticate();
        console.log("Database connected!");

        await bd.sync();
        console.log("Database tables synchronized!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup error:", error);
        process.exit(1);
    }
}

startServer();
