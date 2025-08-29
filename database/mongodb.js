import mongoose from 'mongoose';
import { DB_URI, NODE_ENV} from "../config/env.js";

if(!DB_URI) {
    throw new Error("MongoDB URI doesn't exist");
}

const connectDatabase = async () => {
    try {
        await mongoose.connect(DB_URI);
      console.log(`MongoDB Connected ${NODE_ENV }`);
    }
    catch(e) {
        console.error(e);
        process.exit(1);
    }
}

export default connectDatabase