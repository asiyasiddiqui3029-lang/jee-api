const { predictJEE } = require("../predictor");

module.exports = (req, res) => {
  // Allow only POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { marks } = req.body;

    if (marks === undefined) {
      return res.status(400).json({ error: "Marks are required" });
    }

    const result = predictJEE(Number(marks));
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({
      error: "Internal Server Error",
      details: err.message,
    });
  }
};
