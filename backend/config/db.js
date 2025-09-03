import mongoose from "mongoose";

const connectDB = async () => {
  try {
   const db= await mongoose.connect(process.env.MONGO_URI);
   if(db){
     console.log("DB Connected");
   }
  } catch (err) {
    console.error("DB Connection Error:", err.message);
    process.exit(1);
  }
};

export default connectDB;
