// routes/deviceStatusRoutes.js
import express from "express";
import { getDeviceStatus } from "../sandBox/deviceStatusController.js";
import { deviceStatus } from "../sandBox/deviceStatus.js";
import { getDeviceStatusRoaming } from "../sandBox/deviceStatusRoamingController.js";
import { getDeviceSwap } from "../sandBox/deviceSwapController.js";
import { getLocationVerification } from "../sandBox/locationVerificationController.js";
import { getSimSwapDate } from "../sandBox/simSwapDateController.js";
import { getActiveCallForwarding } from "../sandBox/activeCallForwardingController.js";
import { getUnconditionalCallForwarding } from "../sandbox/unconditionalCallForwardingController.js";
import { getRetrieveSimSwapDate } from "../sandbox/retrieveSimSwapDateController.js";

const router = express.Router();

// POST /api/device-status-camera
router.post("/device-status-camera", getDeviceStatus);
router.post("/device-status", deviceStatus);
router.post("/device-status-roaming", getDeviceStatusRoaming);
router.post("/device-Swap", getDeviceSwap);
router.post("/location-verification", getLocationVerification);
router.post("/simSwapDate", getSimSwapDate);
router.post("/activeCallForwarding", getActiveCallForwarding);
router.post("/unconditionalCallForwarding", getUnconditionalCallForwarding);
router.post("/retrieveSimSwapDate", getRetrieveSimSwapDate);

export default router;
