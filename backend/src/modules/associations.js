const User = require('./users/models/user.model');
const Job = require('./jobs/job.model');

// User has many Jobs
User.hasMany(Job, {
    foreignKey: "postedBy",
    as: "jobs"
});

Job.belongsTo(User, {
    foreignKey: "postedBy",
    as: "creator"
});


//testing associations

module.exports = { User, Job };