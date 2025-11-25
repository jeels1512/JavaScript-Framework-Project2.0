import { response } from 'express';
import mongoose from 'mongoose';

 const connectDB = async()=>{
   await mongoose
        .connect(process.env.MONGO_URI)
        .then(()=>{
        console.log("Database is connected", mongoose.connection.host)
    })
        .catch((error)=>{
        console.log("Error:", error.message)
    })
 }

export default connectDB;   