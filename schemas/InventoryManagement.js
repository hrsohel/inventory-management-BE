const { Model, DataTypes } = require("sequelize");
const sequelize = require("./db")

class Inventory_Management extends Model{}

Inventory_Management.init({
     inventory_management_key: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true
     },
     itemName: {
          type: DataTypes.STRING,
          allowNull: false
     },
     itemCode: {
          type: DataTypes.STRING,
          allowNull: true,
          defaultValue: null
     },
     unit: {
          type: DataTypes.STRING,
          allowNull: false
     },
     quantity: {
          type: DataTypes.INTEGER,
          allowNull: false
     },
     rate: {
          type: DataTypes.FLOAT,
          allowNull: false
     },
     amount: {
          type: DataTypes.FLOAT,
          allowNull: false
     },
     warehouse: {
          type: DataTypes.STRING,
          allowNull: false,
     },
     adjustmentDate: {
          type: DataTypes.DATE,
          defaultValue: null
     },
     adjustmentType: {
          type: DataTypes.ENUM('normal', 'abnormal'),
          defaultValue: null
     },
     adjustmentReason: {
          type: DataTypes.STRING,
          defaultValue: null
     },
     newStockInHand: {
          type: DataTypes.INTEGER,
          defaultValue: 0
     },
     adjustedBy: {
          type: DataTypes.INTEGER,
          defaultValue: 0
     },
     adjustmentQuantity: {
          type: DataTypes.INTEGER,
          defaultValue: 0
     },
     totalAmount: {
          type: DataTypes.FLOAT,
          defaultValue: null
     },
     note: {
          type: DataTypes.STRING,
          defaultValue: null
     },
}, {
     sequelize,
     modelName: "Stock",
     timestamps: true,
     createdAt: "createdAt",
     updatedAt: "updatedAt",
     indexes: [
          {
               fields: ["itemName"]
          },
          {
               fields: ["warehouse"]
          },
          {
               fields: ["itemCode"]
          },
          {
               fields: ["itemName", "warehouse", "itemCode"],
               unique: false
          },
          {
               fields: ["adjustedBy"]
          }
     ]
})

module.exports = Inventory_Management