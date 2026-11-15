
const { Sequelize } = require("sequelize");

const bd = new Sequelize({
    database:"marketplace",
    username:"root",
    password:"",
    host: "localhost",
    dialect:"mysql"

});

module.exports = { bd };