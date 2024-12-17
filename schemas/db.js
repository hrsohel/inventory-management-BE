const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(process.env.DATABASE_URL, {
     dialect: "postgres",
     logging: false
})

sequelize
     .authenticate()
     .then(() => console.log("Database connected successfully."))
     .catch((err) => console.error("Database connection error:", err.message));

module.exports = sequelize