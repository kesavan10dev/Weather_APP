import { useState } from "react";
import PlaceWeather from "./PlaceWeather";
import WeatherDetails from "./WeatherDetails";

export default function App() {
  const [Weather, setWeather] = useState(null);
  const [rainPercent, setRainPercent] = useState(0);

  return (
    <>
      <PlaceWeather
        onWeather={(data, rain) => {
          setWeather(data);
          setRainPercent(rain);
        }}
        Weather={Weather}
      />
      <WeatherDetails Weather={Weather} rainPercent={rainPercent} />
    </>
  );
}
