import axios from "axios";

const BASE_URL = process.env.API_BASE_URL; // e.g. https://api.operator.com
const API_KEY = process.env.API_KEY;       // from hackathon portal

// SIM Swap Retrieve Date
export async function getSimSwapDate(phone) {
  try {
    const res = await axios.post(
      `${BASE_URL}/sim-swap/sim-swap/v0/retrieve-date`,
      { phoneNumber: phone },
      { headers: { Authorization: `Bearer ${API_KEY}` } }
    );
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message);
  }
}

// SIM Swap Check (maxAge = number of days)
export async function checkSimSwap(phone, maxAge = 7) {
  try {
    const res = await axios.post(
      `${BASE_URL}/sim-swap/sim-swap/v0/check`,
      { phoneNumber: phone, maxAge },
      { headers: { Authorization: `Bearer ${API_KEY}` } }
    );
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message);
  }
}
