// controllers/deviceStatusRoamingController.js

export const getDeviceStatusRoaming = (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ error: "Mobile number is required" });
  }

  // Scammer number
  const scammer = "+919310554680";

  let roaming;

  if (phoneNumber === scammer) {
    roaming = true; // Always true for scammer
  } else {
    // Random true/false
    roaming = Math.random() < 0.5;
  }

  res.status(200).json({ roaming });
};
