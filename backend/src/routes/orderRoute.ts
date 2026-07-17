import { Router } from "express";
import { placeOrder, getMyOrders } from "../controllers/orderController";
import { authMiddleware } from "../middlewares/authMiddleware";

const orderRoute = Router();

// Protect all checkout mechanics
orderRoute.use(authMiddleware);

orderRoute.post("/", placeOrder);
orderRoute.get("/my-orders", getMyOrders);

export default orderRoute;