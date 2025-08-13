import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import suggestionRoutes from "./routes/suggestion.routes.js";
// (Optional) Uncomment others as needed:
// import trainRoutes from "./routes/train.routes.js";
// import stationRoutes from "./routes/station.routes.js";
// import availabilityRoutes from "./routes/availability.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/api/suggestion", suggestionRoutes);
// app.use("/api/train", trainRoutes);
// app.use("/api/station", stationRoutes);
// app.use("/api/availability", availabilityRoutes);

// Start the server
app.listen(PORT, async () => {
  try {
    await connectDB();
    console.log("✅ MongoDB connected.");
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error);
  }
});
