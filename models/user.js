const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");//it will create automatically user and password fields and adds hashing and salting

const userSchema = new Schema({
    email:{
        type:String,
        require:true
    }
});

userSchema.plugin(passportLocalMongoose);//we have to write this line to create automatically

module.exports = mongoose.model("User",userSchema);