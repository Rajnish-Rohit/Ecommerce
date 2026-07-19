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

// Service to Update Product
const updateProductService = async (id: string, productData: Partial<IProduct>): Promise<IProduct | null> => {
    const updatedProduct = await Product.findByIdAndUpdate(id, productData, { returnDocument: 'after' });
    return updatedProduct;
};

// Service to Delete Product
const deleteProductService = async (id: string): Promise<IProduct | null> => {
    const deletedProduct = await Product.findByIdAndDelete(id);
    return deletedProduct;
};

export {
    getAllProductsService,
    createProductService,
    updateProductService,
    deleteProductService
}