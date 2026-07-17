import { Request, Response } from "express";
import { addToCartService, clearCartService, getCartByUserId, removeFromCartService } from "../services/cartService";

const getCart = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = (req.user as any).id; // Extracted from verified JWT
        const cart = await getCartByUserId(userId);
        
        res.status(200).json({
            success: true,
            data: cart || { user: userId, items: [] } // Fallback empty structure
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const addToCartController = async (req : Request, res : Response) : Promise<void> => {
   const { productId, quantity, items } = req.body;
   const userId = (req.user as any).id;

   try {
       let updatedCart;

       if (Array.isArray(items) && items.length > 0) {
           // Process items array format
           for (const item of items) {
               const itemProdId = item.product || item.productId;
               const itemQty = item.quantity;
               if (!itemProdId || !itemQty) {
                   res.status(400).json({
                       success : false,
                       message : "Product Id and Quantity are required for all items in the array",
                   });
                   return;
               }
               updatedCart = await addToCartService(userId, itemProdId, itemQty);
           }
       } else {
           // Process direct productId and quantity format
           if (!productId || !quantity) {
               res.status(400).json({
                   success : false,
                   message : "Product Id and Quantity are required",
               });
               return;
           }
           updatedCart = await addToCartService(userId, productId, quantity);
       }

       res.status(200).json({
           success : true,
           message : 'Item(s) added to cart successfully',
           data : updatedCart
       });
   }
   catch(error: any){
    res.status(500).json({
        success : false,
        message : error.message || 'Internal server error'
    });
   }
}

const removeFromCartController = async (req: Request, res: Response): Promise<void> => {
    const { productId } = req.params;
    try {
        const userId = (req.user as any).id;
        const updatedCart = await removeFromCartService(userId, productId as string);
        
        res.status(200).json({
            success: true,
            message: 'Item removed from cart successfully',
            data: updatedCart
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const clearCartController = async (req : Request, res : Response) : Promise<void> => {
    try{
        const userId = (req.user as any).id;

        const updatedCart = await clearCartService(userId);

        res.status(200).json({
            success : true,
            message : "Cart cleared successfully",
            data : updatedCart
        });
    }
    catch(error: any){
        res.status(500).json({
            success : false,
            message : error.message || "Internal server error"
        });
    }
}


export {
    getCart,
    addToCartController,
    removeFromCartController,
    clearCartController
}