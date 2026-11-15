const User = require('./users/models/user.model');
const Job = require('./jobs/job.model');
const Review = require('./reviews/models/review.model');

User.hasMany(Job, {
    foreignKey: "postedBy",
    as: "jobs"
});

Job.belongsTo(User, {
    foreignKey: "postedBy",
    as: "creator"
});
//ecrit review
User.hasMany(Review, {
    foreignKey: "reviewerId",
    as: "writtenReviews"
});

Review.belongsTo(User, {
    foreignKey: "reviewerId",
    as: "reviewer"
});
//personne evalueé
User.hasMany(Review, {
    foreignKey: "reviewedUserId",
    as: "receivedReviews"
});

Review.belongsTo(User, {
    foreignKey: "reviewedUserId",
    as: "reviewedUser"
});

// job evalue
Job.hasMany(Review, {
    foreignKey: "jobId",
    as: "reviews"
});

Review.belongsTo(Job, {
    foreignKey: "jobId",
    as: "job"
});
module.exports = { User, Job ,Review};