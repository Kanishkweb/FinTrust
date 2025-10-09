const axios = require("axios");
const querystring = require('querystring');


// --- URLs ---
const NAC_CLIENT_CREDENTIALS_URL = "https://network-as-code.p-eu.rapidapi.com/oauth2/v1/auth/clientcredentials";
const WELL_KNOWN_METADATA_URL = "https://network-as-code.p-eu.rapidapi.com/.well-known/openid-configuration";
const NUMBER_VERIFICATION_URL = "https://network-as-code.p-eu.rapidapi.com/passthrough/camara/v1/number-verification/number-verification/v0/verify";
const RAPIDAPIHOST = "network-as-code.nokia.rapidapi.com";
const REDIRECT_URI = "https://fraudnomore.requestcatcher.com/"; // Replace with your RequestCatcher URL

// --- Params ---s
const PHONE_NUMBER = "99999991001"; // without +
const RAPIDAPI_KEY = "80f57b3fc4msh286b955034779afp1eb146jsn62090b589ae3"; // Replace with your key

// --- Globals ---
let CLIENT_ID, CLIENT_SECRET, AUTH_ENDPOINT, TOKEN_ENDPOINT, AUTH_CODE, ACCESS_TOKEN;

// --- Step 1: Get Client Credentials ---
async function getClientCredentials() {
  const headers = {
    "content-type": "application/json",
    "X-RapidAPI-Key": RAPIDAPI_KEY,
    "X-RapidAPI-Host": RAPIDAPIHOST,
  };

  const response = await axios.get(NAC_CLIENT_CREDENTIALS_URL, { headers });
  if (response.status !== 200) throw new Error("Error getting credentials");

  const credentials = response.data;
  console.log(credentials);

  CLIENT_ID = credentials.client_id;
  CLIENT_SECRET = credentials.client_secret;
}

// --- Step 2: Get Authorization + Token Endpoints ---
async function getEndpoints() {
  const headers = {
    "content-type": "application/json",
    "X-RapidAPI-Key": RAPIDAPI_KEY,
    "X-RapidAPI-Host": RAPIDAPIHOST,
  };

  const response = await axios.get(WELL_KNOWN_METADATA_URL, { headers });
  if (response.status !== 200) throw new Error("Error getting endpoints");

  const endpoints = response.data;
  console.log(endpoints);

  AUTH_ENDPOINT = endpoints.authorization_endpoint;
  TOKEN_ENDPOINT = endpoints.token_endpoint;
}

// --- Step 3: Get Authorization Code ---
async function getAuthorizationCode() {
  
  const authCodeUrl = `${AUTH_ENDPOINT}?scope=number-verification:verify&response_type=code&client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(
    REDIRECT_URI
  )}&state=App-state&login_hint=%2B${PHONE_NUMBER}`;

  console.log("Auth Code URL:", authCodeUrl);

  const response = await axios.get(authCodeUrl, { maxRedirects: 10, validateStatus: () => true });
  const finalUrl = response.request?.res?.responseUrl || response.config.url;
  if (!finalUrl) throw new Error("Redirect URL not received");

  const parsedUrl = new URL(finalUrl);
  AUTH_CODE = parsedUrl.searchParams.get("code");

  if (!AUTH_CODE) throw new Error("Auth code not received");
  console.log("Authorization code:", AUTH_CODE);
}

// --- Step 4: Get Access Token ---
async function getAccessToken() {
  const data = {
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    grant_type: "authorization_code",
    code: AUTH_CODE,
  };

  const headers = { "Content-Type": "application/x-www-form-urlencoded" };
  const response = await axios.post(TOKEN_ENDPOINT, querystring.stringify(data), { headers });

  if (response.status !== 200) throw new Error("Error getting Access Token");
  ACCESS_TOKEN = response.data.access_token;

  if (!ACCESS_TOKEN) throw new Error("Access token not received");
  console.log("Access Token:", ACCESS_TOKEN);
}

// --- Step 5: Verify Phone Number ---
async function verifyPhoneNumber() {
  const headers = {
    "content-type": "application/json",
    "X-RapidAPI-Key": RAPIDAPI_KEY,
    "X-RapidAPI-Host": RAPIDAPIHOST,
    Authorization: `Bearer ${ACCESS_TOKEN}`,
  }; 

  const data = { phoneNumber: `+${PHONE_NUMBER}` };
  const response = await axios.post(NUMBER_VERIFICATION_URL, data, { headers });

  console.log(response.data);
  console.log("\n==================================\n==================================\n")
  if (response.status !== 200) throw new Error("Error verifying phone number");
  if (response.data.devicePhoneNumberVerified)
    console.log("✅ Number verification successful!");
  else
    console.log("❌ Number verification Unsuccessful!");
}

// --- Main Execution Flow ---
(async () => {
  try {
    console.log("Getting client credentials");
    await getClientCredentials();

    console.log("Getting authorization and token endpoints");
    await getEndpoints();

    console.log("Getting authorization code");
    await getAuthorizationCode();

    console.log("Getting access token");
    await getAccessToken();

    console.log("Verifying the number");
    await verifyPhoneNumber();
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
})();