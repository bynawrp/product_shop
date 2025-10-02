import { Router } from "express";
import userRouter from "./user.router.js";
import productRouter from "./product.router.js";

const router = Router()

router.use(userRouter)
router.use(productRouter)

export default router