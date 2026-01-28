import axios from "axios";      

const city = process.argv[2];

if (!city) {
  console.error("❌ Please provide a city name");
  process.exit(1);
}

function getWeatherDescription(code) {
  const weatherMap = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Rime fog",
    51: "Light drizzle",
    61: "Rain",
    71: "Snow",
    80: "Rain showers"
  };

  return weatherMap[code] || "Unknown weather";
}

async function getWeather(city) {
  try {
    // Get latitude and longitude
    const geoResponse = await axios.get(
      "https://geocoding-api.open-meteo.com/v1/search",
      { params: { name: city } }
    );

    if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
      console.error("❌ City not found");
      process.exit(1);
    }

    const { latitude, longitude, name } = geoResponse.data.results[0];

    // Get current weather
    const weatherResponse = await axios.get(
      "https://api.open-meteo.com/v1/forecast",
      {
        params: {
          latitude,
          longitude,
          current_weather: true
        }
      }
    );

    const temperature = weatherResponse.data.current_weather.temperature;
    const weatherCode = weatherResponse.data.current_weather.weathercode;

    console.log(
      `Weather in ${name}: ${temperature}°C, ${getWeatherDescription(weatherCode)}`
    );
  } catch (error) {
    if (error.response) {
      console.error("❌ Failed to fetch weather data: API Error -", error.response.status);
    } else if (error.request) {
      console.error("❌ Failed to fetch weather data: No response from server");
    } else {
      console.error("❌ Failed to fetch weather data:", error.message);
    }
    process.exit(1);
  }
}

getWeather(city);