require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { bd } = require("./src/config/bd");

// Load models and associations
require("./src/modules/associations");

// Import routers
const userRouter = require("./src/modules/users/routers/user.router");
const jobRouter = require("./src/modules/jobs/job.routes");
const reviewRouter = require("./src/modules/reviews/routers/review.routes");
const bidRouter = require("./src/modules/Bid/bidRoutes");
const searchRouter = require("./src/modules/search/routers/search.routes");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || /^http:\/\/localhost:\d+$/.test(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']
}));

app.use(express.json());

// Request logger
app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.url);
    next();
});

// Routes
app.use("/users", userRouter);
app.use("/api/users", userRouter);
app.use("/api/jobs", jobRouter);
app.use("/api/reviews", reviewRouter);
app.use("/api/bids", bidRouter);
app.use("/api/search", searchRouter);

// Test route
app.get("/test", (req, res) => {
    res.send("TEST ROUTE WORKS");
});

// Home route
app.get("/", (req, res) => {
    res.send("Student Micro-Job Marketplace API is working!");
});

// Start server
async function startServer() {
    try {
        await bd.authenticate();
        console.log("Database connected successfully!");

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

