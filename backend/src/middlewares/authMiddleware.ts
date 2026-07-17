import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {

        // 1. Get the Token From Cookies
        const token = req.cookies.token;
        if (!token) {
            res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
            return;
        }

        // 2. Verify the Token
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET as string);

        // 3. Attach User to Payload Data
        req.user = decodedToken as { userId: string, role: string };

        // 4. Move to the next Controller
        next();
    }
    catch (error: any) {
        if(error.name === 'TokenExpiredError'){
            res.status(401).json({
                success : false,
                message : "Token expired or Invalid"
            });
            return;
        }

        res.status(500).json({
            success : false,
            message : error.message || "Internal server error"
        });
    }
}

export const authorizeAdmin = (req: Request, res: Response, next: NextFunction): void => {
    if(req.user?.role !== 'admin'){
        res.status(403).json({
            success : false,
            message : "Access denied : Admins Only"
        });
        return;
    }
    next();
}