import { Types } from "mongoose";
import Cart from "../models/cartModel";
import Order, { IOrder } from "../models/orderModel";
import Product from "../models/productModel";

const createOrderService = async (userId: string | null, shippingAddress: any, itemsFromRequest?: any[]): Promise<IOrder> => {
    let itemsToProcess = [];
    let cart = null;

    if (itemsFromRequest && itemsFromRequest.length > 0) {
        itemsToProcess = itemsFromRequest;
    } else {
        if (!userId) throw new Error("User ID is required if no items are provided.");
        // 1. Fetch user's cart
        cart = await Cart.findOne({ user: new Types.ObjectId(userId) }).populate('items.product');
        if (!cart || cart.items.length === 0) {
            throw new Error("Your cart is empty");
        }
        itemsToProcess = cart.items;
    }

    let calculatedTotal = 0;
    const itemsToOrder = [];

    // 2. Map cart items, snapshot secure prices, and update inventory stock
    for (const item of itemsToProcess) {
        let productInfo;
        if (itemsFromRequest && itemsFromRequest.length > 0) {
            productInfo = await Product.findById(item.product || item.id);
            if (!productInfo) throw new Error(`Product not found`);
        } else {
            productInfo = item.product as any; 
        }
        
        const qty = item.quantity || item.qty;

        // Check stock availability
        if (productInfo.stock < qty) {
            throw new Error(`Insufficient stock for item: ${productInfo.name}`);
        }

        // Deduct stock quantity in database
        productInfo.stock -= qty;
        await productInfo.save();

        // Check if there's a running discount price, otherwise use standard price
        const finalPrice = productInfo.discountPrice && productInfo.discountPrice > 0 
            ? productInfo.discountPrice 
            : productInfo.price;

        calculatedTotal += finalPrice * qty;

        itemsToOrder.push({
            product: productInfo._id,
            name: productInfo.name,
            price: finalPrice,
            quantity: qty
        });
    }

    // 3. Generate the order document
    const newOrder = await Order.create({
        user: userId ? new Types.ObjectId(userId) : undefined,
        orderItems: itemsToOrder,
        shippingAddress,
        totalPrice: calculatedTotal
    });

    // 4. Wipe the cart clear now that order is confirmed
    if (cart) {
        cart.items = [];
        await cart.save();
    }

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
