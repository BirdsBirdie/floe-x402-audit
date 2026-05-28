const fetch = require('node-fetch');

console.log("--- TERMINAL IS COMMUNICATING ---");

async function getWisdom() {
    try {
        const res = await fetch('https://api.adviceslip.com/advice');
        const data = await res.json();
        console.log("\nSUCCESS! Your advice is:");
        console.log(">> " + data.slip.advice + " <<\n");
    } catch (err) {
        console.log("Connection error: " + err.message);
    }
}

getWisdom();