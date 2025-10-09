import axios from "axios";
import { saveLog } from "../utils/saveLog.js";
// ✅ Retrieve all active call forwarding services
export const activeCallForwarding = async (req, res) => {
  try {
    const phoneNumber = req.body.phoneNumber;
    // console.log(phone);
    if (!phoneNumber) {
      return res.status(400).json({ error: "Phone number is required" });
    }

    const response = await axios.post(
      "https://network-as-code.p-eu.rapidapi.com/passthrough/camara/v1/call-forwarding-signal/call-forwarding-signal/v0.3/call-forwardings",
      { phoneNumber: phoneNumber },
      {
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-key": process.env.API_KEY,
          "x-rapidapi-host": "network-as-code.nokia.rapidapi.com",
        },
      }
    );
    console.log("hello prismpaa");

    // ✅ save only clean data
    saveLog({
      api: "activeCallForwarding",
      phoneNumber,
      response: response.data,
    });
    res.json(response.data);
  } catch (error) {
    console.error(
      "getCallForwarding Error:",
      error.response?.data || error.message
    );
    res.status(error.response?.status || 500).json({
      error: error.response?.data || "Failed to fetch call forwarding services",
    });
  }
};

// ✅ Verify unconditional call forwarding
export const UnconditionalCallForwarding = async (req, res) => {
  try {
    const phoneNumber = req.body.phoneNumber;

    if (!phoneNumber) {
      return res.status(400).json({ error: "Phone number is required" });
    }

    const response = await axios.post(
      "https://network-as-code.p-eu.rapidapi.com/passthrough/camara/v1/call-forwarding-signal/call-forwarding-signal/v0.3/unconditional-call-forwardings",
      { phoneNumber: phoneNumber },
      {
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-key": process.env.API_KEY,
          "x-rapidapi-host": "network-as-code.nokia.rapidapi.com",
        },
      }
    );

    // ✅ save only clean data
    saveLog({
      api: "UnconditionalCallForwarding",
      phoneNumber,
      response: response.data,
    });
    return res.json(response.data);
  } catch (error) {
    console.error(
      "verifyUnconditionalForwarding Error:",
      error.response?.data || error.message
    );
    res.status(error.response?.status || 500).json({
      error:
        error.response?.data || "Failed to verify unconditional forwarding",
    });
  }
};
