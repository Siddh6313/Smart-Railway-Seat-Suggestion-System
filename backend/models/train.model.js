import mongoose from 'mongoose';

const trainSchema = new mongoose.Schema({
  number: { type: String, required: true, unique: true }, // 12345
  name: { type: String, required: true },                 // Rajdhani Express
  route: [
    {
      stationCode: String,  // e.g., HWH
      arrival: String,      // e.g., "10:00"
      departure: String,    // e.g., "10:15"
      day: Number           // e.g., 1 (first day), 2 (next day)
    }
  ]
});

export default mongoose.model('Train', trainSchema);
