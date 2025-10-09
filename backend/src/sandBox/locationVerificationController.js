export const getLocationVerification = (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ error: "Mobile number is required" });
  }

  // Define scammer number
  const scammer = "+919310554680";

  let verificationResult;

  if (phoneNumber === scammer) {
    verificationResult = "FALSE"; // Always false for scammer
  } else {
    // Random TRUE or FALSE for normal users
    verificationResult = Math.random() < 0.5 ? "TRUE" : "FALSE";
  }

  res.status(200).json({ verificationResult });
};
