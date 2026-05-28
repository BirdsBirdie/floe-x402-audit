const fetch = require('node-fetch');

console.log(">>> THE SCRIPT IS AWAKE <<<");

async function runTest() {
    try {
        const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
        const data = await response.json();
        console.log("SUCCESS: Found the space photo!");
        console.log("URL: " + data.url);
    } catch (err) {
        console.log("FAILURE: Something went wrong -> " + err.message);
    }
}

runTest();
console.log(">>> THE SCRIPT HAS REACHED THE END <<<");