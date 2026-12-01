
const User = require('./users/models/user.model');
const Job = require('./jobs/job.model');
const Review = require('./reviews/models/review.model');
const Bid = require("./Bid/Bid");

// User creates Jobs
User.hasMany(Job, {
    foreignKey: "postedBy",
    as: "jobs"
});

Job.belongsTo(User, {
    foreignKey: "postedBy",
    as: "creator"
});

// User writes Reviews
User.hasMany(Review, {
    foreignKey: "reviewerId",
    as: "writtenReviews"
});

Review.belongsTo(User, {
    foreignKey: "reviewerId",
    as: "reviewer"
});

// User receives Reviews
User.hasMany(Review, {
    foreignKey: "reviewedUserId",
    as: "receivedReviews"
});

Review.belongsTo(User, {
    foreignKey: "reviewedUserId",
    as: "reviewedUser"
});

// Job receives Reviews
Job.hasMany(Review, {
    foreignKey: "jobId",
    as: "reviews"
});

Review.belongsTo(Job, {
    foreignKey: "jobId",
    as: "job"
});

// Job receives Bids
Job.hasMany(Bid, {
    foreignKey: "jobId",
    as: "bids"
});

Bid.belongsTo(Job, {
    foreignKey: "jobId",
    as: "job"
});

// Freelancer submits Bids
User.hasMany(Bid, {
    foreignKey: "studentId",
    as: "myBids"
});

Bid.belongsTo(User, {
    foreignKey: "studentId",
    as: "student"
});

module.exports = {
    User,
    Job,
    Review,
    Bid
};
