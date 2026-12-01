
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { bd } = require("./src/config/bd");

const app = express();
const PORT = 3000;

// Load models and associations
require("./src/modules/associations");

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

// Users routes
const userRouter = require("./src/modules/users/routers/user.router");
app.use("/users", userRouter);
app.use("/api/users", userRouter);

// Jobs routes
const jobRouter = require("./src/modules/jobs/job.routes");
app.use("/api/jobs", jobRouter);

// Reviews routes
const reviewRoutes = require("./src/modules/reviews/routers/review.routes");
app.use("/api/reviews", reviewRoutes);
//test route :
app.get("/test", (req, res) => {
    res.send("TEST ROUTE WORKS");
});
// Bids routes
const bidRoutes = require("./src/modules/Bid/bidRoutes");
app.use("/api/bids", bidRoutes);
// Search routes
const searchRoutes = require("./src/modules/search/routers/search.routes");
app.use("/api/search", searchRoutes);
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

