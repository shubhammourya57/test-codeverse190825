import UserSchema from '../model/userModel.js'
import bcrypt from 'bcryptjs'
import dotenv, { config } from 'dotenv'
import userSchema from '../model/userModel.js'
dotenv.config()
import jwt from 'jsonwebtoken';

export const register = async (req, res, next) => {
    try {
        const { userName, email, password } = req.body
        if (!userName || !email || !password) {
            return res.status(400).json({ message: "plz fill all required filed" })
        }

        const userMatch = await userSchema.findOne({ email })

        if (userMatch) {
            return res.status(400).json({ message: "user already exisit" })
        }

        const salt = bcrypt.genSaltSync(10);
        const hashPassword = bcrypt.hashSync(password, salt);

        const userData = await UserSchema.create({
            userName,
            password: hashPassword,
            email
        })
const payload = userData._id
      

let token = jwt.sign({ id:userData._id }, process.env.JWT_SECRET_KEY, {
   expiresIn: "1h",
});
        return res.status(200).json({ userData, token })

    } catch (error) {
        console.error(error)
    }
}