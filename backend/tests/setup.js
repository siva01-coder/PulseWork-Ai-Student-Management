import mongoose from "mongoose";
import Student from "../model/student.js";

export const connectTestDB = async()=>{
    const mongoURI = process.env.MONGO_URI;
    if(!mongoURI){
        throw new Error("MONGO_URI is missing");
    }
    await mongoose.connect(mongoURI,{
        serverSelectionTimeoutMS: 10000
    }
    );
    console.log("Test database connected");
};
// clear test data
export const clearTestDB =async()=>{
    await Student.deleteMany({});
}

export const closeTestDB = async()=>{
    await mongoose.disconnect();
    console.log("Test database disconnected");
}