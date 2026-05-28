async function getMarketUpdate() {
    const coins = 'bitcoin,ethereum,solana';
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coins}&vs_currencies=usd`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // SAFETY CHECK: If data doesn't have bitcoin, we got rate-limited
        if (!data.bitcoin) {
            console.log(`[${new Date().toLocaleTimeString()}] CoinGecko is busy... retrying soon.`);
            return; 
        }

        console.log("\n=== CURRENT CRYPTO PRICES ===");
        console.log(`Bitcoin:  $${data.bitcoin.usd.toLocaleString()}`);
        console.log(`Ethereum: $${data.ethereum.usd.toLocaleString()}`);
        console.log(`Solana:   $${data.solana.usd.toLocaleString()}`);
        console.log("==============================");
        console.log(`Last checked: ${new Date().toLocaleTimeString()}`);
    } catch (error) {
        console.log("Connection hiccup... will try again in 10s.");
    }
}

getMarketUpdate();
setInterval(getMarketUpdate, 15000); // Changed to 15s to be "nicer" to their server