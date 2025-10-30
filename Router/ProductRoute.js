import express from 'express';
import { getProduct , createProduct , updateProduct , deleteProduct} from "../Controller/productController.js"
import { authMiddleware } from '../Middleware/auth.js';
const router = express.Router();
router.get("/get",authMiddleware ,getProduct)
router.post("/create",authMiddleware,createProduct)
router.patch("/update/:id" ,authMiddleware ,updateProduct )
router.delete("/delete/:id" , authMiddleware ,deleteProduct)

export default router;