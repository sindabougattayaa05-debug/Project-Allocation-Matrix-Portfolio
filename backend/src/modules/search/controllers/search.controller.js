
const { Op } = require("sequelize");
const Job = require("../../jobs/job.model");

const searchJobs = async (req, res) => {
    try {
        const {
            keyword,
            category,
            minBudget,
            maxBudget
        } = req.query;

        const conditions = {};

        // Search by keyword in title or description
        if (keyword && keyword.trim()) {
            conditions[Op.or] = [
                {
                    title: {
                        [Op.like]: `%${keyword.trim()}%`
                    }
                },
                {
                    description: {
                        [Op.like]: `%${keyword.trim()}%`
                    }
                }
            ];
        }

        // Filter by category
        if (category && category.trim()) {
            conditions.category = {
                [Op.like]: `%${category.trim()}%`
            };
        }

        // Validate minimum budget
        if (minBudget !== undefined && minBudget !== "") {
            const min = Number(minBudget);

            if (!Number.isFinite(min) || min < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid minimum budget"
                });
            }

            conditions.budget = {
                ...(conditions.budget || {}),
                [Op.gte]: min
            };
        }

        // Validate maximum budget
        if (maxBudget !== undefined && maxBudget !== "") {
            const max = Number(maxBudget);

            if (!Number.isFinite(max) || max < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid maximum budget"
                });
            }

            conditions.budget = {
                ...(conditions.budget || {}),
                [Op.lte]: max
            };
        }

        // Check budget range
        if (
            conditions.budget?.[Op.gte] !== undefined &&
            conditions.budget?.[Op.lte] !== undefined &&
            conditions.budget[Op.gte] > conditions.budget[Op.lte]
        ) {
            return res.status(400).json({
                success: false,
                message: "Minimum budget cannot be greater than maximum budget"
            });
        }

        // Search in database
        const jobs = await Job.findAll({
            where: conditions,
            order: [["createdAt", "DESC"]]
        });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });

    } catch (error) {
        console.error("Search error:", error);

        return res.status(500).json({
            success: false,
            message: "Search failed",
            error: error.message
        });
    }
};

module.exports = { searchJobs };
