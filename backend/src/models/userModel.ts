import { Schema, model, Document } from "mongoose";

type userRole = 'admin' | 'user';

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: userRole;
    avatar?: string;
    createdAt: Date;
    updatedAt: Date;
};

const userSchema = new Schema<IUser>({
    name : {
        type : String,
        required : [true, 'Name is Required'],
        trim : true
    },
    email : {
        type : String,
        required : [true, 'Email is Required'],
        trim : true,
        unique : true,
        lowercase : true
    },
    password : {
        type : String,
        required : [true, 'Password is Required']
    },
    role : {
        type : String,
        enum : ['admin', 'user'],
        default : 'user'
    },
    avatar : {
        type : String,
        default : ''
    }
}, {
    timestamps : true
});

const User = model<IUser>('User', userSchema);

export default User;