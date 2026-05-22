import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './Config/db.js';

// Load environment variables
dotenv.config();

// Connect to Database (non-blocking; cached for Vercel serverless)
connectDB().catch((err) => {
    console.error('Failed to connect to MongoDB on startup:', err.message);
});

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default app;

