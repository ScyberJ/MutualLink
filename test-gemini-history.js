const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyBU-uAeVWoPNVAeVC0EnRiu15bTqz6TCEQ";

async function main() {
    console.log("Initializing Gemini Client...");
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({
        model: "gemini-2.0-flash",
        systemInstruction: "You are a helpful bot."
    });

    // Simulate App Logic
    const history = [
        { role: 'model', parts: [{ text: "Hello! I'm your Old Mutual virtual assistant." }] }
    ];
    const message = "hello";

    console.log("\n--- TEST: Chat History Simulation ---");
    try {
        const chat = model.startChat({
            history: history,
        });
        console.log("Chat started. Sending message...");
        const result = await chat.sendMessage(message);
        console.log("Success:", await result.response.text());
    } catch (error) {
        console.error("Test Failed:", error);
    }
}

main();
