import { Schema, model, Document } from "mongoose";

export interface IProduct extends Document {
    name: string;
    description: string;
    price: number;
    discountPrice?: number; // Optional field for sales
    category: string;
    brand: string;
    stock: number;
    images: string[];
    ratings: number;
    numReviews: number;
    tags: string[];
    isFeatured: boolean;
    specs?: Record<string, string>;
    createdAt: Date;
    updatedAt: Date;
}

const productSchema = new Schema<IProduct>({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Product description is required']
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Price cannot be negative']
    },
    discountPrice: {
        type: Number,
        default: 0,
        validate: {
            // Custom validator: discount price must be lower than original price
            validator: function(this: any, value: number) {
                return value <= this.price;
            },
            message: 'Discount price ({VALUE}) must be lower than or equal to the original price'
        }
    },
    category: {
        type: String,
        required: [true, 'Product category is required'],
        lowercase: true,
        trim: true
    },
    brand: {
        type: String,
        required: [true, 'Brand name is required'],
        trim: true
    },
    stock: {
        type: Number,
        required: [true, 'Product stock quantity is required'],
        min: [0, 'Stock cannot be negative'],
        default: 0
    },
    images: {
        type: [String],
        default: []
    },
    ratings: {
        type: Number,
        default: 0,
        min: [0, 'Rating cannot be less than 0'],
        max: [5, 'Rating cannot be more than 5']
    },
    numReviews: {
        type: Number,
        default: 0
    },
    tags: {
        type: [String],
        default: []
    },
    isFeatured: {
        type: Boolean,
        default: false
    },
    specs: {
        type: Schema.Types.Mixed,
        default: {}
    }
}, {
    timestamps: true
});

const Product = model<IProduct>('Product', productSchema);

export default Product;