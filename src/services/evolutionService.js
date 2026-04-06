import axios from "axios";

export const sendWhatsAppMessage = async (number, text) => {
    try {
        const url = `${process.env.EVOLUTION_API_URL}/message/sendText/${process.env.EVOLUTION_INSTANCE}`;

        const payload = {
            number,
            text
        };

        const headers = {
            apikey: process.env.EVOLUTION_API_KEY,
            "Content-Type": "application/json"
        };

        const response = await axios.post(url, payload, { headers });

        return response.data;
    } catch (error) {
        console.error(
            "Erro ao enviar mensagem via Evolution:",
            error.response?.data || error.message
        );
        throw error;
    }
};