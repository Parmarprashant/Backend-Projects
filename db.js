const mongoose = require('mongoose');
require('dotenv').config();

const mongoURL = process.env.MONGO_URL;
console.log(mongoURL)

mongoose.connect(mongoURL);

const db = mongoose.connection;

db.on('connected', ()=>{
    console.log("database is connected")
})

db.on("disconnected", ()=>{
    console.log("database is disconnected")
})

db.on("error", (err)=>{
    console.log(err);
})


module.exports = db;
