const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyBU-uAeVWoPNVAeVC0EnRiu15bTqz6TCEQ";

async function main() {
    try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        // Not directly exposed in helper, but we can try a known stable model or just handle the error.
        // For this script, let's try 'gemini-pro' which is the standard.
        console.log("Trying gemini-pro...");
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent("Hello");
        console.log("Success with gemini-pro:", await result.response.text());
    } catch (error) {
        console.error("gemini-pro failed:", error.message);
    }

    try {
        console.log("Trying gemini-1.0-pro...");
        const genAI = new GoogleGenerativeAI(API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
        const result = await model.generateContent("Hello");
        console.log("Success with gemini-1.0-pro:", await result.response.text());
    } catch (error) {
        console.error("gemini-1.0-pro failed:", error.message);
    }
}

main();
