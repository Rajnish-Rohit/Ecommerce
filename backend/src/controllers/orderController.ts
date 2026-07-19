import { Request, Response } from "express";
import { createOrderService, getUserOrdersService } from "../services/orderService";

// POST /api/v1/orders
const placeOrder = async (req: Request, res: Response): Promise<void> => {
    const { shippingAddress, items } = req.body;

    if (!shippingAddress || !shippingAddress.address || !shippingAddress.city) {
        res.status(400).json({ success: false, message: "Complete shipping address is required" });
        return;
    }

    try {
        const userId = req.user ? (req.user as any).id : null;
        const order = await createOrderService(userId, shippingAddress, items);

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            data: order
        });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// GET /api/v1/orders/my-orders
const getMyOrders = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = (req.user as any).id;
        const orders = await getUserOrdersService(userId);

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export {
    placeOrder,
    getMyOrders
}