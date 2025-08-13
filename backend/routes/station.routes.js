import express from "express";
import { getNearbyStations } from "../controllers/station.controller.js";

const router = express.Router();

router.get("/:code/nearby", getNearbyStations);

export default router;
