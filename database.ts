
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sahara_loans');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    // Fix: Use throw instead of process.exit(1) to avoid compilation errors in environments 
    // where the Process type is restricted or process.exit is not defined.
    throw error;
  }
};

export default connectDB;
