import { Types } from "mongoose";
import Cart from "../models/cartModel";
import Order, { IOrder } from "../models/orderModel";
import Product from "../models/productModel";

const createOrderService = async (userId: string, shippingAddress: any): Promise<IOrder> => {
    // 1. Fetch user's cart
    const cart = await Cart.findOne({ user: new Types.ObjectId(userId) }).populate('items.product');
    if (!cart || cart.items.length === 0) {
        throw new Error("Your cart is empty");
    }

    let calculatedTotal = 0;
    const itemsToOrder = [];

    // 2. Map cart items, snapshot secure prices, and update inventory stock
    for (const item of cart.items) {
        const productInfo = item.product as any; 

        // Check stock availability
        if (productInfo.stock < item.quantity) {
            throw new Error(`Insufficient stock for item: ${productInfo.name}`);
        }

        // Deduct stock quantity in database
        productInfo.stock -= item.quantity;
        await productInfo.save();

        // Check if there's a running discount price, otherwise use standard price
        const finalPrice = productInfo.discountPrice && productInfo.discountPrice > 0 
            ? productInfo.discountPrice 
            : productInfo.price;

        calculatedTotal += finalPrice * item.quantity;

        itemsToOrder.push({
            product: productInfo._id,
            name: productInfo.name,
            price: finalPrice,
            quantity: item.quantity
        });
    }

    // 3. Generate the order document
    const newOrder = await Order.create({
        user: new Types.ObjectId(userId),
        orderItems: itemsToOrder,
        shippingAddress,
        totalPrice: calculatedTotal
    });

    // 4. Wipe the cart clear now that order is confirmed
    cart.items = [];
    await cart.save();

    return newOrder;
};

// Service to get a single user's historical orders
const getUserOrdersService = async (userId: string): Promise<IOrder[]> => {
    return await Order.find({ user: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
};



export {
    createOrderService,
    getUserOrdersService
}
