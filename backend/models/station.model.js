import mongoose from "mongoose";

const stationSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true }, // e.g., HWH
  name: { type: String, required: true },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true }, // [longitude, latitude]
  },
});

stationSchema.index({ location: "2dsphere" });

export default mongoose.model("Station", stationSchema);
