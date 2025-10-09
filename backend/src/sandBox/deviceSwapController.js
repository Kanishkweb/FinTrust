export const getDeviceSwap = (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ error: "Mobile number is required" });
  }

  // Define scammer number
  const scammer = "+919310554680";

  let latestDeviceChange;

  // Function for random date 3–4 days before current date
  const getRandomDaysBefore = (min, max) => {
    const daysBefore = Math.floor(Math.random() * (max - min + 1)) + min;
    const date = new Date();
    date.setDate(date.getDate() - daysBefore);
    return date.toISOString();
  };

  // Function for random time within last 24 hours
  const getRandomWithin24Hours = () => {
    const now = new Date();
    const randomHoursAgo = Math.floor(Math.random() * 24);
    const randomMinutesAgo = Math.floor(Math.random() * 60);
    now.setHours(now.getHours() - randomHoursAgo);
    now.setMinutes(now.getMinutes() - randomMinutesAgo);
    return now.toISOString();
  };

  // Logic
  if (phoneNumber === scammer) {
    latestDeviceChange = getRandomWithin24Hours(); // Scammer → within last 24 hours
  } else {
    latestDeviceChange = getRandomDaysBefore(3, 4); // Victim → 3–4 days before
  }

  res.status(200).json({
    latestDeviceChange,
  });
};
