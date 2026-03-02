import mongoose from "mongoose";

async function connectDB(){

    try {
        
    await mongoose.connect(process.env.DATABASE_KEY)
    console.log("Database Connected Successfully");

    } catch (error) {
    console.log(error)    
    }
    
}
export default connectDB