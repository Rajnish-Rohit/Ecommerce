import { Request, Response } from "express";
import loginService from "../services/loginService";

const loginController = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400).json({
            success: false,
            message: 'All fields are required'
        });
        return;
    }

    try {
        const { user, token } = await loginService(email, password);

        const userWithoutPassword = user.toObject();
        delete userWithoutPassword.password;

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            // maxAge: 24 * 60 * 60 * 1000,
            maxAge : 10 * 60 * 1000,
            sameSite: 'strict'
        });

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: userWithoutPassword,
            token
        });
    }
    catch (error: any) {
        if (error.message === 'User not found') {
            res.status(400).json({
                success: false,
                message: error.message
            });
            return;
        }

        res.status(500).json({
            success: false,
            message: error.message || 'Internal server error'
        });
    }
}

export default loginController;