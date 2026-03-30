const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy
const Student  = require('./models/studentSc');

passport.use(new LocalStrategy(async (UserName, password, done)=>{
    try{
     const userStudent = await Student.findOne({username: UserName});

     if(!userStudent){
        return done(null, false, {
            message: "incorrect username"
        });
     }

     const isPasswordMatch = await userStudent.comparePassword(password);

     if(isPasswordMatch){
        return done(null, userStudent);
     }
     else{
        return done(null, false, {
            message: "incorrect password"
        })
     }

    }
    catch(err){
      return done(err);
    }
}))

module.exports = passport