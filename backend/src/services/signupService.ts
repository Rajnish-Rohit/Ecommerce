import User, { IUser } from '../models/userModel';
import bcrypt from 'bcryptjs';

const signupService = async (name: string, email: string, password: string): Promise<IUser> => {
    
    // 1. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error('User already exists');
    }

    // 2. Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create the user
    const newUser = await User.create({
        name,
        email,
        password: hashedPassword
    });

    return newUser;
};

export default signupService;