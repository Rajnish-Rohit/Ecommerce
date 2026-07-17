import { Types } from "mongoose";
import Cart, { ICart } from "../models/cartModel";

const getCartByUserId = async (userId: string): Promise<ICart | null> => {
    return await Cart.findOne({ user: new Types.ObjectId(userId) }).populate('items.product', 'name price');
};

const addToCartService = async (userId: string, productId: string, quantity: number): Promise<ICart> => {
    let cart = await Cart.findOne({ user: new Types.ObjectId(userId) });
    
    if (!cart) {
        cart = await Cart.create({ user: new Types.ObjectId(userId), items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

    if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
    } else {
        // cast productId to Types.ObjectId
        cart.items.push({ product: new Types.ObjectId(productId), quantity });
    }

    await cart.save();
    return cart;
};

const removeFromCartService = async (userId: string, productId: string): Promise<ICart | null> => {
    const updatedCart = await Cart.findOneAndUpdate(
        { user: new Types.ObjectId(userId) },
        { $pull: { items: { product: new Types.ObjectId(productId) } } as any },
        { new: true }
    ).populate('items.product').exec();

    return updatedCart as ICart | null;
};

const clearCartService = async (userId: string): Promise<ICart | null> => {
    const updatedCart = await Cart.findOneAndUpdate(
        { user: new Types.ObjectId(userId) },
        { $set: { items: [] } },
        { new: true }
    ).populate('items.product').exec();

    return updatedCart as ICart | null;
};

export {
    getCartByUserId,
    addToCartService,
    removeFromCartService,
    clearCartService
}