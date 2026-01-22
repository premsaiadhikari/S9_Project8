import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState(null);

  const getWeather = async () => {
    if (!city.trim()) return;

    const geo = await axios.get(
      "https://geocoding-api.open-meteo.com/v1/search",
      { params: { name: city, count: 1 } }
    );

    const { latitude, longitude } = geo.data.results[0];

    const weather = await axios.get(
      "https://api.open-meteo.com/v1/forecast",
      { params: { latitude, longitude, current_weather: true } }
    );

    setTemp(weather.data.current_weather.temperature);
  };

  return (
    <div style={ui.card}>
      <h2>🌡 Weather</h2>
      <input
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={ui.input}
      />
      <button onClick={getWeather} style={ui.button}>Get Weather</button>

      {temp !== null && <h3>{temp} °C</h3>}
    </div>
  );
};

const ui = {
  card: {
    width: "350px",
    margin: "40px auto",
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px"
  }
};

export default Weather;
