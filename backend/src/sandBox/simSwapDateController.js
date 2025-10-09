export const getSimSwapDate = (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ error: "Mobile number is required" });
  }

  const scammer = "+919310554680";
  let latestSimChange;

  // Helper to subtract random months or years
  const getRandomPastDate = () => {
    const now = new Date();
    const options = [
      { type: "month", value: 1 },
      { type: "month", value: 2 },
      { type: "month", value: 6 },
      { type: "year", value: 1 },
      { type: "year", value: 2 },
    ];

    const choice = options[Math.floor(Math.random() * options.length)];
    const date = new Date(now);

    if (choice.type === "month") {
      date.setMonth(now.getMonth() - choice.value);
    } else if (choice.type === "year") {
      date.setFullYear(now.getFullYear() - choice.value);
    }

    return date.toISOString();
  };

  // Helper for recent (within last few days)
  const getRecentDate = () => {
    const now = new Date();
    const randomDaysAgo = Math.floor(Math.random() * 3) + 1; // 1–3 days ago
    now.setDate(now.getDate() - randomDaysAgo);
    return now.toISOString();
  };

  // Logic
  if (phoneNumber === scammer) {
    latestSimChange = getRecentDate(); // Scammer → recent change
  } else {
    latestSimChange = getRandomPastDate(); // Normal → random months/years ago
  }

  res.status(200).json({ latestSimChange });
};
