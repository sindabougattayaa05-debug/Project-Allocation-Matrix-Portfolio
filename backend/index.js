const express = require("express");
const app = express();

app.use(express.json());// midlware  pour lire les donnes de json
const userRouter = require("./src/modules/users/routers/user.router");
app.use("/users", userRouter);//rebt ta router bel api

app.get("/", (req, res) => {//test
    res.send("Server is running !");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});