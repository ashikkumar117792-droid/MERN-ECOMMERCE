import mongoose from "mongoose";

const connectDB = async() => {
     try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDb connected successfully");
        console.log("Host:", mongoose.connection.host);
        console.log("Database:", mongoose.connection.name);
     }
     catch (error){
        console.error(`Error: ${error.message}`);
     }
};


export default connectDB;