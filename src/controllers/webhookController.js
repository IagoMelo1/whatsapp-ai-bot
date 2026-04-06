import { saveConversation } from "../services/conversationService.js";
import { generateAIResponse } from "../services/openaiService.js";
import { sendWhatsAppMessage } from "../services/evolutionService.js";

export const receiveWebhook = async (req, res) => {
    try {
        console.log("Webhook recebido:");
        console.dir(req.body, { depth: null });

        const fromMe = req.body?.data?.key?.fromMe;
        const remoteJid = req.body?.data?.key?.remoteJid || "";
        const userMessage =
            req.body?.data?.message?.conversation ||
            req.body?.data?.message?.extendedTextMessage?.text ||
            "";

        if (fromMe) {
            return res.status(200).json({
                ignored: true,
                reason: "Mensagem enviada pelo próprio bot"
            });
        }

        if (!remoteJid || !userMessage) {
            return res.status(200).json({
                ignored: true,
                reason: "Evento sem mensagem de texto válida"
            });
        }

        const phone = remoteJid.replace("@s.whatsapp.net", "").replace(/\D/g, "");

        const aiResponse = await generateAIResponse(userMessage);

        await saveConversation({
            phone,
            message: userMessage,
            response: aiResponse
        });

        await sendWhatsAppMessage(phone, aiResponse);

        return res.status(200).json({
            success: true,
            phone,
            userMessage,
            aiResponse
        });
    } catch (error) {
        console.error("Erro completo no webhook:");
        console.error(error.response?.data || error.message || error);

        return res.status(500).json({
            success: false,
            error: "Erro ao processar webhook"
        });
    }
};