import fs from 'fs';
import 'dotenv/config';

const API_KEY = process.env.FLOE_API_KEY;
console.log("DEBUG: Your API Key starts with:", API_KEY ? API_KEY.substring(0, 10) : "NOT FOUND");

async function runTavilySearchCircuit() {
    console.log("🚀 Starting Tavily x402 Search Circuit...");

    // The query the agent is paying to search for
    const requestBody = {
        query: "latest x402 protocol updates",
        max_results: 3
    };

    try {
        // Notice the URL: Floe routes the call and handles the payment automatically
        const response = await fetch("https://api.tavily.x402.floe.run/search", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestBody)
        });

        // The response will include both the search results and the x402 payment receipt
        const data = await response.json();

        if (response.ok) {
            console.log("✅ Success! Paid x402 Search Executed.");
            console.log("\n--- Search Results ---");
            console.log(JSON.stringify(data, null, 2));
            
            const successLog = `\n[${new Date().toLocaleString()}] SUCCESS: Tavily Search Circuit Completed.`;
            fs.appendFileSync('audit_log.txt', successLog);
        } else {
            console.log(`❌ Error [${response.status}]:`, data.error || JSON.stringify(data));
            
            const logEntry = `\n[${new Date().toLocaleString()}] ERROR: Tavily Search Failed - Status: ${response.status}`;
            fs.appendFileSync('audit_log.txt', logEntry);
        }
    } catch (err) {
        console.error("💥 System Error:", err.message);
    }
}

runTavilySearchCircuit();