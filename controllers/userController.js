const {User} = require("../schemas")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const successMessage = (status, statusCode, message, data = []) => {
     return {status, statusCode, message, data }
}

exports.addUser = async (req, res) => {
     try {
          const user = await User.count({
               where: {email: req.body.email}
          })
          if(user > 0) 
               return res.status(409).json(successMessage(false, 409, "this user already exists", []))
          await User.create({... req.body}) 
          return res.status(201).json(successMessage(true, 201, "user added", []))
     } catch (error) {
          return res.status(500).json(successMessage(false, 500, "Server error", error.message))
     }
}

exports.loginUser = async(req, res) => {
     try {
          const user = await User.findOne({
               where: {email: req.body.email}
          })
          if(!user?.email) {
               return res.status(409).json(successMessage(false, 409, "user with this email does not exist", []))
          }
          const isPasswordOk = await bcrypt.compare(req.body.password, user.password)
          if(!isPasswordOk)
               return res.status(409).json(successMessage(false, 409, "invalid credential", []))
          const userForToken = {...user, password: null, createdAt: null, updatedAt: null}
          const token = jwt.sign({token: userForToken}, process.env.SECRET_KEY)
          return res.status(201).json(successMessage(true, 201, "user logged in", token))
     } catch (error) {
          return res.status(500).json(successMessage(false, 500, "Server error", error.message))
     }
}