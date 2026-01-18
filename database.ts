
import mongoose from 'mongoose';

/**
 * DATABASE INTEGRATION:
 * On Hostinger, set the environment variable MONGODB_URI in your Node.js dashboard.
 * Format: mongodb+srv://<username>:<password>@cluster.mongodb.net/sahara_loans?retryWrites=true&w=majority
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/sahara_loans';
  
  try {
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    // In production, we throw to let the process manager (like PM2 on Hostinger) handle the restart
    throw error;
  }
};

export default connectDB;
