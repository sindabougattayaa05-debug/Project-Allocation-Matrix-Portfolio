
const { DataTypes } = require("sequelize");
const { bd } = require("../../config/bd");

const User = bd.define(
    "User",
    {
        id: {
            type: DataTypes.STRING(255),
            primaryKey: true,
            allowNull: false
        },

        firstname: {
            type: DataTypes.STRING,
            allowNull: false
        },

        lastname: {
            type: DataTypes.STRING,
            allowNull: false
        },

        username: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false
        },

        role: {
            type: DataTypes.ENUM("client", "freelancer"),
            allowNull: false
        },

        bio: {
            type: DataTypes.TEXT,
            allowNull: true
        },

        skills: {
            type: DataTypes.JSON,
            allowNull: false,
            defaultValue: []
        }
    },
    {
        tableName: "Users",
        timestamps: true
    }
);

module.exports = User;
