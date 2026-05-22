import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './Config/db.js';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan('dev'));

// Default Route
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Ensure DB is connected before API routes (important on Vercel cold starts)
app.use('/api', async (req, res, next) => {
    const conn = await connectDB();
    if (!conn) {
        return res.status(503).json({
            message: 'Database unavailable. Check DATABASE env variable in Vercel.',
        });
    }
    next();
});

// Import Routers
import bannerRouter from './Routes/BannerRouter.js';
import categoryRouter from './Routes/CategoryRouter.js';
import productRouter from './Routes/ProductRouter.js';

// Use Routers
app.use('/api/banners', bannerRouter);

app.use('/api/categories', categoryRouter);

app.use('/api/products', productRouter);

export default app;
