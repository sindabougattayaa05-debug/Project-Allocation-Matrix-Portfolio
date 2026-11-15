const express = require("express");
const { bd } = require("./src/config/bd");
require("./src/modules/associations");
const app = express();

app.use(express.json());

const bidRoutes = require("./src/modules/Bid/bidRoutes");

app.use("/api/bids", bidRoutes);
app.get("/", (req, res) => {
    res.send("Student Micro-Job Marketplace API is working!");
});
const PORT = 3000;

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