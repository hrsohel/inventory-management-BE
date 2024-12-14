const {DataTypes, Sequelize, Model} = require("sequelize")
require('pg')
const bcrypt = require("bcryptjs")

const sequelize = new Sequelize(process.env.DATABASE_URL)

class User extends Model{}

User.init({
     id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true
     },
     fullName: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
               is: {
                    args: /^[A-Za-z\s]+$/,
                    msg: 'Full name must contain only letters and spaces.'
               }
          }
     },
     email: {
          type: DataTypes.STRING,
          unique: true,
          allowNull: false,
          validate: {
               isEmail: {
                    msg: "Please enter a valid email address."
               }
          }
     },
     phone: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
               isNumeric: {
                    msg: "Phone number must contain only numbers."
               },
          }
     },
     password: {
          type: DataTypes.STRING,
          allowNull: false,
     },
     role: {
          type: DataTypes.STRING,
          allowNull: false,
     }
}, {
     sequelize,
     modelName: "User",
     indexes: [
         { unique: true, fields: ["email"] } 
     ],
     timestamps: true, 
     createdAt: "createdAt", 
     updatedAt: "updatedAt", 
})

User.beforeCreate(async (user) => {
     user.password = await bcrypt.hash(user.password, 10)
})

sequelize.sync({alter: true})
.then(() => console.log("Database connected and synchronized"))
.catch((error) => console.log(error.message))

module.exports = User
