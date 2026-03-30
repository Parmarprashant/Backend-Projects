const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const studentSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    age:{
        type: Number,
        required: true
    },
    gender:{
        type: String,
        enum: ['male', 'female', 'trans-gender', 'others'],
        required: true
    },
    address:{
        type: String,
        required: true
    },
    username:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    }
})

studentSchema.pre('save', async function(next){
    const Student = this;

    if(!Student.isModified('password')) return next();
    
    try{
      const salt = await bcrypt.genSalt(10);

      const hashedPassword = await bcrypt.hash(Student.password, salt);

      Student.password = hashedPassword;

    }
    catch(err){
       throw err;
    }
})



studentSchema.methods.comparePassword = async function(StudentPassword){
    try{
      
        const isMatach = await bcrypt.compare(StudentPassword, this.password)
        return isMatach;

        
    }
    catch(err){
        throw err;
    }
}



const Student = mongoose.model('Students', studentSchema);

module.exports = Student;