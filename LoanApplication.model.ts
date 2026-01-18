
import mongoose from 'mongoose';

const LoanApplicationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
  },
  salary: {
    type: Number,
    required: [true, 'Monthly salary is required'],
  },
  requestedAmount: {
    type: Number,
    required: [true, 'Loan amount is required'],
  },
  pan: {
    type: String,
    required: [true, 'PAN number is required'],
    match: [/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Please provide a valid PAN number'],
  },
  aadhar: {
    type: String,
    required: [true, 'Aadhar number is required'],
    match: [/^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/, 'Please provide a valid 12-digit Aadhar number'],
  },
  loanType: {
    type: String,
    required: true,
  },
  attachmentUrl: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending',
  },
  notes: {
    type: String,
    default: '',
    trim: true,
  },
  appliedAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.LoanApplication || mongoose.model('LoanApplication', LoanApplicationSchema);
