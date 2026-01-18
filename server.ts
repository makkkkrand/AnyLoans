import express from 'express';
import cors from 'cors';
import connectDB from './database';
import Contact from './Contact.model';
import LoanApplication from './LoanApplication.model';
import Admin from './Admin.model';

const app = express();

// Hostinger/Production: Trust proxy allows Express to work correctly behind load balancers/SSL
app.set('trust proxy', 1);

// Connect to MongoDB Cluster
connectDB().then(async () => {
  // Seed default admin if none exists
  const adminCount = await Admin.countDocuments();
  if (adminCount === 0) {
    console.log('Seeding default admin account...');
    await Admin.create({
      username: 'admin',
      password: 'admin123'
    });
    console.log('Default admin created: admin / admin123');
  }
}).catch(err => {
  console.error("Critical: Database connection failed on startup.");
});

// Middleware
app.use(cors() as any);
app.use(express.json() as any);

// Server Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'active', timestamp: new Date() });
});

// Admin Login Route
app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    // Fix: Cast filter object to any to resolve TypeScript mismatch with Mongoose Query type inference
    const admin = await Admin.findOne({ username, password } as any);
    
    if (admin) {
      res.status(200).json({ 
        success: true, 
        token: 'simulated-jwt-token-' + admin._id,
        user: { username: admin.username } 
      });
    } else {
      res.status(401).json({ success: false, error: 'Invalid username or password' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: 'Login failed' });
  }
});

// Main Contact/Enquiry Route
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message, subject } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Please provide all fields' });
    }
    const contact = await Contact.create({ name, email, message, subject: subject || 'Enquiry' });
    res.status(201).json({ success: true, message: 'Inquiry received', data: { id: contact._id } });
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});

// Loan Application Route
app.post('/api/apply', async (req, res) => {
  try {
    const application = await LoanApplication.create(req.body);
    res.status(201).json({ success: true, message: 'Application submitted successfully', data: application });
  } catch (error: any) {
    console.error('Application Error:', error);
    res.status(400).json({ success: false, error: error.message || 'Validation failed' });
  }
});

// Admin Update Loan Status
app.patch('/api/admin/application/:id', async (req, res) => {
  try {
    const { status } = req.body;
    // Fix: Cast options object to any to resolve Mongoose findByIdAndUpdate overload selection issues in TypeScript
    const application = await LoanApplication.findByIdAndUpdate(req.params.id, { status }, { new: true } as any);
    if (!application) return res.status(404).json({ success: false, error: 'Application not found' });
    res.status(200).json({ success: true, data: application });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Update failed' });
  }
});

// Admin Dashboard Data Route
app.get('/api/admin/data', async (req, res) => {
  try {
    const applications = await LoanApplication.find().sort({ appliedAt: -1 });
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: { applications, contacts } });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch admin data' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server ready on port ${PORT}`);
});
