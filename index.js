import express, { urlencoded } from 'express'
import mongoose  from 'mongoose'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import userRouter from './routes/userRouter.js'
import productRouter from './routes/productRouter.js'
import connectDB from './config/db.js'
dotenv.config()
const PORT = process.env.PORT
connectDB()
const app = express()
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParser())

app.use('/api/users',userRouter)

app.use('/api/products',productRouter)
// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

app.listen(8080,()=>{
console.log(`server lisning on port :${8080}` )
})