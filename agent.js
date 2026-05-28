import fs from 'fs';
import 'dotenv/config';

const API_KEY = process.env.FLOE_API_KEY;
console.log("DEBUG: Your API Key starts with:", API_KEY ? API_KEY.substring(0, 10) : "NOT FOUND");

// The USDC/USDC Market ID from your successful scan
const MARKETS = [
    "0x5027ae5ed5c85380c5dfa34a79915f41f139f4e859f56d15a6f958ea6b662820"
];

async function runBorrowCircuit() {
    console.log("🚀 Starting $1.50 Test Circuit...");

    for (const mId of MARKETS) {
        console.log(`\n🔎 Testing Market: ${mId}`);

        /**
         * AUDIT NOTE: 
         * Borrowing $1.50 with $2.00 Collateral.
         * Using 6 decimal places (1,500,000) for USDC.
         */
        const requestBody = {
            borrowAmount: "1500000",        
            collateralAmount: "2000000",    
            asset: "USDC",
            marketId: mId,
            maxInterestRateBps: "2000",
            duration: "2160000"
        };

        try {
            const response = await fetch("https://credit-api.floelabs.xyz/v1/credit/instant-borrow", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(requestBody)
            });

            const data = await response.json();

            if (response.ok) {
                console.log("✅ Success! Intent Registered.");
                console.log("Full Response:", JSON.stringify(data, null, 2));
                
                // Log success to your audit file
                const successLog = `\n[${new Date().toLocaleString()}] SUCCESS: $1.50 Circuit - Status: ${data.status}`;
                fs.appendFileSync('audit_log.txt', successLog);
            } else {
                console.log(`❌ Error [${response.status}] for ${mId}:`, data.error || JSON.stringify(data));
                
                const logEntry = `\n[${new Date().toLocaleString()}] MARKET: ${mId} - ERROR: ${data.error || "Unknown Error"} - Status: ${data.status}`;
                fs.appendFileSync('audit_log.txt', logEntry);
            }
        } catch (err) {
            console.error("💥 System Error:", err.message);
        }
    }
}

runBorrowCircuit();