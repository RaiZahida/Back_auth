import { generateToken } from "../Helper/jwt.js";
import UserModel from "../Model/userSchema.js";
import bcrypt from "bcrypt"
export const getUser = async(req, res) => {
    try{
     const Users = await UserModel.find();
res.json(Users);  
    }
catch(error){
    console.log("Error fetching users", error);
}
}

export const createUser = async (req,res) =>{
    try{
       const {name, email, password , phone } = req.body;
  const   hashedPassword= await bcrypt.hash(password , 10)
    const users =  new UserModel({
        name,
         email, 
         password : hashedPassword,
          phone
    })
   await  users.save();  
   res.json("User created successfully");
    }
   catch(error){
res.json("Error creating user", error);
   }
   
}

export const updateUser = async (req,res) =>{
    try{
      const id  = req.params.id;
    const updatedData = req.body;
    const updatedUser = await UserModel.findByIdAndUpdate(id, updatedData, {new:true});
    res.json(updatedUser);  
    }
    catch(error){
        console.log("Error updating user", error);
    }
}

export const deleteUser = async (req,res) =>{
    try{
const id = req.params.id;
const deletedUser = await UserModel.findByIdAndDelete(id);
res.json({
    message:"data deleted successfuly" , deletedUser
})
    }
    catch(error){
        console.log("Error deleting user", error);  
        res.json("Error deleting user", error);
    }
}

export const LoginUser = async(req,res) =>{
    try{
     const {email , password} = req.body; 
     const existingUser = await UserModel.findOne({email})
     if(!existingUser){
        return res.status(404).json({message : "User not found"})
     }
     const isMatch = await bcrypt.compare(password , existingUser.password)
     if(!isMatch){
        console.log("Invalid Password ");
      return  res.json({
            message:"Invalid Password "
        })
     }
    const token = await generateToken(existingUser._id)
     res.json( token)  
    }
    catch(error){
console.log("Error logging in user", error);
    }
}

