import mongoose from 'mongoose'

const connectDB =async()=>{
    try {
       await mongoose.connect('mongodb://127.0.0.1/codeverse');
       console.log("db is connected") 
    } catch (error) {
      console.log("db not connected")  
    }
}

export default connectDB