import  express from "express";
import { authMiddleware } from "../Middleware/auth.js";
import {getUser , createUser, updateUser , deleteUser ,LoginUser} from "../Controller/userController.js";
const router = express.Router();

router.get("/get",authMiddleware,getUser)
router.post('/create', createUser)
router.patch('/update/:id', updateUser)
router.delete('/delete/:id', deleteUser)
router.post('/login', LoginUser)
export default router;
