
import mongoose from 'mongoose';

const StaffSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Staff name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  role: {
    type: String,
    enum: ['Loan Officer', 'Support Agent', 'Manager'],
    default: 'Loan Officer',
  },
  status: {
    type: String,
    enum: ['Pending Approval', 'Active', 'Suspended'],
    default: 'Pending Approval',
  },
  statusChangedAt: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Staff || mongoose.model('Staff', StaffSchema);
