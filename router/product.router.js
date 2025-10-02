import { Router } from "express";
import productController from "../controller/product.controller.js";

const router = Router()

router.get("/", productController.getAllProducts)

router.get("/detail/:id", productController.getProduct)

router.get("/modify/:id", productController.getUpdateProduct)
router.post("/modify/:id", productController.postUpdateProduct)

router.get("/delete/:id", productController.postDeleteProduct)

router.get("/add", productController.getAddProduct)
router.post("/add", productController.postAddProduct)

export default router