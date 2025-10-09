// controllers/deviceStatusController.js

export const deviceStatus = (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ error: "Mobile number is required" });
  }

  // Scammer number
  const scammer = "+919310554680";

  // Function to get random past date
  const getRandomPastDate = (minDays, maxDays) => {
    const daysAgo = Math.floor(Math.random() * (maxDays - minDays + 1)) + minDays;
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - daysAgo);
    pastDate.setHours(
      Math.floor(Math.random() * 24),
      Math.floor(Math.random() * 60),
      Math.floor(Math.random() * 60),
      0
    );
    return pastDate.toISOString();
  };

  let lastStatusTime;

  // Scammer logic
  if (phoneNumber === scammer) {
    lastStatusTime = getRandomPastDate(7, 7); // 7 days ago fixed
  } else {
    lastStatusTime = getRandomPastDate(1, 4); // random 1–4 days ago
  }

  res.status(200).json({ lastStatusTime });
};
