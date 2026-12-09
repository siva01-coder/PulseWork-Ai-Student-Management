
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

async function connectDB() {
    try {
        const mongoURI = process.env.MONGO_URI;

        if (!mongoURI) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        await mongoose.connect(mongoURI);

        console.log("MongoDB Atlas connected successfully");

        return mongoose.connection;

    } catch (error) {
        console.error("Database connection failed:", error.message);

        throw error;
    }
}

export default connectDB;
