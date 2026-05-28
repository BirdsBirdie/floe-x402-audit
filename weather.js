async function checkWeather() {
    // Exact grid coordinates for Anderson, IN
    const url = 'https://api.weather.gov/gridpoints/IND/72,96/forecast';

    try {
        const response = await fetch(url, {
            // NWS requires a User-Agent header so they know who is calling
            headers: { 'User-Agent': 'AndersonWeatherBot (contact@example.com)' }
        });
        const data = await response.json();

        // periods[0] is the very latest forecast info
        const current = data.properties.periods[0];

        console.log("\n=== ANDERSON HOURLY WATCH ===");
        console.log(`Time:     ${new Date().toLocaleTimeString()}`);
        console.log(`Current:  ${current.name}`);
        console.log(`Temp:     ${current.temperature}°${current.temperatureUnit}`);
        console.log(`Outlook:  ${current.shortForecast}`);
        console.log("==============================");

    } catch (error) {
        console.error("Could not reach weather station:", error);
    }
}

// Run right now when you start the script
checkWeather();

// Check every 1 hour (3,600,000 milliseconds)
setInterval(checkWeather, 10000);