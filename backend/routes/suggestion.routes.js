
import express from "express";
import { getSmartSuggestions } from "../controllers/suggestion.controller.js";

const router = express.Router();

router.post("/", getSmartSuggestions);

export default router;