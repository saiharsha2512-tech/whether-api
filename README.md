# CLI Weather App

A simple command-line application that fetches and displays current weather information for any city.

## Installation

```bash
npm install
```

## Usage

```bash
node index.js "London"
```

Example output:
```
Weather in London: 15°C, Clear sky
```

## Requirements

- Node.js
- A free API key from [OpenWeatherMap](https://openweathermap.org/api) (optional - the app works without one)

## Error Handling

The app gracefully handles:
- Invalid city names
- Network errors
- API failures

## Dependencies

- `axios` - For making HTTP requests
