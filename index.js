import express from 'express';
import userRoute from './Router/userRoute.js';
import ProductRoute from "./Router/ProductRoute.js"
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());

// Mongo db connection
mongoose.connect(process.env.MONGO_URL,{
    useNewUrlParser:true,
    useUnifiedTopology:true,
}).then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.log("Error connecting to MongoDB", err);
});







// User Routes
app.use('/',userRoute)
app.use("/product",ProductRoute);

// Server Listening
app.listen(5000 ,()=>{
    console.log("Server is running on port 5000");
})