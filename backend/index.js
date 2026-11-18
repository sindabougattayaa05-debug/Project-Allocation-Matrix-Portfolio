
<<<<<<< HEAD
const express = require("express");
const cors = require("cors");
const app = express();
//db
const { bd } = require("./src/config/bd");
const User = require("./src/modules/users/models/user.model");
const Job = require("./src/modules/jobs/job.model");
const Review = require("./src/modules/reviews/models/review.model");
app.use(cors({
    origin: "*",
}));

app.use(express.json());// midlware  pour lire les donnes de json

require('./src/modules/associations');
//user router
const userRouter = require("./src/modules/users/routers/user.router");
app.use("/users", userRouter);//rebt ta router bel api
//job router
const jobRouter = require("./src/modules/jobs/job.routes");
app.use("/api/jobs", jobRouter);
const reviewRoutes = require("./src/modules/reviews/routers/review.routes");
app.use("/api/reviews", reviewRoutes);
//review router
// Test

async function createTable() {
    await User.sync()
    await Job.sync()
    await Review.sync()
    
}
async function serv() {
    try {
        await bd.authenticate();
        console.log("Database connected successfully!");

        createTable();
        console.log("User table created successfully!");


    } catch (err) {
        console.log(err.message);
    }
}

app.get("/", (req, res) => {//test
    res.send("Server is running !");
});
serv();
app.listen(3000, () => {
    console.log("Server running on port 3000");
});



=======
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
>>>>>>> origin/chahd-felli
