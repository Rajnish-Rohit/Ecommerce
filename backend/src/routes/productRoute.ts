import { Router } from "express";
import { authMiddleware, authorizeAdmin } from "../middlewares/authMiddleware";
import { createProduct, getProducts } from "../controllers/productcontroller";
const productRoute = Router();

// Get All Products - PUBLIC
productRoute.get('/', getProducts)

// Create a Product - Admin Only
productRoute.post('/', authMiddleware, authorizeAdmin, createProduct);

export default productRoute;