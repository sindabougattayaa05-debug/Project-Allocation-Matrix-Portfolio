
const express = require("express");
const cors = require("cors");
const { bd } = require("./src/config/bd");

require("./src/modules/associations");

const app = express();

// CORS Configuration
app.use(cors({
    origin: "http://localhost:4200",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware
app.use(express.json());

// Request Logger
app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.url);
    next();
});

// Bid Routes
const bidRoutes = require("./src/modules/Bid/bidRoutes");

app.use("/api/bids", bidRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Student Micro-Job Marketplace API is working!");
});

// Server Port
const PORT = 3000;

// Database Connection
bd.authenticate()
    .then(async () => {
        console.log("Database connected!");

        await bd.sync();

        console.log("Database tables synchronized!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Database connection error:", error);
    });
