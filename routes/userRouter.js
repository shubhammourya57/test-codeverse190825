import express from 'express';
const userRouter = express.Router()
import {register} from '../controller/userController.js'
userRouter.post('/register',register)

export default userRouter
