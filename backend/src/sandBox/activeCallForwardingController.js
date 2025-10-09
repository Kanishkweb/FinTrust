export const getActiveCallForwarding = (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ error: "Mobile number is required" });
  }

  // Scammer number
  const scammer = "+919310554680";

  // 919368547165
  // 918882892502
  let response;

  if (phoneNumber === scammer) {
    response = true; // Always true for scammer
  } else {
    // Random true/false for normal users
    response = Math.random() < 0.5;
  }

  res.status(200).json({ response });
};
