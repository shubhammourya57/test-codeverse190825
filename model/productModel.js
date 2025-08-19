import mongoose from 'mongoose'

const Product  = mongoose.Schema({
    productName:{
        type:String
    },
    price:{
        type:Number,
        required:true
    },
    stock:{
        type:Number,
    },
    
    images:{
        type:Array,
    },
    category:{
        type:String,
    }
},{timeStamp:true})

const productSchema = mongoose.model("Product",Product)

export default productSchema