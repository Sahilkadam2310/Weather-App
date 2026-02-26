import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

export default function InfoBox({ info }) {
  const INIT_URL =
    "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?w=600";

  const HOT_URL =
    "https://images.unsplash.com/photo-1531671530377-c303871a7f7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwY2xvdWR8ZW58MHx8MHx8fDA%3D";
  const COLD_URL =
    "https://images.unsplash.com/photo-1611589228990-8397d0a4bd16?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMGNsb3VkfGVufDB8fDB8fHww";
  const RAIN_URL =
    "https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1951&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  return (
    <div
      style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}
    >
      <Card sx={{ width: "70%", maxWidth: 500 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={
            info.humdity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL
          }
        />

        <CardContent>
          <Typography gutterBottom variant="h5">
            {info.city}{
            info.humdity > 80 ? (
              <ThunderstormIcon />
            ) : info.temp > 15 ? (
              <WbSunnyIcon />
            ) : (
              <AcUnitIcon />
            )}
          </Typography>

          <Typography variant="body2">
            <div>Temperature: {info.temp}°C</div>
            <div>Feels Like: {info.feelsLike}°C</div>
            <div>Humidity: {info.humdity}%</div>
            <div>Max Temp: {info.tempMax}°C</div>
            <div>Min Temp: {info.tempMin}°C</div>
            <div>Weather: {info.weather}</div>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
