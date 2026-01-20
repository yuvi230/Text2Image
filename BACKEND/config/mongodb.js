import mongoose from "mongoose";

const connectDB = async () => {
   try {
      await mongoose.connect(`${process.env.MONGODB}`);

      console.log("✅ MongoDB Connected");
   } catch (err) {
      console.error("❌ MongoDB connection error:", err.message);
      process.exit(1); // Stop the server if DB fails
   }
};

export default connectDB;
