const express = require("express");
const cors = require("cors");
const { predictJEE } = require("./predictor");

const app = express();

app.use(cors());
app.use(express.json());

// Health check (VERY IMPORTANT)
app.get("/", (req, res) => {
  res.json({ status: "JEE API is running" });
});

app.post("/predict", (req, res) => {
  try {
    const { marks } = req.body;

    if (marks === undefined) {
      return res.status(400).json({ error: "Marks are required" });
    }

    const result = predictJEE(Number(marks));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Internal error", details: err.message });
  }
});

// THIS is the key line for Vercel
module.exports = app;
