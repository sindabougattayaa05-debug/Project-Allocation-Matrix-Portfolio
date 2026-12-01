const express = require("express");

const app = express();

app.use(express.json());

const searchRoutes = require("./src/modules/search/routers/search.routes");

app.use("/api/search", searchRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});