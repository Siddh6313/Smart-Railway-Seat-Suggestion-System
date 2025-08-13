import Train from "../models/train.model.js";

export const getTrainRoute = async (req, res) => {
  try {
    const train = await Train.findOne({ number: req.params.trainNo });

    if (!train) {
      return res.status(404).json({ message: "Train not found" });
    }

    res.json(train.route);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
