const { Sequelize } = require("sequelize");

const bd = new Sequelize("marketplace", "root", "", {
    host: "localhost",
    port: 3306,
    dialect: "mysql"
});

module.exports = { bd };