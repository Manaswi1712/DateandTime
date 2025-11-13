const express = require("express");

const app = express();

app.get("/datetime", (req, res) => {
  const now = new Date();
  res.json({
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString(),
  });
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
