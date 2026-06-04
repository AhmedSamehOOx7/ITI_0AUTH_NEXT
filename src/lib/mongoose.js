import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/next_app";

if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => mongoose);
    }

    try {
        cached.conn = await cached.promise;
        const dbName = mongoose.connection?.name || (cached.conn && cached.conn.connection && cached.conn.connection.name) || 'unknown';
        console.log(`MongoDB connected to database: ${dbName}`);
        console.log(`MongoDB host: ${mongoose.connection?.host || 'unknown'}`);
        return cached.conn;
    } catch (err) {
        console.error('MongoDB connection error:', err);
        throw err;
    }
}

export default dbConnect;
