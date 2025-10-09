export const getUnconditionalCallForwarding = (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ error: "Mobile number is required" });
  }

  // Define scammer number
  const scammer = "+919310554680";
  let active;

  if (phoneNumber === scammer) {
    active = true; // Always true for scammer
  } else {
    // Random true/false for normal users
    active = Math.random() < 0.5;
  }

  res.status(200).json({ active });
};
