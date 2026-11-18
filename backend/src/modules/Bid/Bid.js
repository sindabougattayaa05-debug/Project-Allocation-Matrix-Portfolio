
const { DataTypes } = require("sequelize");
const { bd } = require("../../config/bd");

const Bid = bd.define("Bid", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    jobId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    studentId: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    message: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM(
            "PENDING",
            "ACCEPTED",
            "REJECTED",
            "COMPLETED"
        ),
        defaultValue: "PENDING",
        allowNull: false
    }
});

module.exports = Bid;
