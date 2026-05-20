import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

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

// Import Routers
import bannerRouter from './Routes/BannerRouter.js';
import categoryRouter from './Routes/CategoryRouter.js';
import productRouter from './Routes/ProductRouter.js';

// Use Routers
app.use('/api/banners', bannerRouter);

app.use('/api/categories', categoryRouter);

app.use('/api/products', productRouter);

export default app;
