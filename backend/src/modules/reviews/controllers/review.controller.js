const Review = require("../models/review.model");
const Job = require("../../jobs/job.model");
const Bid = require("../../Bid/Bid");

const reviewController = {

  
create: async (req, res) => {
    try {
        const {
            reviewerId,
            reviewedUserId,
            jobId,
            reviewType,
            rating,
            comment
        } = req.body;


        if (!reviewerId || !reviewedUserId || !jobId) {
            return res.status(400).json({
                error: "reviewerId, reviewedUserId and jobId are required"
            });
        }


        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({
                error: "Rating must be an integer between 1 and 5"
            });
        }

        const validReviewTypes = ["CLIENT", "FREELANCER"];

        if (!validReviewTypes.includes(reviewType)) {
            return res.status(400).json({
                error: "Review type must be CLIENT or FREELANCER"
            });
        }

        const job = await Job.findByPk(jobId);

        if (!job) {
            return res.status(404).json({
                error: "Job not found"
            });
        }

        if (job.status !== "completed") {
            return res.status(400).json({
                error: "You can only review after job completion"
            });
        }

        const bid = await Bid.findOne({
            where: {
                jobId: jobId,
                status: "COMPLETED"
            }
        });

        if (!bid) {
            return res.status(400).json({
                error: "No completed bid found for this job"
            });
        }

        const clientId = String(job.postedBy);
        const freelancerId = String(bid.studentId);

        let expectedReviewer;
        let expectedReviewedUser;

        if (reviewType === "CLIENT") {

            expectedReviewer = clientId;
            expectedReviewedUser = freelancerId;
        } else {
            
            expectedReviewer = freelancerId;
            expectedReviewedUser = clientId;
        }

        if (
            String(reviewerId) !== expectedReviewer ||
            String(reviewedUserId) !== expectedReviewedUser
        ) {
            return res.status(403).json({
                error: "You are not authorized to review this user"
            });
        }


        const existingReview = await Review.findOne({
            where: {
                reviewerId: String(reviewerId),
                jobId: jobId
            }
        });

        if (existingReview) {
            return res.status(400).json({
                error: "You have already reviewed this job"
            });
        }

        const review = await Review.create({
            reviewerId: String(reviewerId),
            reviewedUserId: String(reviewedUserId),
            jobId,
            reviewType,
            rating,
            comment
        });

        return res.status(201).json({
            message: "Review created successfully",
            data: review
        });

    } catch (err) {
        console.error("Error creating review:", err);

        return res.status(500).json({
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
        const { rating, comment } = req.body;

        if (rating !== undefined &&
            (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
            return res.status(400).json({
                error: "Rating must be an integer between 1 and 5"
            });
        }

        const [updated] = await Review.update(
            { rating, comment },
            {
                where: { id: id }
            }
        );

        if (updated === 0) {
            return res.status(404).json({
                message: "Review not found or no changes"
            });
        }

        const review = await Review.findByPk(id);

        return res.json(review);

    } catch (err) {
        return res.status(500).json({
            error: err.message
        });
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