const express = require("express");
const cors = require("cors");
const app = express();
const { bd } = require("./src/config/bd");
const User = require("./src/modules/users/models/user.model");

app.use(cors());
app.use(express.json());// midlware  pour lire les donnes de json

const userRouter = require("./src/modules/users/routers/user.router");
app.use("/users", userRouter);//rebt ta router bel api

async function createTable(){
await User.sync()}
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
   app.listen(3000, () => {
            console.log("Server running on port 3000");
    });
serv();