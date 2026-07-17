import { Router } from "express";
import { addToCartController, clearCartController, getCart, removeFromCartController } from "../controllers/cartController";
import { authMiddleware } from "../middlewares/authMiddleware";


const cartRoute = Router();

cartRoute.use(authMiddleware);

cartRoute.get("/", getCart);
cartRoute.post("/add", addToCartController);
cartRoute.delete("/remove/:productId", removeFromCartController);
cartRoute.delete("/clear", clearCartController);

export default cartRoute;
