import Product, { IProduct } from "../models/productModel";

// Service to Get All Products
const getAllProductsService = async (): Promise<IProduct[]> => {
    const allProducts = await Product.find({});
    return allProducts;
};

// Service to Create Product
const createProductService = async (productData: Partial<IProduct>): Promise<IProduct> => {
    const newProduct = await Product.create(productData);
    return newProduct;
};

export {
    getAllProductsService,
    createProductService
}