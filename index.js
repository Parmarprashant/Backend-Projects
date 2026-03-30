const express = require('express');
const app = express();
app.use(express.json());
require('dotenv').config();
const db = require('./db');
const passport = require('./auth')

//routes
const StuRoutes = require('./routes/Student');
const teacherRoute = require('./routes/Teachers')

app.use(passport.initialize());
const AUTHCHECK = passport.authenticate('local', {session: false});
app.use('/', AUTHCHECK, StuRoutes);
app.use('/', teacherRoute);


const PORT = process.env.PORT || 8080;
app.listen(PORT, ()=>{
    console.log("server is running on the port 8080");
})