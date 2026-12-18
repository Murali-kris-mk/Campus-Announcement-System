const express = require("express")
const router = express.Router()
const {putnotice , allNotice} = require("../middleware/notice")


router.post("/getinfo",putnotice)
router.get("/",allNotice)




module.exports = router 