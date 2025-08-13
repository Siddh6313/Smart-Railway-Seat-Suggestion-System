import mongoose from "mongoose";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import Station from "./models/station.model.js";
import Train from "./models/train.model.js";
import Availability from "./models/availability.model.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    await Station.deleteMany();
    await Train.deleteMany();
    await Availability.deleteMany();

    // ✅ Real major stations
    const stations = [
      { code: "NDLS", name: "New Delhi", location: { type: "Point", coordinates: [77.2090, 28.6139] } },
      { code: "CNB", name: "Kanpur Central", location: { type: "Point", coordinates: [80.3319, 26.4499] } },
      { code: "ALD", name: "Prayagraj Junction", location: { type: "Point", coordinates: [81.8463, 25.4358] } },
      { code: "MGS", name: "Pt. Deen Dayal Upadhyay Jn.", location: { type: "Point", coordinates: [83.1180, 25.2811] } },
      { code: "HWH", name: "Howrah Jn.", location: { type: "Point", coordinates: [88.3539, 22.5804] } },
    ];
    await Station.insertMany(stations);

    // ✅ Real train with route
    const train = new Train({
      number: "12301",
      name: "Rajdhani Express",
      route: [
        { stationCode: "HWH", arrival: "16:50", departure: "16:55", day: 1 },
        { stationCode: "MGS", arrival: "22:50", departure: "22:55", day: 1 },
        { stationCode: "ALD", arrival: "01:05", departure: "01:10", day: 2 },
        { stationCode: "CNB", arrival: "04:10", departure: "04:15", day: 2 },
        { stationCode: "NDLS", arrival: "10:00", departure: "--:--", day: 2 },
      ],
    });
    await train.save();

    // ✅ Realistic availability data
    const availability = [
      {
        trainNumber: "12301",
        from: "HWH",
        to: "NDLS",
        date: "2025-06-15",
        class: "3A",
        status: "WL 8",
        fare: 3500,
      },
      {
        trainNumber: "12301",
        from: "MGS",
        to: "NDLS",
        date: "2025-06-15",
        class: "3A",
        status: "CNF",
        fare: 2500,
      },
      {
        trainNumber: "12301",
        from: "ALD",
        to: "NDLS",
        date: "2025-06-15",
        class: "3A",
        status: "CNF",
        fare: 2100,
      },
      {
        trainNumber: "12301",
        from: "CNB",
        to: "NDLS",
        date: "2025-06-15",
        class: "3A",
        status: "CNF",
        fare: 1800,
      },
    ];
    await Availability.insertMany(availability);

    console.log("✅ Realistic seed data inserted successfully.");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  }
};

seedData();
