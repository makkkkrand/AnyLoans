
import express from 'express';
import cors from 'cors';
import connectDB from './database';
import Contact from './Contact.model';

const app = express();

// Hostinger/Production: Trust proxy allows Express to work correctly behind load balancers/SSL
app.set('trust proxy', 1);

// Connect to MongoDB Cluster
connectDB().catch(err => {
  console.error("Critical: Database connection failed on startup.");
});

// Middleware
app.use(cors() as any);
app.use(express.json() as any);

// Server Health Check (Useful for monitoring)
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'active', timestamp: new Date() });
});

// Main Contact Route
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Please provide all fields' });
    }

    const contact = await Contact.create({ name, email, message });

    res.status(201).json({
      success: true,
      message: 'Inquiry received successfully',
      data: { id: contact._id }
    });
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});

/**
 * HOSTINGER DEPLOYMENT TIP:
 * Ensure your PORT is set in the Hostinger Node.js dashboard. 
 * Hostinger usually manages the port automatically.
 */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server ready on port ${PORT}`);
});
