const mongoose = require('mongoose');

const teachersSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    age:{
        type:Number,
        required: true
    },
    email:{
        type:String,
        required: true
    },
    subject:{
        type: String,
        enum: ["Maths", "English", "SS", "Science"],
        required: true
    }
})






const Teachers = mongoose.model("Teachers", teachersSchema);


module.exports = Teachers