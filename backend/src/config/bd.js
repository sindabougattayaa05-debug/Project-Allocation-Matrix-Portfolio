
const { Sequelize } = require("sequelize");

const bd = new Sequelize("marketplace", "root", "", {
    host: "localhost",
    port: 3306,
    dialect: "mysql",
    logging: false
});

module.exports = { bd };
