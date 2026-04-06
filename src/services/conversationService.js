import prisma from "../lib/prisma.js";

export const saveConversation = async ({ phone, message, response }) => {
    let contact = await prisma.contact.findUnique({
        where: { phone }
    });

    if (!contact) {
        contact = await prisma.contact.create({
            data: { phone }
        });
    }

    await prisma.conversation.create({
        data: {
            contactId: contact.id,
            userMessage: message,
            botResponse: response
        }
    });
};