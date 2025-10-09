// controllers/deviceStatusController.js

export const getDeviceStatus = (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ error: "Mobile number is required" });
  }

  // scammer number
  const scammer = "+919310554680";

  // Randomly choose status
  const statuses = ["CONNECTED_DATA", "NOT_CONNECTED"];
  let connectivityStatus =
    statuses[Math.floor(Math.random() * statuses.length)];
   connectivityStatus = connectivityStatus === "CONNECTED_DATA";

  // If it's a scammer number, force it to false
  if (phoneNumber === scammer) {
    connectivityStatus = false;
  }

  res.status(200).json({
    connectivityStatus,
  });
};



