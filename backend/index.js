
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { bd } = require("./src/config/bd");
const userRoutes = require("./src/modules/users/user.router");
// Load models and associations
require("./src/modules/associations");

const app = express();

app.use(cors({
    origin: "http://localhost:4200",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.url);
    next();
});

// Routes
const bidRoutes = require("./src/modules/Bid/bidRoutes");
const userController = require("./src/modules/users/user.controle");

app.use("/api/bids", bidRoutes);
app.use("/api/users", userRoutes);
// Home Route
app.get("/", (req, res) => {
    res.send("Student Micro-Job Marketplace API is working!");
});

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
    }
}

startServer();
