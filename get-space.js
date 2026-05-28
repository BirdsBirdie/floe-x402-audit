const fetch = require('node-fetch');

async function getSpaceImage() {
    console.log("1. Script Started...");
    try {
        const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
        console.log("2. Response received from NASA...");
        const data = await response.json();
        
        console.log("\n--- NASA DATA ---");
        console.log("Title: " + data.title);
        console.log("URL:   " + data.url);
        console.log("-----------------\n");
    } catch (error) {
        console.error("3. ERROR:", error);
    }
}

getSpaceImage(); 