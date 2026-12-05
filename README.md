# Simple Weather App

A React weather app that shows live conditions for any city. The background is an animated sky that changes with the weather: sun, moon and stars, clouds, rain, snow, thunderstorms and mist.

**Live demo:** https://simple-weather-app-git-main-suhan4.vercel.app/

![Weather App Screenshot](./screenshot.png)

## Features

- Search the weather of any city in the world
- Shows temperature, feels-like temperature, humidity, wind speed and pressure
- Animated backgrounds for nine conditions: sunny, hot, night, cloudy, rain, storm, snow, cold and mist
- Clear error messages for an unknown city, an invalid API key or a network problem
- Responsive layout

## Tech Stack

- React (Create React App)
- OpenWeatherMap API
- CSS animations
- Deployed on Vercel

## Getting Started

### Prerequisites

- Node.js 18 or later
- A free API key from [OpenWeatherMap](https://openweathermap.org/api)

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/suhaan911/Simple-Weather-app.git
   cd Simple-Weather-app
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and add your API key

   ```
   REACT_APP_WEATHER_KEY=your_api_key_here
   ```

4. Start the app

   ```bash
   npm start
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

> New OpenWeatherMap keys can take up to a couple of hours to activate. Until then the app shows an "Invalid API key" message.

## Project Structure

```
weather-app/
├── public/        # HTML template, icons, manifest
├── src/
│   ├── App.js     # Main component, API call and sky animations
│   ├── App.css    # Styles and animations
│   └── index.js   # Entry point
└── package.json
```

## Deployment

The app is deployed on Vercel. To deploy your own copy, import the repository into Vercel and add `REACT_APP_WEATHER_KEY` as an environment variable before the first build.

## Author

**Mohammad Suhaan** — [GitHub](https://github.com/suhaan911)