import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import UserModel from '../Model/userSchema.js';
dotenv.config()
const SECRET_KEY = process.env.SECRET_KEY


export const generateToken = async (userId)=>{
try{
const token = jwt.sign(
   { id: userId},
    SECRET_KEY ,
    {expiresIn : '1h'}
);
return token;
}
catch(error){
    console.error("Error generating token:", error);
    res.status(500).json({ message: "Internal server error" });
}
}

export const verifyToken = async (token) =>
{
    try{
const decode = jwt.verify(token, SECRET_KEY);
const user= await UserModel.findById(
    decode.id
)
return user;
    }
    catch(error){
        console.log("Error verifying token:", error);
    }
}

