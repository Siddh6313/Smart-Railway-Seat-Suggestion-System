import Station from "../models/station.model.js";

export const getNearbyStations = async (req, res) => {
  const { code } = req.params;
  const { radius = 50 } = req.query; // in km

  try {
    const baseStation = await Station.findOne({ code });

    if (!baseStation) {
      return res.status(404).json({ message: "Base station not found" });
    }

    const [lng, lat] = baseStation.location.coordinates;

    const nearby = await Station.find({
      location: {
        $nearSphere: {
          $geometry: { type: "Point", coordinates: [lng, lat] },
          $maxDistance: radius * 1000,
        },
      },
    });

    res.json(nearby);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
