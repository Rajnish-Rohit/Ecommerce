import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import connectDB from './config/dbConfig';
import router from './routes/authRoute';
import productRoute from './routes/productRoute';
import cartRoute from './routes/cartRoute';
import orderRoute from './routes/orderRoute';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use('/api/v1/auth', router);
app.use('/api/v1/products', productRoute);
app.use('/api/v1/cart', cartRoute);
app.use('/api/v1/orders', orderRoute);

app.get('/',(req, res) =>{
    res.json({
        message : "welcome"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})