const { DataTypes } = require("sequelize");
const { bd } = require("../../../config/bd");

const User = bd.define("User", {//model user
    id: {
        type: DataTypes.STRING(255),
        primaryKey: true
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
    type: DataTypes.ENUM('client', 'freelancer'),
    allowNull: false,
    defaultValue: 'freelancer'
    },
    bio: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    skills: {
        type: DataTypes.JSON,//bech sauvegarder
        allowNull: false,
        defaultValue: []
    }
});

module.exports = User;