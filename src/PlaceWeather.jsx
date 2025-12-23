import { useState, useEffect } from "react";
import { IoIosSearch } from "react-icons/io";

export default function PlaceWeather({ onWeather, Weather }) {
  const [value, setValue] = useState("");
  const apiKey = "5f40fc529012c9f20318751d37ac855e";

  async function fetchWeather(cityName = value) {
    const city = cityName.trim();
    if (!city) {
      alert("Enter city");
      return;
    }

    try {
      // 1️⃣ Current weather
      const resp = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const result = await resp.json();

      if (result.cod !== 200) {
        alert(result.message || "City not found");
        return;
      }

      // 2️⃣ Estimate rain % if 'rain' field is missing
      let rainPercent = 0;
      if (result.rain) {
        rainPercent = Math.round((result.rain["1h"] || 0) * 100);
      } else {
        const clouds = result.clouds?.all || 0;
        const humidity = result.main?.humidity || 0;
        rainPercent = Math.round(Math.min(clouds * 0.6 + humidity * 0.4, 100));
      }

      onWeather(result, rainPercent);
      setValue(""); // clear input after fetch

    } catch (err) {
      console.error(err);
      alert("Fetch error. Try another city.");
    }
  }

  // Fetch default city on first render
  useEffect(() => {
    fetchWeather("chennai");
  }, []);

  return (
    <div className="placeweatherdiv">
      {/* Search bar */}
      <div className="searchbar">
        <IoIosSearch className="text-xl" />
        <input
          type="text"
          placeholder="Search for a city"
          className="ip flex-1 outline-0 placeholder:text-slate-500"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <p
          className="bg-blue-400 text-white px-2 py-1 rounded-2xl cursor-pointer"
          onClick={() => fetchWeather()}
        >
          Search
        </p>
      </div>

      {/* Weather details */}
      {Weather ? (
        <>
          <h1 className="place">{Weather.name}</h1>

          {/* Weather icon */}
          
        <img
            src={`https://openweathermap.org/img/wn/${Weather.weather[0].icon}@2x.png`}
            className="img"
            alt={Weather.weather[0].description || "Weather icon"}
        />
            
          {/* Temperature */}
          <h1 className="temp">{Math.round(Weather.main.temp)}°C</h1>
          <p className="text-slate-600 mt-4">
            Feels like {Math.round(Weather.main.feels_like)}°C
          </p>
          <p className="text-slate-600 mt-2">{new Date().toLocaleDateString()}</p>
        </>
      ) : (
        <p>Please search any city to fetch</p>
      )}
    </div>
  );
}
