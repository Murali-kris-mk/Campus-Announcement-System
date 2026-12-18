const { resolve } = require("path");
const newNpath = resolve(__dirname,"../dataInterfacere","newNotice.json")
const {writeFile} = require("node:fs/promises")


async function putnotice (req,res){
  const {title , dept , priority , message , timer} = req.body
  if (!title || !dept || !priority || !message || !timer){
    return  res.send(400).json({
           type : "bad request",
           code : 400
        })
  }
  try{
    const newNotice = {
        title :title,
        dept : dept,
        priority : priority,
        message : message,
        timer :timer
    }
    await writeFile(newNpath,JSON.stringify(newNotice,null,"\t"),{ flag: 'a' })
    res.status(201).json({
        result : newNotice,
        code : 201
    })
  }
  catch(err){
     res.status(401).json({
        error : err.message,
        code :  401
    })
  }

}

async function allNotice(req,res){
  try{
    const allNotice = await readFile(newNpath,"utf-8")
    res.status(200).json(JSON.stringify(allNotice,null,"\t"))
  }
  catch(err){
    res.status(400).json({
     error : err.message,
     code :  401
    })
  }
}



module.exports = {
    putnotice,
    allNotice
}