const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// 📦 load rates
function loadRates() {
  return JSON.parse(fs.readFileSync("rates.json", "utf8"));
}

// 💾 save rates
function saveRates(data) {
  fs.writeFileSync("rates.json", JSON.stringify(data, null, 2));
}

// 📡 GET rates API
app.get("/rates", (req, res) => {
  res.json(loadRates());
});

// 🔄 UPDATE rate API
app.post("/update-rate", (req, res) => {
  const { section, finish, value } = req.body;

  let rates = loadRates();

  if (!rates[section]) {
    return res.status(400).json({ message: "Invalid section" });
  }

  rates[section][finish] = value;
  saveRates(rates);

  res.json({ message: "Rate updated successfully" });
});

// 🚀 start server
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});