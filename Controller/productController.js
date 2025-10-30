import ProductMOdel from "../Model/ProductSchema.js";
export const getProduct= async (req,res)=>{
    try{
        const Products = await ProductMOdel.find();
    res.json(Products) 
    }
    catch(error){
        console.log("Error fetching products", error);
    }
   
}
export const createProduct = async (req,res)=>{
    try{
      const Product = req.body;
    const newProduct = new ProductMOdel(Product);
    await newProduct.save();
    res.json({
        message:"Product created successfully",
    })
    console.log(newProduct)   
    }
   catch(error){
    console.log("Error creating product", error);
   }
}
export  const updateProduct = async (req,res)=>{
    try{
         const id = req.params.id;
    const updatedData = req.body;
    const updatedProduct = await ProductMOdel.findByIdAndUpdate(id , updatedData , {new:true});
    res.json(updatedProduct); 
    }
  catch(error ){
    console.log("Error updating product", error);
  }
}
export const deleteProduct = async (req,res)=>{
    try{
const id = req.params.id;
const deletedProduct = await ProductMOdel.findByIdAndDelete(id);
console.log(deletedProduct)
    }
    catch(error){
        console.log("Error deleting User ", error )
    }
}