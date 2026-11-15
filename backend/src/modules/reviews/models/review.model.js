const { DataTypes } = require("sequelize");
const { bd } = require("../../../config/bd");

const Review = bd.define("Review", {

    id: {//id de review
        type: DataTypes.INTEGER(255),
        autoIncrement: true,
        primaryKey: true
    },

    reviewerId: {// (user writer)id  de l'utilisateur qui fait la review
        type: DataTypes.STRING(255),
        allowNull: false
    },

    reviewedUserId: {//(user gotten)id de l'utilisateur qui recoit la review
        type: DataTypes.STRING(255),
        allowNull: true
    },
    //  pour review JOB
    jobId: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    //freelancer evalue client et clien evaalue el job
    reviewType: {
        type: DataTypes.ENUM("CLIENT", "FREELANCER"),
        allowNull: false,
        defaultValue: "CLIENT"
    },

    rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate:{
            isWithinRange(value) {
            if (!Number.isInteger(value) || value < 1 || value > 5) {
                throw new Error("Rating must be an integer between 1 and 5");
            }
        }
        }
    },

    comment: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

module.exports = Review;