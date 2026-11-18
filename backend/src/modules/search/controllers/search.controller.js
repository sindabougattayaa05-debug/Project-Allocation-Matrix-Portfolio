const { buildSearchConditions } = require("../utils/search.utils");

const searchJobs = async (req, res) => {
    try {
        const {
            keyword,
            category,
            minBudget,
            maxBudget
        } = req.query;

        const conditions = buildSearchConditions({
            keyword,
            category,
            minBudget,
            maxBudget
        });

        res.status(200).json({
            success: true,
            message: "Search conditions created successfully",
            filters: conditions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Search failed",
            error: error.message
        });
    }
};

module.exports = { searchJobs };

