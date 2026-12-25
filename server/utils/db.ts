require('dotenv').config();
import mongoose from "mongoose";

const dbUrl:string = process.env.DB_URL || "";

const connectDB = async () => {
   try {
      await mongoose.connect(dbUrl).then((data:any) => {
         console.log(`DB Connected Successfully with ${data.connection.host}`);
      });
   } catch (error) {
      console.log(error);
      setTimeout(connectDB, 3000);
   }
};

export default connectDB;