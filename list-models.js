const API_KEY = "AIzaSyBU-uAeVWoPNVAeVC0EnRiu15bTqz6TCEQ";

async function listModels() {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.models) {
            console.log("Available Models:");
            data.models.forEach(m => console.log(`- ${m.name}`));
        } else {
            console.error("No models found or error:", data);
        }
    } catch (error) {
        console.error("Fetch error:", error);
    }
}

listModels();
