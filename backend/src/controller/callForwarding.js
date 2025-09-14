import axios from "axios";

// ✅ Retrieve all active call forwarding services
export const activeCallForwarding = async (req, res) => {
  try {
    const phone  = req.body.phoneNumber;
    console.log(phone);
    if (!phone) {
      return res.status(400).json({ error: "Phone number is required" });
    }
    
    const response = await axios.post(
      "https://network-as-code.p-eu.rapidapi.com/passthrough/camara/v1/call-forwarding-signal/call-forwarding-signal/v0.3/call-forwardings",
      { phoneNumber: phone },
      {
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-key": process.env.API_KEY,
          "x-rapidapi-host": "network-as-code.nokia.rapidapi.com",
        },
      }
    );
    console.log("hello prismpaa");

    return res.json({
      services: response.data, // e.g. ["unconditional", "conditional_busy"]
    });
  } catch (error) {
    console.error("getCallForwarding Error:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: error.response?.data || "Failed to fetch call forwarding services",
    });
  }
};

// ✅ Verify unconditional call forwarding
export const UnconditionalCallForwarding = async (req, res) => {
  try {
    const phone = req.body.phoneNumber;

    if (!phone) {
      return res.status(400).json({ error: "Phone number is required" });
    }

    const response = await axios.post(
      "https://network-as-code.p-eu.rapidapi.com/passthrough/camara/v1/call-forwarding-signal/call-forwarding-signal/v0.3/unconditional-call-forwardings",
      { phoneNumber: phone },
      {
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-key": process.env.API_KEY,
          "x-rapidapi-host": "network-as-code.nokia.rapidapi.com",
        },
      }
    );

    return res.json({
      phone,
      unconditionalForwarding: response.data, // true / false
    });
  } catch (error) {
    console.error("verifyUnconditionalForwarding Error:", error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: error.response?.data || "Failed to verify unconditional forwarding",
    });
  }
};
