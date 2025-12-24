const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyBU-uAeVWoPNVAeVC0EnRiu15bTqz6TCEQ";

async function main() {
    console.log("Initializing Gemini Client...");
    const genAI = new GoogleGenerativeAI(API_KEY);

    // Test 1: Simple Prompt with gemini-2.0-flash
    try {
        console.log("\n--- TEST 1: gemini-2.0-flash (Simple) ---");
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent("Hello, can you hear me?");
        console.log("Success:", await result.response.text());
    } catch (error) {
        console.error("Test 1 Failed:", error);
    }

    // Test 2: System Instruction with gemini-2.0-flash
    try {
        console.log("\n--- TEST 2: gemini-2.0-flash (System Instruction) ---");
        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash",
            systemInstruction: "You are a helpful bot."
        });
        const result = await model.generateContent("Hello");
        console.log("Success:", await result.response.text());
    } catch (error) {
        console.error("Test 2 Failed:", error);
    }

    // Test 3: gemini-1.5-flash-latest (Backup)
    try {
        console.log("\n--- TEST 3: gemini-1.5-flash-latest ---");
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
        const result = await model.generateContent("Hello");
        console.log("Success:", await result.response.text());
    } catch (error) {
        console.error("Test 3 Failed:", error);
    }
}

main();
