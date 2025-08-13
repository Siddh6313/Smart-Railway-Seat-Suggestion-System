import mongoose from 'mongoose';

const availabilitySchema = new mongoose.Schema({
  trainNumber: { type: String, required: true },
  from: { type: String, required: true },       // source station code
  to: { type: String, required: true },
  date: { type: String, required: true },       // format: YYYY-MM-DD
  class: { type: String, required: true },      // e.g., "SL", "3A"
  status: { type: String, required: true },     // e.g., "CNF", "WL 12"
  fare: { type: Number, required: true },
});

export default mongoose.model('Availability', availabilitySchema);
