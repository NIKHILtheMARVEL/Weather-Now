Weather Now
A simple and clean Weather App built using HTML, CSS, and JavaScript, which fetches real-time weather data from the OpenWeatherMap API. The app allows users to search for the current weather conditions of any city worldwide and displays temperature, humidity, and weather descriptions.

Features
Search for any city worldwide to get current weather data

Display temperature in Celsius (metric units)

Show weather condition descriptions (e.g., clear sky, clouds)

Display humidity percentage

Graceful error handling for invalid city names and network issues

Responsive and minimalistic UI with a modern style

Technologies Used
HTML5 for page structure

CSS3 for styling and responsive design

Vanilla JavaScript to fetch and display data dynamically

OpenWeatherMap API for weather data

How It Works
User enters a city name in the input field.

On clicking the Get Weather button, a JavaScript function triggers a fetch request to the OpenWeatherMap API.

The API responds with JSON data containing weather information for the requested city.

The app parses this data and displays temperature, weather conditions, and humidity on the page.

If the city is not found or the API returns an error, a friendly error message is shown.
