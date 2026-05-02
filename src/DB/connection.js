import mongoose from "mongoose";
import { DB_URI } from "../../config/config.service.js";

const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("Connected to MongoDB Successfully");
        });
        mongoose.connect(DB_URI , {
            serverSelectionTimeoutMS: 5000,
        });
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
};

export default connectDB;