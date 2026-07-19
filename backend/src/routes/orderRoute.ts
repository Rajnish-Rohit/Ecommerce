import { Router } from "express";
import { placeOrder, getMyOrders } from "../controllers/orderController";
import { authMiddleware } from "../middlewares/authMiddleware";

const orderRoute = Router();

orderRoute.post("/", placeOrder);
orderRoute.get("/my-orders", authMiddleware, getMyOrders);

export default orderRoute;