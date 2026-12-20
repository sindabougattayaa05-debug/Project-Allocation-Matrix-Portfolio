
const User = require("./users/models/user.model");
const Job = require("./jobs/job.model");
const Review = require("./reviews/models/review.model");
const Bid = require("./Bid/Bid");

// User - Jobs
User.hasMany(Job, {
    foreignKey: "postedBy",
    as: "jobs"
});

Job.belongsTo(User, {
    foreignKey: "postedBy",
    as: "creator"
});

// User - Reviews written
User.hasMany(Review, {
    foreignKey: "reviewerId",
    as: "writtenReviews"
});

Review.belongsTo(User, {
    foreignKey: "reviewerId",
    as: "reviewer"
});

// User - Reviews received
User.hasMany(Review, {
    foreignKey: "reviewedUserId",
    as: "receivedReviews"
});

Review.belongsTo(User, {
    foreignKey: "reviewedUserId",
    as: "reviewedUser"
});

// Job - Reviews
Job.hasMany(Review, {
    foreignKey: "jobId",
    as: "reviews"
});

Review.belongsTo(Job, {
    foreignKey: "jobId",
    as: "job"
});

// Job - Bids
Job.hasMany(Bid, {
    foreignKey: "jobId",
    as: "bids"
});

Bid.belongsTo(Job, {
    foreignKey: "jobId",
    as: "job"
});

// User - Bids
User.hasMany(Bid, {
    foreignKey: "studentId",
    as: "submittedBids"
});

Bid.belongsTo(User, {
    foreignKey: "studentId",
    as: "student"
});

module.exports = { User, Job, Review, Bid };
