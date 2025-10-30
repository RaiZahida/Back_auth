import mongoose from "mongoose"
const ProductSchema = new mongoose.Schema(
    {
        name:{
            type : String,
            required : true
        },
        price :{
            type : Number,
            required : true
        },
        description:{
            type: String 
        },
        Category :{
            type : String 
        }
    })
    const ProductMOdel = mongoose.model("products",ProductSchema)
    export default ProductMOdel;