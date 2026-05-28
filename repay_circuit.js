import fs from 'fs';
import 'dotenv/config';

const API_KEY = process.env.FLOE_API_KEY;
console.log("DEBUG: Your API Key starts with:", API_KEY ? API_KEY.substring(0, 10) : "NOT FOUND");

async function runRepayCircuit() {
    console.log("🚀 Starting Repayment Circuit...");

    const endpoint = "https://credit-api.floelabs.xyz/v1/credit/repay";

    const requestBody = {
        asset: "USDC",
        amount: "MAX",
        // Replace this placeholder with the actual ID from your dashboard or previous logs
        loanId: "PASTE_YOUR_LOAN_ID_HERE" 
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

        const rawText = await response.text();

        if (response.ok) {
            console.log("✅ Success! Credit Line Repaid and Collateral Unlocked.");
            console.log("\n--- Raw Response Snippet ---");
            console.log(rawText.substring(0, 500) + "...");
            
            const successLog = `\n[${new Date().toLocaleString()}] SUCCESS: Repayment Circuit Executed.`;
            fs.appendFileSync('audit_log.txt', successLog);
        } else {
            console.log(`❌ Error [${response.status}]:\n`, rawText.substring(0, 500) + "...");
            
            const logEntry = `\n[${new Date().toLocaleString()}] ERROR: Repayment Failed - Status: ${response.status}`;
            fs.appendFileSync('audit_log.txt', logEntry);
        }
    } catch (err) {
        console.error("💥 System Error:", err.message);
    }
}

runRepayCircuit();