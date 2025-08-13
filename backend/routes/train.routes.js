import express from "express";
import { getTrainRoute } from "../controllers/train.controller.js";

const router = express.Router();

router.get("/:trainNo/route", getTrainRoute);

export default router;
