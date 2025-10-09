import express from "express";
import dotenv from "dotenv";
dotenv.config();

// import simSwapRoutes from "./routes/simSwapRoutes.js";
import callForwardingRoutes from "./routes/callForwardingRoutes.js";
import deviceStatusRoutes from "./routes/deviceStatusRoutes.js";
import checkNumberRoute from "./routes/checkNumberRoute.js";
import passport from "passport"
import session from "express-session";
import "./passportSetup.js";


const app = express();

app.use(express.json());

// Middleware
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session());

// Google Auth routes
app.get("/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

app.get("/auth/google/callback",
  passport.authenticate("google", {
    successRedirect: "http://localhost:5173/dashboard",
    failureRedirect: "http://localhost:5173/login"
  })
);

// All App Routes ------------------------------------------------------------
app.use("/api", deviceStatusRoutes);
// app.use("/api/sim-swap", simSwapRoutes);
app.use("/api/call",callForwardingRoutes);
app.use("/api", checkNumberRoute);
// ---------------------------------------------------------------------------

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));