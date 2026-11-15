const Review = require("../models/review.model");

const reviewController = {

    create: async (req, res) => {
        try {
            
            const { reviewerId, reviewedUserId, jobId, reviewType, rating, comment } = req.body;
            

            if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({
                error: "Rating must be an integer between 1 and 5"
            });}
            const validReviewTypes = ["CLIENT", "FREELANCER"];
             if (!validReviewTypes.includes(reviewType)) {
                return res.status(400).json({
                    error: "Review type must be CLIENT or FREELANCER"
                });
            }

            const review = await Review.create({
                reviewerId,
                reviewedUserId,
                jobId,
                reviewType,
                rating,
                comment
            });

            res.status(201).json(review);

        } catch (err) {
            console.error("Error creating review:", err);

            res.status(500).json({
                error: err.message || "Unknown error"
            });
        }
    },

    showall: async (req, res) => {
        try {
            console.log("NEW REVIEW CONTROLLER IS RUNNING");
            const reviews = await Review.findAll();

            res.json(reviews);

        } catch (err) {
            console.error("Error getting reviews:", err.message);
            res.status(500).json({ error: err.message });
        }
    },

    showbyId: async (req, res) => {
        try {
            const id = req.params.id;

            const review = await Review.findByPk(id);

            if (!review) {
                return res.status(404).json({
                    message: "Review not found"
                });
            }

            res.json(review);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    update: async (req, res) => {
        try {
            const id = req.params.id;

            const [updated] = await Review.update(req.body, {
                where: { id: id }
            });

            if (updated === 0) {
                return res.status(404).json({
                    message: "Review not found or no changes"
                });
            }

            const review = await Review.findByPk(id);

            res.json(review);

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    delete: async (req, res) => {
        try {
            const id = req.params.id;

            const deleted = await Review.destroy({
                where: { id: id }
            });

            if (deleted === 0) {
                return res.status(404).json({
                    message: "Review not found"
                });
            }

            res.json({
                message: "Review deleted successfully"
            });

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = reviewController;