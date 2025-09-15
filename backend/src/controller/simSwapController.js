import axios from "axios";
import { saveLog } from "../utils/saveLog.js";
// Get SIM Swap Date
export const getSimSwapDate = async (req, res) => {
  try {
    const { phoneNumber } = req.body;

    if (!phoneNumber) {
      return res.status(400).json({ error: "Phone number is required" });
    }

    const response = await axios.post(
      "https://network-as-code.p-eu.rapidapi.com/passthrough/camara/v1/sim-swap/sim-swap/v0/retrieve-date",
      { phoneNumber },
      {
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-host": "network-as-code.nokia.rapidapi.com",
          "x-rapidapi-key": process.env.API_KEY,
        },
      }
    );

    // ✅ save only clean data
    saveLog({
      api: "getSimSwapDate",
      phoneNumber,
      response: response.data,
    });
    res.json(response.data);
  } catch (error) {
    console.error(
      "getSimSwapDate Error:",
      error.response?.data || error.message
    );
    res.status(500).json({
      error: error.response?.data || error.message,
    });
  }
};

// Verify SIM Swap
export const verifySimSwap = async (req, res) => {
  try {
    const { phoneNumber, maxAge } = req.body;

    if (!phoneNumber) {
      return res.status(400).json({ error: "Phone number is required" });
    }

    const response = await axios.post(
      "https://network-as-code.p-eu.rapidapi.com/passthrough/camara/v1/sim-swap/sim-swap/v0/check",
      { phoneNumber, maxAge },
      {
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-host": "network-as-code.nokia.rapidapi.com",
          "x-rapidapi-key": process.env.API_KEY,
        },
      }
    );
    // ✅ save only clean data
    saveLog({
      api: "verifySimSwap",
      phoneNumber,
      response: response.data,
    });
    res.json(response.data);
  } catch (error) {
    console.error(
      "verifySimSwap Error:",
      error.response?.data || error.message
    );
    res.status(500).json({
      error: error.response?.data || error.message,
    });
  }
};
