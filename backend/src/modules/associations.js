const Bid = require("./Bid/Bid");
const Job = require("./jobs/job.model");

Job.hasMany(Bid, {
    foreignKey: "jobId",
    as: "bids"
});

Bid.belongsTo(Job, {
    foreignKey: "jobId",
    as: "job"
});

module.exports = { Job, Bid };