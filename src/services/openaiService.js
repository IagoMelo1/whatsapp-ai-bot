import axios from "axios";

export const generateAIResponse = async (userMessage) => {
    try {
        const response = await axios.post(
            "https://api.openai.com/v1/responses",
            {
                model: "gpt-4.1-mini",
                input: `Responda em português de forma curta, clara e útil: ${userMessage}`
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const output = response.data?.output || [];
        const messageItem = output.find((item) => item.type === "message");
        const content = messageItem?.content || [];
        const textItem = content.find((item) => item.type === "output_text");
        const text = textItem?.text;

        return text || "Desculpe, não consegui responder agora.";
    } catch (error) {
        console.error("Erro OpenAI:", error.response?.data || error.message);
        throw error;
    }
};