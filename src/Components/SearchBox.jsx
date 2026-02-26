import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import "./SearchBox.css"

export default function SearchBox({ updateInfo }) {
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "add4316ae282eb62e5fc49b85410b5ee";  // 👈 इथे तुझी API key टाक

  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const getWeather = async () => {
    const response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    if (data.cod !== 200 && data.cod !== "200") {
      throw new Error("City not found");
    }

    const result = {
      city: data.name,
      temp: data.main.temp,
      tempMin: data.main.temp_min,
      tempMax: data.main.temp_max,
      humdity: data.main.humidity,
      feelsLike: data.main.feels_like,
      weather: data.weather[0].description,
    };

    return result;
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      setError(false);

      const newInfo = await getWeather();
      updateInfo(newInfo);
      setCity("");
    } catch (err) {
      setError(true);
    }
  };

  return (
    <>
      <h3>Search For the Weather</h3>

      <form onSubmit={handleSubmit}>
        <TextField
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <br /><br />

        <Button variant="contained" type="submit">
          Search
        </Button>

        {error && (
          <p style={{ color: "red" }}>
            No such place exists!
          </p>
        )}
      </form>
    </>
  );
}