const { Product, Inventory_Management } = require("../schemas")

const successMessage = (status, statusCode, message, data = []) => {
     return {status, statusCode, message, data }
}

exports.addProduct = async (req, res) => {
     try {
          await Product.create({...req.body})
          return res.status(201).json(successMessage(true, 201, "product added", []))
     } catch (error) {
          return res.status(500).json(successMessage(false, 500, "Server error", error.message))
     }
}

exports.addStock = async (req, res) => {
     try {
          await Inventory_Management.create({...req.body})
          return res.status(201).json(successMessage(true, 201, "stock added", []))
     } catch (error) {
          return res.status(500).json(successMessage(false, 500, "Server error", error.message))
     }
}