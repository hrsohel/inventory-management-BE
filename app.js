const express = require("express")
const app = express()
const cors = require("cors")
const bodyParser = require("body-parser")
require("dotenv").config()
const cookieParser = require("cookie-parser")
const helmet = require("helmet")
const compression = require("compression")
const router = require("./controllers/routes")

app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))
app.use(express.json())
app.use(cookieParser())
app.use(helmet())
app.use(compression())
app.use("/api", router)

app.get("/", (req, res) => {
  res.json({message: "hello world"})
})

app.listen(process.env.PORT, () => {
  console.log(`Server listening on ${process.env.PORT}`)
})