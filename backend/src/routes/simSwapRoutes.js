import express from "express";
import { getSimSwapDate, verifySimSwap } from "../controller/simSwapController.js";

const router = express.Router();

router.post("/retrieve-date", getSimSwapDate);
router.post("/check", verifySimSwap);

export default router;