import fs from 'fs';
import 'dotenv/config';

const API_KEY = process.env.FLOE_API_KEY;
console.log("DEBUG: Your API Key starts with:", API_KEY ? API_KEY.substring(0, 10) : "NOT FOUND");

async function runFirecrawlCircuit() {
    console.log("🚀 Starting Firecrawl x402 Scrape Circuit...");

    const requestBody = {
        url: "https://news.ycombinator.com",
        formats: ["markdown"]
    };

    try {
        const response = await fetch("https://api.firecrawl.x402.floe.run/v1/scrape", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestBody)
        });

        const data = await response.json();

        if (response.ok) {
            console.log("✅ Success! Paid Firecrawl x402 Scrape Executed.");
            console.log("\n--- Firecrawl Response Snippet ---");
            
            // Firecrawl returns a markdown property, logging a substring so it doesn't flood your terminal
            console.log(data.markdown ? data.markdown.substring(0, 500) + "..." : "No markdown returned.");
            
            // Check for the Floe payment receipt
            if (data._floe) {
                console.log("\nFloe Receipt:", JSON.stringify(data._floe, null, 2));
                const successLog = `\n[${new Date().toLocaleString()}] SUCCESS: Firecrawl Scrape Circuit - Cost: $${data._floe.cost_usd}`;
                fs.appendFileSync('audit_log.txt', successLog);
            } else {
                console.log("\n⚠️ Warning: Scrape succeeded, but no _floe receipt was attached to the response.");
            }
            
        } else {
            console.log(`❌ Error [${response.status}]:`, data.error || JSON.stringify(data));
            
            const logEntry = `\n[${new Date().toLocaleString()}] ERROR: Firecrawl Scrape Failed - Status: ${response.status}`;
            fs.appendFileSync('audit_log.txt', logEntry);
        }
    } catch (err) {
        console.error("💥 System Error:", err.message);
        console.error("🔍 Deep Cause:", err.cause || "No deeper cause provided");
    }
}

runFirecrawlCircuit();