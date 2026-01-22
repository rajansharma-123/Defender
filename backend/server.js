const express = require("express");
const rateLimiter = require("./middleware/rateLimiter");

const app = express();
app.use(express.json());
app.use(rateLimiter);

app.get("/", (req, res) => {
  res.json({ status: "Server Running Normally" });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
