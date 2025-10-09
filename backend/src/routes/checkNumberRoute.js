import express from "express";
import axios from "axios";
import fs from "fs";
import path from "path";

const router = express.Router();
const __dirname = path.resolve();

// Define your scammer numbers here
const scammerNumbers = ["+919310554680"];

router.post("/check-number", async (req, res) => {
  const { number } = req.body;

  if (!number) {
    return res.status(400).json({ error: "Number is required" });
  }

  try {
    const baseURL = "http://localhost:5000/api"; // Update port if needed

    const endpoints = [
      "device-status-camera",
      "device-status",
      "device-status-roaming",
      "device-Swap",
      "location-verification",
      "simSwapDate",
      "activeCallForwarding",
      "unconditionalCallForwarding",
      "retrieveSimSwapDate",
    ];

    // Call all sandbox endpoints in parallel
    const results = await Promise.all(
      endpoints.map(async (endpoint) => {
        try {
          const response = await axios.post(`${baseURL}/${endpoint}`, { phoneNumber: number });
          return { endpoint, response: response.data };
        } catch (err) {
          return { endpoint, error: err.message };
        }
      })
    );

    const finalData = {
      number,
      isScammer: scammerNumbers.includes(number),
      timestamp: new Date().toISOString(),
      results,
    };

    // Save in logs.json
    const logPath = path.join(__dirname, "logs.json");
    let logs = [];

    if (fs.existsSync(logPath)) {
      const data = fs.readFileSync(logPath, "utf-8");
      logs = data ? JSON.parse(data) : [];
    }

    logs.push(finalData);

    fs.writeFileSync(logPath, JSON.stringify(logs, null, 2));

    res.status(200).json({ message: "Data saved to logs.json", data: finalData });
  } catch (error) {
    console.error("❌ Error in check-number route:", error);
    res.status(500).json({ error: "Failed to fetch sandbox data", details: error.message });
  }
});

export default router;
