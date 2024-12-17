const { addProduct, addStock } = require("./productController")
const { addUser, loginUser } = require("./userController")

const router = require("express").Router()

//product routes
router.post("/add-user", addUser)
router.post("/login-user", loginUser)

//product apis
router.post("/add-product", addProduct)
router.post("/add-stock", addStock)

module.exports = router