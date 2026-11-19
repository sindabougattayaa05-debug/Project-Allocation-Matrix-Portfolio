
const { DataTypes } = require("sequelize");
const { bd } = require("../../config/bd");

const Bid = bd.define(
    "Bid",
    {
        id: {
            type: DataTypes.STRING(36),
            primaryKey: true,
            allowNull: false
        },

        jobId: {
            type: DataTypes.STRING(36),
            allowNull: false,
            validate: {
                notEmpty: true
            }
        },

        studentId: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                notEmpty: true
            }
        },

        message: {
            type: DataTypes.TEXT,
            allowNull: false,
            validate: {
                notEmpty: true
            }
        },

        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            validate: {
                min: 0.01
            }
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
    },
    {
        tableName: "Bids",
        timestamps: true
    }
);

module.exports = Bid;
