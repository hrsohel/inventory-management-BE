const sequelize = require("./db");
const Inventory_Management = require("./InventoryManagement");
const Product = require("./Product");
const User = require("./User");

sequelize
     .sync({alter: true})
     .then(() => console.log("Database synchronized successfully."))
     .catch(err => console.error("Database synchronization error:", err))

module.exports = {User, Product, Inventory_Management}