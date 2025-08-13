import trainRoutes from "./train.routes.js";
import stationRoutes from "./station.routes.js";
import availabilityRoutes from "./availability.routes.js";

const registerRoutes = (app) => {
  app.use("/api/train", trainRoutes);           // GET /api/train/:trainNo/route
  app.use("/api/station", stationRoutes);       // GET /api/station/:code/nearby
  app.use("/api/availability", availabilityRoutes); // POST /api/availability
};

export default registerRoutes;
