const express = require("express");
const bodyParser = require("body-parser");
const predictRisk = require("./services/predictRisk");

const app = express();
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Churn Prediction API Running");
});

app.post("/predict-risk", (req, res) => {
  const input = req.body;

  console.log("Incoming request:", input);

  const result = predictRisk(input);

  res.json({
    risk: result,
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});