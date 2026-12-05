// app.js

const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

const publicPath = path.join(__dirname, "public");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// static files for both root and /weatherapp
app.use(express.static(publicPath));
app.use("/weatherapp", express.static(publicPath));

// pages
app.get("/", (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

app.get("/weatherapp", (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

// ------------ API HANDLER -------------
async function handleWeather(req, res) {
  const city = req.query.city;
  const apiKey = process.env.API_KEY;

  if (!city) {
    return res.status(400).json({ error: "City name is required." });
  }
  if (!apiKey) {
    return res.status(500).json({ error: "API key is missing on the server." });
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&appid=${apiKey}&units=metric`;

  try {
    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(404).json({ error: "City not found. Please try again." });
  }
}

// localhost: /weather
app.get("/weather", handleWeather);

// Sub-path: /weatherapp/weather
app.get("/weatherapp/weather", handleWeather);

// --------------------------------------

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
