const { Model, DataTypes } = require("sequelize");
const sequelize = require("./db")

class Product extends Model {}

Product.init(
  {
    productPrimaryKey: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    category: {
      type: DataTypes.JSONB, 
      allowNull: false,
    },
    units: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    brand: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    model: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    size: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    color: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
    item: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Product",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt",
  }
);

module.exports = Product;
