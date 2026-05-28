const fetch = require('node-fetch');

console.log("--- SCRIPT STARTING ---");

async function getAdvice() {
    try {
        const response = await fetch('https://api.adviceslip.com/advice');
        const data = await response.json();
        
        console.log("\nDAILY WISDOM:");
        console.log(data.slip.advice);
        console.log("\n--- SCRIPT FINISHED ---");
    } catch (error) {
        console.log("ERROR OCCURRED: " + error.message);
    }
}

getAdvice();