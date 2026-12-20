

const { DataTypes } = require("sequelize");
const { bd } = require("../../config/bd");


const Job = bd.define("Job", {
    title: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [3, 100]
        }
    },

    description: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [10, 10000]
        }
    },

    category: {
        type: DataTypes.STRING,
        defaultValue: "Other"
    },

    skills: {
        type: DataTypes.JSON,
        defaultValue: []
    },

    budget: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: {
            min: 0.01
        }
    },

    deadline: {
        type: DataTypes.DATE,
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM(
            "open",
            "in_progress",
            "completed",
            "expired"
        ),
        defaultValue: "open"
    },

    postedBy: {
        type: DataTypes.STRING(255),
        allowNull: true
    }

}, {
    tableName: "jobs",
    timestamps: true
});

module.exports = Job;
