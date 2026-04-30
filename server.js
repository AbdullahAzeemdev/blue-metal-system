const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// 📦 load rates (safe version)
function loadRates() {
  try {
    return JSON.parse(fs.readFileSync("rates.json", "utf8"));
  } catch (err) {
    return {}; // agar file na mile to empty object
  }
}

// 💾 save rates
function saveRates(data) {
  fs.writeFileSync("rates.json", JSON.stringify(data, null, 2));
}

// 🟢 TEST ROUTE
app.get("/", (req, res) => {
  res.send("API is working 🚀");
});

// 📡 GET rates API
app.get("/rates", (req, res) => {
  res.json(loadRates());
});

// 🔄 UPDATE rate API
app.post("/update-rate", (req, res) => {
  const { section, finish, value } = req.body;

  let rates = loadRates();

  if (!rates[section]) {
    rates[section] = {}; // auto create section
  }

  rates[section][finish] = value;
  saveRates(rates);

  res.json({ message: "Rate updated successfully" });
});

// 🚀 Render compatible PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});