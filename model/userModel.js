import mongoose from 'mongoose'

const User  = mongoose.Schema({
    userName:{
        type:String
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }

},{timeStamp:true})

const userSchema = mongoose.model("User",User)

export default userSchema