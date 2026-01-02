import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || ""
const connectDB = async () => {
    try {
       await mongoose.connect(MONGODB_URI)
       console.log("MongoDB connected")
    } catch (error) {
        console.log("Failed to connect to MongoDB")
        process.exit(1)        
    }
}

const disconnectDB = async () => {
    try {
        await mongoose.disconnect();
        console.log("MongoDB disconnected successfully.")
    } catch (error) {
        console.log("MonogoDB disconnection failed.")
    }
}

export {connectDB, disconnectDB}