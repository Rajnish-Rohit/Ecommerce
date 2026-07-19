import { Request, Response } from "express";
import { createProductService, getAllProductsService, updateProductService, deleteProductService } from "../services/productService";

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
    // When using FormData, arrays might be sent as single strings if there's only one item, 
    // or we might need to parse JSON fields depending on how the frontend sends it.
    // For now, we assume simple string extraction.
    let {name, description, price, discountPrice, category, brand, stock, images, tags, specs} = req.body;

    // Handle stringified arrays from FormData
    if (typeof images === 'string') {
        try { images = JSON.parse(images); } catch { images = [images]; }
    }
    if (typeof tags === 'string') {
        try { tags = JSON.parse(tags); } catch { tags = [tags]; }
    }
    if (typeof specs === 'string') {
        try { specs = JSON.parse(specs); } catch { specs = {}; }
    }
    
    // Ensure images is an array
    let finalImages = Array.isArray(images) ? [...images] : (images ? [images] : []);

    // Extract Cloudinary URLs from uploaded files
    if (req.files && Array.isArray(req.files)) {
        const uploadedUrls = req.files.map((file: any) => file.path); // Cloudinary URL is in file.path
        finalImages = [...finalImages, ...uploadedUrls];
    }

    if(!name || !description || !price || !category || !brand || !stock){
        res.status(400).json({
            success : false,
            message : 'All fields are required'
        });
        return;
    }

    try{
        const payload = {
            name, description, price: Number(price), discountPrice: Number(discountPrice) || 0,
            category, brand, stock: Number(stock), images: finalImages, tags, specs
        };
        const product = await createProductService(payload as any);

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

const updateProduct = async (req : Request, res : Response) : Promise<void> => {
    const { id } = req.params;
    let {name, description, price, discountPrice, category, brand, stock, images, tags, specs} = req.body;

    // Handle stringified arrays from FormData
    if (typeof images === 'string') {
        try { images = JSON.parse(images); } catch { images = [images]; }
    }
    if (typeof tags === 'string') {
        try { tags = JSON.parse(tags); } catch { tags = [tags]; }
    }
    if (typeof specs === 'string') {
        try { specs = JSON.parse(specs); } catch { specs = {}; }
    }
    
    // Ensure images is an array
    let finalImages = Array.isArray(images) ? [...images] : (images ? [images] : []);

    // Extract Cloudinary URLs from uploaded files
    if (req.files && Array.isArray(req.files)) {
        const uploadedUrls = req.files.map((file: any) => file.path);
        finalImages = [...finalImages, ...uploadedUrls];
    }

    try{
        const payload = {
            ...(name && {name}),
            ...(description && {description}),
            ...(price && {price: Number(price)}),
            ...(discountPrice && {discountPrice: Number(discountPrice) || 0}),
            ...(category && {category}),
            ...(brand && {brand}),
            ...(stock && {stock: Number(stock)}),
            ...(finalImages.length > 0 && {images: finalImages}),
            ...(tags && {tags}),
            ...(specs && {specs})
        };

        const updatedProduct = await updateProductService(id as string, payload as any);
        if (!updatedProduct) {
            res.status(404).json({ success: false, message: 'Product not found' });
            return;
        }

        res.status(200).json({
            success : true,
            message : 'Product updated successfully',
            data : updatedProduct
        });
    }
    catch(error: any){
        res.status(500).json({
            success : false,
            message : error.message || 'Internal server error'
        });
    }
}

const deleteProduct = async (req : Request, res : Response) : Promise<void> => {
    const { id } = req.params;
    try {
        const deletedProduct = await deleteProductService(id as string);
        if (!deletedProduct) {
            res.status(404).json({ success: false, message: 'Product not found' });
            return;
        }

        res.status(200).json({
            success : true,
            message : 'Product deleted successfully',
            data : deletedProduct
        });
    } catch (error: any) {
        res.status(500).json({
            success : false,
            message : error.message || 'Internal server error'
        });
    }
}

export {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct
}