import express, { RequestHandler } from 'express';
import cors from 'cors';
import connectDB from './database';
import Contact from './Contact.model';

const app = express();

// Connect to Database
connectDB();

// Middleware
// Fixed: Using 'any' cast to resolve type mismatch between middleware functions and app.use overloads.
// This bypasses issues where RequestHandler types are incorrectly matched against PathParams in certain environments.
app.use(cors() as any);
app.use(express.json() as any);

// Routes
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Please provide all fields' });
    }

    const contact = await Contact.create({ name, email, message });

    res.status(201).json({
      success: true,
      data: contact
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});