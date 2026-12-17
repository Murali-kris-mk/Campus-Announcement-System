const express = require("express")
const app = express()
const home = require("./router/home")
const admin = require("./router/admin")
const student = require("./router/student")
const {postlogin} =require("./middleware/getlogin")
require("dotenv").config()


app.use(express.json())
app.use(express.static("./public"))

app.use("/admin",admin)
app.use("/student",student)
app.use("/home",home)
app.post("/login",postlogin)

app.use( (req,res)=>{
 res.status(404).json({
    error : "page not found"
 })
})
app.listen(process.env.PORT,() =>
{
    console.log(`the server is running on port ${process.env.PORT}`)
})