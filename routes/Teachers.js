const express = require('express');
const teacherRouter = express.Router();
const Teachers = require('../models/teachersSc')


teacherRouter.post("/teachers",async(req, res)=>{
    const fdata = req.body;
    const response = await new Teachers(fdata);
    const newTeachers = await response.save();

    try{
       if(!response){
        res.status(500).json("internal server error")
       }
       else{
        res.status(200).json(newTeachers);
       }
    }
    catch(err){
    res.status(500).json("internal server error", err);
    }
})


teacherRouter.get("/teacherPortal", (req, res)=>{
    res.send("welcome to the teachers Portal at Little Flower's School");
})

module.exports = teacherRouter;