const express = require("express");

const router = express.Router();

const { searchJobs } = require("../controllers/search.controller");

router.get("/jobs", searchJobs);

module.exports = router;
