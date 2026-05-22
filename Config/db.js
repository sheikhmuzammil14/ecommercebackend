import mongoose from 'mongoose';

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
    if (!process.env.DATABASE) {
        console.error('Error: DATABASE environment variable is not set');
        return null;
    }

    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(process.env.DATABASE, { bufferCommands: false })
            .then((mongooseInstance) => {
                console.log(`MongoDB Connected: ${mongooseInstance.connection.host}`);
                return mongooseInstance;
            })
            .catch((error) => {
                cached.promise = null;
                console.error(`MongoDB connection error: ${error.message}`);
                throw error;
            });
    }

    try {
        cached.conn = await cached.promise;
    } catch (error) {
        cached.conn = null;
        return null;
    }

    return cached.conn;
};

export default connectDB;
