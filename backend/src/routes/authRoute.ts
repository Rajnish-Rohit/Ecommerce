import { Router, Request, Response } from "express";
import signUpController from "../controllers/signUpController";
import loginController from "../controllers/loginController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post('/signup', signUpController);
router.post('/login', loginController);

// Get the User Profile Data
router.get('/profile', authMiddleware, (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'User profile fetched successfully',
        data: req.user
    });
});

export default router;