# 🌦️ Folk-Weather | Multilingual Weather Forecast

<p align="center">
  <strong>Check current weather conditions and upcoming forecasts for cities around the world, with support for multiple languages.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/API-WeatherAPI-00AEEF?style=for-the-badge" alt="WeatherAPI"/>
</p>

## 📌 About the Project

**Folk-Weather** is a lightweight, browser-based weather application that allows users to search for a city and view its current weather conditions and upcoming forecast.

Powered by WeatherAPI, the application displays information such as temperature, weather conditions, wind speed, humidity, sunrise, sunset, and local time. Users can also select from multiple supported languages to view weather descriptions in their preferred language.

The interface uses responsive CSS layouts to accommodate different screen sizes.

## ✨ Key Features

- 🌍 **City-Based Search:** Retrieve weather information by entering a city name.
- 🌡️ **Current Weather:** View temperature, conditions, humidity, and wind speed.
- 📅 **Three-Day Forecast:** Explore weather information for today and the following two forecast days.
- 🌐 **Multilingual Support:** Select from a wide range of supported languages.
- 🌅 **Sunrise and Sunset:** View daily sunrise and sunset timings.
- 🕒 **Local Time:** Display the local time for the selected location.
- 📱 **Responsive Design:** Uses separate desktop and mobile stylesheets.
- ⚡ **API Integration:** Retrieves forecast data from WeatherAPI.
- 🎨 **Custom Interface:** Includes dedicated styling, typography, and weather-themed visuals.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Search logic and dynamic content rendering |
| WeatherAPI | Current weather and forecast data |
| XMLHttpRequest | Loads configuration and language data |
| Fetch API | Retrieves weather information |
| JSON | Language mappings and API responses |

## 🏗️ How It Works

1. **Enter a City:** The user provides a city name in the search field.
2. **Choose a Language:** The user selects a preferred language from the dropdown.
3. **Request Weather Data:** JavaScript requests forecast information from WeatherAPI.
4. **Process the Response:** The application extracts location, current conditions, and forecast details.
5. **Display Results:** Weather information is rendered in a structured table within the page.
6. **Handle Invalid Searches:** The application displays an alert if the returned information cannot be processed.

## 📊 Weather Information Displayed

| Category | Information |
|---|---|
| Location | City, region, and country |
| Geographic Data | Latitude and longitude |
| Current Conditions | Weather description and last-updated time |
| Temperature | Celsius and Fahrenheit |
| Wind | Wind speed in km/h |
| Humidity | Current and forecast humidity |
| Forecast | Weather conditions for three days |
| Sun Information | Sunrise and sunset timings |

## 📂 Project Structure

The weather application is located inside a nested project directory.

```text
CBTCIP/
└── Folk-Weather-main/
    └── Folk-Weather-main/
        ├── index.html
        ├── index.js
        ├── CSS/
        │   ├── desktop.css
        │   ├── mobile.css
        │   ├── Fonts/
        │   └── Images/
        ├── support/
        │   └── languages.json
        ├── LICENSE
        └── README.md
```

The repository also contains a separate To-Do List folder.

## ⚙️ Installation and Setup

### Prerequisites

- A modern web browser
- Git
- A code editor such as VS Code
- A WeatherAPI account and API key

### Step 1: Clone the repository

```bash
git clone https://github.com/sumitgole011/CBTCIP.git
cd CBTCIP
```

### Step 2: Navigate to the weather application

```bash
cd Folk-Weather-main/Folk-Weather-main
```

### Step 3: Configure WeatherAPI

The application currently reads its API key from:

```text
support/api_key.env
```

The repository's JavaScript expects this configuration file to contain the WeatherAPI key.

Obtain a key from [WeatherAPI](https://www.weatherapi.com/) and configure the application accordingly.

**Security note:** Avoid committing API keys to a public repository. For a safer public deployment, move secret handling to a backend or serverless function and keep the key in environment variables.

### Step 4: Launch the application

Open `index.html` directly in your browser, or use the VS Code **Live Server** extension.

The application does not require a Python backend in its current implementation.

## 🌐 Multilingual Experience

Folk-Weather includes a language mapping file at `support/languages.json`. It provides language options including English, Hindi, Marathi, Bengali, Tamil, Telugu, French, Spanish, German, Japanese, and more.

The selected language is used when requesting weather data from the API, where supported.

## 🧠 Skills Demonstrated

- Frontend web development
- JavaScript DOM manipulation
- Working with asynchronous API requests
- JSON parsing and data rendering
- API integration
- Responsive web design
- Dynamic language selection
- Error handling for user input
- Organizing assets and frontend code

## 🔮 Future Improvements

- 🌤️ Add more detailed weather icons and condition cards.
- 📍 Support browser-based location detection with user permission.
- 🔎 Add autocomplete for city searches.
- 📈 Visualize temperature changes using charts.
- ⚠️ Display severe weather alerts where supported.
- 🔐 Secure API credentials through a backend proxy.
- 🌙 Add dark mode and user preferences.
- 🚀 Deploy the application with GitHub Pages or another static hosting service, after addressing API-key security.

## 👨‍💻 Author

**Sumit Gole**

- GitHub: [@sumitgole011](https://github.com/sumitgole011)
- Repository: [CBTCIP](https://github.com/sumitgole011/CBTCIP)

---

<p align="center">
  <strong>Know the weather. Plan your day. Explore the world. 🌦️</strong>
</p>
