import { Router } from "express";
import { authMiddleware, authorizeAdmin } from "../middlewares/authMiddleware";
import { createProduct, getProducts, updateProduct, deleteProduct } from "../controllers/productcontroller";
import upload from "../middlewares/uploadMiddleware";
const productRoute = Router();

// Get All Products - PUBLIC
productRoute.get('/', getProducts)

// Create a Product - Admin Only
productRoute.post('/', authMiddleware, authorizeAdmin, upload.array('imageFiles', 5), createProduct);

// Update a Product - Admin Only
productRoute.put('/:id', authMiddleware, authorizeAdmin, upload.array('imageFiles', 5), updateProduct);

// Delete a Product - Admin Only
productRoute.delete('/:id', authMiddleware, authorizeAdmin, deleteProduct);

export default productRoute;