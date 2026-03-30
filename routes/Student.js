const Student = require('../models/studentSc');
const express = require('express');
const stuRouter = express.Router();


stuRouter.post('/Student', async (req, res)=>{
   const fetchData = req.body;
   const response = new Student(fetchData);

   const newStudent = await response.save();

   console.log("data is saved");

   if(!fetchData){
    res.status(500).json("internal server error")
   }
   else{
    res.status(200).json(newStudent);
   }

})


stuRouter.get('/Students', async (req, res)=>{
    const data = await Student.find();
    console.log("data fetched successfully");
    res.status(200).json(data)
})



stuRouter.get('/Students/:id', async (req, res)=>{
    const id = req.params.id;
    const response  =  await Student.findById(id);

    try{
       if(!response){
        res.status(404).json("user not found")
       }
       else{
        res.status(200).json(response)
       }
    }
    catch(err){
      res.status(500).json("internal server error")
    }
})



stuRouter.get('/', (req, res)=>{
    res.status(200).json({
        message: "welcome to the little flower's school page"
    })
})


module.exports = stuRouter;