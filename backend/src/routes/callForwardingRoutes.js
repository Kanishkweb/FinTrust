import express from "express";
import { activeCallForwarding,UnconditionalCallForwarding } from "../controller/callForwarding.js";

const router = express.Router();

router.post("/active", activeCallForwarding);
router.post("/unconditional", UnconditionalCallForwarding);

export default router;