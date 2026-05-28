async function getSpaceWisdom() {
    try {
        const adviceRes = await fetch('https://api.adviceslip.com/advice');
        const adviceData = await adviceRes.json();
        const wisdom = adviceData.slip.advice;

        const nasaRes = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
        const nasaData = await nasaRes.json();
        const spaceUrl = nasaData.url;

        console.log("\n--- YOUR UNIVERSAL TRUTH ---");
        console.log(`WISDOM: "${wisdom}"`);
        console.log(`VIEWING FROM: ${spaceUrl}`);
        console.log("----------------------------\n");

    } catch (error) {
        console.error("The universe is silent:", error);
    }
}

getSpaceWisdom();