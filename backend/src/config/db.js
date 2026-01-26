import mongoose from "mongoose"
import dotenv from 'dotenv'

dotenv.config();

export const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        .then(console.log("Database Connected Successfully!"));
    } catch (error) {
        console.log('Error connecting to database');
    }
}