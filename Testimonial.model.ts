
import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    default: 'Valued Customer',
  },
  text: {
    type: String,
    required: [true, 'Content is required'],
    maxlength: [500, 'Testimonial too long'],
  },
  rating: {
    type: Number,
    default: 5,
    min: 1,
    max: 5,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);
