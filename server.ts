
import express from 'express';
import cors from 'cors';
import webpush from 'web-push';
import multer from 'multer';
import connectDB from './database';
import Contact from './Contact.model';
import LoanApplication from './LoanApplication.model';
import Admin from './Admin.model';
import Staff from './Staff.model';
import AuditLog from './AuditLog.model';
import PushSubscription from './PushSubscription.model';
import Testimonial from './Testimonial.model';

const app = express();

const upload = multer({ 
  limits: { fileSize: 5 * 1024 * 1024 },
  storage: multer.memoryBuffer()
});

const publicVapidKey = 'BJthRQ5mrd6L7pS3dVVpt2S3m-X_8vjY9vjX-vjY9vjX-vjY9vjX-vjY9vjX-vjY9vjX-vjY9vjX-vjY9vjX-vjY9vjX-vjY9vjX-vjY9vjX-vjY9vjX-vjY9vjX';
const privateVapidKey = 'placeholder-private-key-should-be-generated-and-kept-secure';

try {
  webpush.setVapidDetails(
    'mailto:support@anyloans.com',
    process.env.VAPID_PUBLIC_KEY || publicVapidKey,
    process.env.VAPID_PRIVATE_KEY || privateVapidKey
  );
} catch (e: any) {
  console.warn('WebPush setup failed.', e.message);
}

app.set('trust proxy', 1);

connectDB().then(async () => {
  const adminCount = await Admin.countDocuments();
  if (adminCount === 0) {
    await Admin.create({ username: 'admin', password: 'admin123' });
  }
}).catch(err => {
  console.error("Critical: Database connection failed.");
});

app.use(cors() as any);
app.use(express.json() as any);

const uploadToGoogleDrive = async (file: any): Promise<string> => {
  console.log(`[DRIVE] Simulating upload of ${file.originalname} (${file.size} bytes)`);
  return `https://drive.google.com/file/d/MOCK_ID_${Math.random().toString(36).substr(2, 9)}/view?usp=sharing`;
};

const createAuditLog = async (admin: string, action: string, targetType: string, targetId: any, details?: string) => {
  try {
    await AuditLog.create({ admin, action, targetType, targetId, details });
  } catch (e) {
    console.error('Audit Log failed:', e);
  }
};

const sendPushNotification = async (email: string, title: string, body: string) => {
  try {
    const subscriptions = await (PushSubscription as any).find({ email: email.toLowerCase() });
    for (const sub of subscriptions) {
      try {
        await webpush.sendNotification(sub.subscription, JSON.stringify({ title, body }));
      } catch (error: any) {
        if (error.statusCode === 404 || error.statusCode === 410) {
          await (PushSubscription as any).findByIdAndDelete(sub._id);
        }
      }
    }
  } catch (e) {
    console.error('Failed to send push notification:', e);
  }
};

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'active', timestamp: new Date() });
});

app.get('/api/testimonials', async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: testimonials });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Fetch failed' });
  }
});

app.get('/api/notifications/vapid-public-key', (req, res) => {
  res.status(200).json({ publicKey: process.env.VAPID_PUBLIC_KEY || publicVapidKey });
});

app.post('/api/notifications/subscribe', async (req, res) => {
  try {
    const { email, subscription } = req.body;
    await (PushSubscription as any).findOneAndUpdate(
      { 'subscription.endpoint': subscription.endpoint },
      { email: email.toLowerCase(), subscription },
      { upsert: true, new: true }
    );
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Subscription failed' });
  }
});

app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username, password } as any);
    if (admin) {
      res.status(200).json({ success: true, token: 'simulated-token', user: { username: admin.username } });
    } else {
      res.status(401).json({ success: false, error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: 'Login failed' });
  }
});

app.get('/api/admin/staff', async (req, res) => {
  try {
    const staff = await Staff.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: staff });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Fetch failed' });
  }
});

app.post('/api/admin/staff', async (req, res) => {
  try {
    const staff = await Staff.create({ ...req.body, status: 'Pending Approval' });
    await createAuditLog('admin', 'Created Staff Member', 'Staff', staff._id, `Name: ${staff.name}`);
    res.status(201).json({ success: true, data: staff });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

app.patch('/api/admin/staff/:id', async (req, res) => {
  try {
    const staff: any = await (Staff as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!staff) return res.status(404).json({ success: false, error: 'Not found' });
    await createAuditLog('admin', 'Updated Staff', 'Staff', staff._id, `Email: ${staff.email}`);
    res.status(200).json({ success: true, data: staff });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Update failed' });
  }
});

app.delete('/api/admin/staff/:id', async (req, res) => {
  try {
    const StaffModel: any = Staff;
    await StaffModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Delete failed' });
  }
});

app.post('/api/apply', upload.single('document'), async (req, res) => {
  try {
    let attachmentUrl = '';
    if ((req as any).file) {
      attachmentUrl = await uploadToGoogleDrive((req as any).file);
    }

    const application = await LoanApplication.create({
      ...req.body,
      attachmentUrl
    });

    res.status(201).json({ success: true, data: application });
  } catch (error: any) {
    res.status(400).json({ success: false, error: error.message });
  }
});

app.patch('/api/admin/application/:id', async (req, res) => {
  try {
    const application: any = await (LoanApplication as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!application) return res.status(404).json({ success: false, error: 'Not found' });
    
    if (req.body.status) {
      await createAuditLog('admin', `Set Status to ${req.body.status}`, 'Loan', application._id, `Applicant: ${application.name}`);
      await sendPushNotification(
        application.email || 'customer@anyloans.com',
        'Loan Application Update',
        `Dear ${application.name}, your ${application.loanType} application has been ${req.body.status}.`
      );
    }
    
    res.status(200).json({ success: true, data: application });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Update failed' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed' });
  }
});

app.patch('/api/admin/contact/:id', async (req, res) => {
  try {
    const contact: any = await (Contact as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Update failed' });
  }
});

app.get('/api/admin/data', async (req, res) => {
  try {
    const applications = await LoanApplication.find().sort({ appliedAt: -1 });
    const contacts = await Contact.find().sort({ createdAt: -1 });
    const staff = await Staff.find().sort({ createdAt: -1 });
    const auditLogs = await AuditLog.find().sort({ timestamp: -1 }).limit(100);
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: { applications, contacts, staff, auditLogs, testimonials } });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Fetch failed' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server ready on port ${PORT}`));
