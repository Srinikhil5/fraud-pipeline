import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import jwt from "jsonwebtoken";
import alertsRouter from "./routes/alerts.js";

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/nimbus";
const JWT_SECRET = process.env.JWT_SECRET || "devsecret";
const PORT = process.env.PORT || 3001;

await mongoose.connect(MONGO_URI, {});
console.log("✅ API: connected to Mongo");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Simple auth route
app.post("/auth/login", (req, res) => {
  const { username, password } = req.body || {};

  if (username === "analyst" && password === "nimbus123") {
    const token = jwt.sign({ sub: username }, JWT_SECRET, { expiresIn: "1d" });
    return res.json({ token });
  } else {
    return res.status(401).json({ error: "invalid_credentials" });
  }
});

app.use("/alerts", alertsRouter);

app.listen(PORT, () => console.log(`✅ API listening on ${PORT}`));
