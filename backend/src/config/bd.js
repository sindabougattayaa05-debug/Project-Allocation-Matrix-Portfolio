<<<<<<< HEAD

const { Sequelize } = require("sequelize");

const bd = new Sequelize({
    database:"marketplace",
    username:"root",
    password:"",
    host: "localhost",
    dialect:"mysql"

=======
const { Sequelize } = require("sequelize");

const bd = new Sequelize("marketplace", "root", "", {
    host: "localhost",
    port: 3306,
    dialect: "mysql"
>>>>>>> origin/chahd-felli
});

module.exports = { bd };