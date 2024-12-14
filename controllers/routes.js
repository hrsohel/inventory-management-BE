const { addProduct } = require("./productController")
const { addUser, loginUser } = require("./userController")

const router = require("express").Router()

//product routes
router.post("/add-user", addUser)
router.post("/login-user", loginUser)

module.exports = router