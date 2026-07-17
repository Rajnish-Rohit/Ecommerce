import { Request, Response } from "express";
import signupService from "../services/signupService";

const signUpController = async (req: Request, res: Response): Promise<void> => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        res.status(400).json({
            success: false,
            message: 'All fields are required'
        });
        return;
    }

    try {
        // Create new user using the signup service
        const user = await signupService(name, email, password);

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: user
        });
    } catch (error: any) {
        if (error.message === 'User already exists') {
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

export default signUpController;