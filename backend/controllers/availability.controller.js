import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const checkAvailability = async (req, res) => {
  const { trainNumber, from, to, date, class: travelClass } = req.body;

  if (!trainNumber || !from || !to || !date || !travelClass) {
    return res.status(400).json({ message: "Missing required fields." });
  }

  const formattedDate = date.replace(/-/g, "");
  const apiKey = process.env.INDIAN_RAIL_API_KEY;
  
  if (!apiKey) {
    return res.status(500).json({ message: "API key not configured." });
  }

  const url = `https://indianrailapi.com/api/v2/SeatAvailability/apikey/${apiKey}/TrainNumber/${trainNumber}/From/${from}/To/${to}/Date/${formattedDate}/Quota/GN/Class/${travelClass}`;

  try {
    const { data } = await axios.get(url);

    if (data.ResponseCode !== "200" || !data.Availability?.length) {
      return res.status(404).json({ status: "Not available", fare: null });
    }

    const { Status: status, Fare: fare } = data.Availability[0];
    return res.json({ status, fare });
  } catch (error) {
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};
