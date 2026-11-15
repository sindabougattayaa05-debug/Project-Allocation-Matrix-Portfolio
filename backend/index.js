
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

        await createTable();
        console.log("All tables created successfully!");

    } catch (err) {
        console.error("SERVER ERROR:", err);
    }
}

app.get("/", (req, res) => {//test
    res.send("Server is running !");
});
serv();
app.listen(3000, () => {
    console.log("Server running on port 3000");
});



