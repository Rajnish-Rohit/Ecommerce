import { Request, Response } from "express";
import { createProductService, getAllProductsService } from "../services/productService";

const getProducts = async (req : Request, res : Response) : Promise<void> => {
    try{
        const products = await getAllProductsService();
        res.status(200).json({
            success : true,
            message : 'Products fetched successfully',
            data : products
        });
    }
    catch(error: any){
        res.status(500).json({
            success : false,
            message : error.message || 'Internal server error'
        });
    }
}

const createProduct = async (req : Request, res : Response) : Promise<void> => {
    const {name, description, price, discountPrice, category, brand, stock, images, tags} = req.body;

    if(!name || !description || !price || !category || !brand || !stock){
        res.status(400).json({
            success : false,
            message : 'All fields are required'
        });
        return;
    }

    try{
        const product = await createProductService(req.body);

        res.status(201).json({
            success : true,
            message : 'Product created successfully',
            data : product
        });
    }
    catch(error: any){
        res.status(500).json({
            success : false,
            message : error.message || 'Internal server error'
        });
    }
}

export {
    getProducts,
    createProduct
}