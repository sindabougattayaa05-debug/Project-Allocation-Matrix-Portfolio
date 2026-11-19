
const User = require("./users/models/user.model");
const Job = require("./jobs/job.model");
const Bid = require("./Bid/Bid");

// Client creates Jobs
User.hasMany(Job, {
    foreignKey: "postedBy",
    as: "jobs"
});

Job.belongsTo(User, {
    foreignKey: "postedBy",
    as: "creator"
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
    as: "bids"
});

Bid.belongsTo(User, {
    foreignKey: "studentId",
    as: "student"
});

module.exports = {
    User,
    Job,
    Bid
};
