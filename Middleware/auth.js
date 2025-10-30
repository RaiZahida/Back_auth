
// middleware

import { verifyToken } from "../Helper/jwt.js";

export const authMiddleware= async (req,res,next)=>{
    try{
const authHeader = req .headers.authorization;
const token = authHeader.split(" ")[1];
const user = await verifyToken(token)
console.log("Authenticated user:", user);
next();
    }
    catch(error){
        res.json("Authentication failed", error);
    }
}