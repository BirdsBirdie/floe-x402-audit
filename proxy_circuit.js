import fs from 'fs';
import 'dotenv/config';

const API_KEY = process.env.FLOE_API_KEY;
console.log("DEBUG: Your API Key starts with:", API_KEY ? API_KEY.substring(0, 10) : "NOT FOUND");

async function runRealX402Circuit() {
    console.log("🚀 Starting Production Proxy x402 Circuit...");

    // We use the actual production API from the Gitbook
    const endpoint = "https://credit-api.floelabs.xyz/v1/proxy/fetch";

    const requestBody = {
        // You can put any URL here that Floe's facilitator supports
        url: "https://news.ycombinator.com" 
    };

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestBody)
        });

        // Read the response as raw text first to bypass the JSON parsing crash
        const rawText = await response.text();

        if (response.ok) {
            console.log("✅ Success! Proxied Call Executed.");
            console.log("\n--- Raw Response Snippet ---");
            console.log(rawText.substring(0, 500) + "...");
            
            const successLog = `\n[${new Date().toLocaleString()}] SUCCESS: Production Proxy Circuit Completed.`;
            fs.appendFileSync('audit_log.txt', successLog);
        } else {
            // If it errors, print the raw text so we can read the server's HTML error page
            console.log(`❌ Error [${response.status}]:\n`, rawText.substring(0, 500) + "...");
            
            const logEntry = `\n[${new Date().toLocaleString()}] ERROR: Proxy Circuit Failed - Status: ${response.status}`;
            fs.appendFileSync('audit_log.txt', logEntry);
        }
    } catch (err) {
        console.error("💥 System Error:", err.message);
    }
}

runRealX402Circuit();