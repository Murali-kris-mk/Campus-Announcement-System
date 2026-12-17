const express = require("express")
const router = express.Router()
const {putnotice} = require("../middleware/notice")

router.post("/getinfo",putnotice)





module.exports = router 