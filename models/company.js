import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({path: '.env.local'});

// defining schema
let userSchema= new mongoose.Schema({
    Name:{type:String /*not null */ },
    Language:String,
    Salary:Number,
    Experience:Number,
    isManager:Boolean
})
// compiling  the above Schema into Mongoose model
 export const company=mongoose.model("company",userSchema);
// to avoid multiple connections in devlopment enviroment 
let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}
export async function connectDB() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        cached.promise = mongoose.connect(process.env.MONGODB_URI, opts).then((mongoose) => {
            return mongoose;
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null;
        throw ("Error:"+e);
    }

    return cached.conn;
}