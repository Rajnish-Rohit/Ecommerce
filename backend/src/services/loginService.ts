import User, { IUser } from "../models/userModel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

interface LoginResult {
    user: IUser;
    token: string;
}

const loginService = async (email: string, password: string): Promise<LoginResult> => {

    const user = await User.findOne({ email });

    if (!user) {
        throw new Error('User not found');
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        throw new Error('Invalid password');
    }

    const payload = {
        id: user._id,
        role: user.role
    };

    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET as string,
        {
            expiresIn: (process.env.JWT_EXPIRES_IN || '10m') as any
        }
    );

    return { user, token };
}

export default loginService;