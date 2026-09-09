# 🌦️ Weather App

A modern and responsive weather application built with React, TypeScript, Tailwind CSS and shadcn/ui. The app allows users to search for a city and view real-time weather information through a weather API. This project was built to practice TypeScript, API integration, React components, state management, and responsive UI development.

Search for any city and get real-time weather information along with forecasts, air quality, weather alerts and more.

## ✨ Features

- 🌤️ Current weather information
- 🔍 City search with auto suggestions
- 📍 Current location weather
- 🕐 Hourly weather forecast
- 📅 Daily weather forecast
- 🌫️ Air Quality Index (AQI)
- ⚠️ Weather alerts with detailed drawer
- ❤️ Favorite cities
- 🕘 Recent searches
- 💾 LocalStorage persistence
- 📦 Recent weather cache/fallback
- 📱 Fully responsive design
- 💀 Loading skeletons
- 🔔 Toast notifications
- ❌ Error and empty states
- 🌙 Modern UI with dark/light theme support

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React
- Sonner
- Weather API
- LocalStorage

## 📂 Project Structure
src/
  ├── components/
  │   ├── weather/
  │   └── ui/
  ├── contexts/
  ├── hooks/
  ├── pages/
  ├── services/
  ├── types/
  └── App.tsx

## 💡 Highlights

Recent Searches

The app stores recent searches locally and keeps only a limited number of cities to avoid unnecessary storage usage.

Favorites

Users can save frequently searched cities and quickly access them from the application.

Location Weather

Users can allow browser location access to automatically fetch weather for their current location.

Weather Alerts

Active weather alerts are displayed in a dedicated alert component. Users can open a detailed drawer to view complete alert information.

Responsive Design

The application is optimized for desktop, tablet and mobile screens.
