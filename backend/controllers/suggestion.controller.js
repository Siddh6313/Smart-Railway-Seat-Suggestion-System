import Train from "../models/train.model.js";
import Availability from "../models/availability.model.js";

export const getSmartSuggestions = async (req, res) => {
  try {
    const { from, to, date, trainNo, classType } = req.body;

    if (!from || !to || !date || !trainNo || !classType) {
      return res.status(400).json({ message: "❌ Please provide from, to, date, trainNo and classType." });
    }

    // Step 1: Check direct confirmed availability first
    const direct = await Availability.findOne({
      trainNumber: trainNo,
      from,
      to,
      date,
      class: classType,
      status: "CNF",
    });

    if (direct) {
      return res.json({
        type: "direct",
        message: `✅ Confirmed seat available directly from ${from} to ${to}.`,
        suggestion: direct,
      });
    }

    // Step 2: Get train route
    const train = await Train.findOne({ number: trainNo });
    if (!train) {
      return res.status(404).json({ message: `❌ Train number ${trainNo} not found.` });
    }

    const route = train.route.map((stop) => stop.stationCode);
    const indexFrom = route.indexOf(from);

    if (indexFrom === -1) {
      return res.status(400).json({ message: `❌ From station ${from} not in train route.` });
    }

    // Step 3: Check stations before or equal to 'from'
    let nearestFallback = null;

    for (let i = indexFrom; i >= 0; i--) {
      const altFrom = route[i];
      const available = await Availability.findOne({
        trainNumber: trainNo,
        from: altFrom,
        to,
        date,
        class: classType,
        status: "CNF",
      });

      if (available) {
        nearestFallback = available;
        break; // Stop at first found confirmed availability (nearest to 'from')
      }
    }

    if (nearestFallback) {
      return res.json({
        type: "nearest_fallback",
        message: `🔔 No confirmed seat from ${from}, but available from nearest station ${nearestFallback.from}.`,
        suggestion: nearestFallback,
      });
    }

    return res.status(200).json({
      type: "unavailable",
      message: "❌ No confirmed seat found from source or alternative stations before source.",
    });

  } catch (error) {
    console.error("❌ Error in getSmartSuggestions:", error);
    return res.status(500).json({ message: "💥 Server error. Please try again later." });
  }
};
