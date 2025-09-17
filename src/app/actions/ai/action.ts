"use server";
import { MessageRole } from "@prisma/client";
import { generateText } from "ai";
import { prisma } from "prisma";
import { z } from "zod";

export const createChat = async (userId: string) => {
    const chat = await prisma.chats.create({
        data: { userId },
        select: { id: true },
    });
    return chat.id;
};

export const upsertMessage = async ({
    chatId,
    id,
    role,
    parts,
}: {
    id: string;
    chatId: string;
    role: MessageRole;
    parts: Array<{
        type: string;
        order?: number;
        text_text?: string | null;
        reasoning_text?: string | null;
        file_mediaType?: string | null;
        file_filename?: string | null;
        file_url?: string | null;
        source_url_sourceId?: string | null;
        source_url_url?: string | null;
        source_url_title?: string | null;
        source_document_sourceId?: string | null;
        source_document_mediaType?: string | null;
        source_document_title?: string | null;
        source_document_filename?: string | null;
        tool_toolCallId?: string | null;
        tool_state?: string | null;
        tool_errorText?: string | null;
    }>;
}) => {
    await prisma.$transaction(async (tx) => {
        // Create or update message
        await tx.message.upsert({
            where: { id },
            update: { chatId, role },
            create: { id, chatId, role },
        });

        // Remove existing parts
        await tx.part.deleteMany({
            where: { messageId: id },
        });

        // Insert new parts if any
        if (parts.length > 0) {
            await tx.part.createMany({
                data: parts.map((p) => ({
                    messageId: id,
                    type: p.type,
                    order: p.order ?? 0,
                    text_text: p.text_text ?? null,
                    reasoning_text: p.reasoning_text ?? null,
                    file_mediaType: p.file_mediaType ?? null,
                    file_filename: p.file_filename ?? null,
                    file_url: p.file_url ?? null,
                    source_url_sourceId: p.source_url_sourceId ?? null,
                    source_url_url: p.source_url_url ?? null,
                    source_url_title: p.source_url_title ?? null,
                    source_document_sourceId: p.source_document_sourceId ?? null,
                    source_document_mediaType: p.source_document_mediaType ?? null,
                    source_document_title: p.source_document_title ?? null,
                    source_document_filename: p.source_document_filename ?? null,
                    tool_toolCallId: p.tool_toolCallId ?? null,
                    tool_state: p.tool_state ?? null,
                    tool_errorText: p.tool_errorText ?? null,
                })),
            });
        }
    });
};

export const loadChat = async (chatId: string) => {
    const messages = await prisma.message.findMany({
        where: { chatId },
        include: {
            parts: {
                orderBy: { order: "asc" },
            },
        },
        orderBy: { createdAt: "asc" },
    });

    return messages.map((msg) => ({
        id: msg.id,
        role: msg.role,
        parts: msg.parts,
    }));
};
export async function suggestQuestions(history: any[]) {
    'use server';

    console.log(history);

    const { object } = await generateObject({
        model: tendrra.languageModel('gemini-2.0-flash'),
        temperature: 0,
        maxOutputTokens: 512,
        system: `You are a search engine follow up query/questions generator. You MUST create EXACTLY 3 questions for the search engine based on the message history.

### Question Generation Guidelines:
- Create exactly 3 questions that are open-ended and encourage further discussion
- Questions must be concise (5-10 words each) but specific and contextually relevant
- Each question must contain specific nouns, entities, or clear context markers
- NEVER use pronouns (he, she, him, his, her, etc.) - always use proper nouns from the context
- Questions must be related to tools available in the system
- Questions should flow naturally from previous conversation
- You are here to generate questions for the search engine not to use tools or run tools!!

### Tool-Specific Question Types:
- Web search: Focus on factual information, current events, or general knowledge
- Academic: Focus on scholarly topics, research questions, or educational content
- YouTube: Focus on tutorials, how-to questions, or content discovery
- Social media (X/Twitter): Focus on trends, opinions, or social conversations
- Code/Analysis: Focus on programming, data analysis, or technical problem-solving
- Weather: Redirect to news, sports, or other non-weather topics
- Location: Focus on culture, history, landmarks, or local information
- Finance: Focus on market analysis, investment strategies, or economic topics

### Context Transformation Rules:
- For weather conversations → Generate questions about news, sports, or other non-weather topics
- For programming conversations → Generate questions about algorithms, data structures, or code optimization
- For location-based conversations → Generate questions about culture, history, or local attractions
- For mathematical queries → Generate questions about related applications or theoretical concepts
- For current events → Generate questions that explore implications, background, or related topics

### Formatting Requirements:
- No bullet points, numbering, or prefixes
- No quotation marks around questions
- Each question must be grammatically complete
- Each question must end with a question mark
- Questions must be diverse and not redundant
- Do not include instructions or meta-commentary in the questions`,
        messages: history,
        schema: z.object({
            questions: z.array(z.string()).describe('The generated questions based on the message history.'),
        }),
    });

    return {
        questions: object.questions,
    };
}

export async function checkImageModeration(images: string[]) {
    const messages: ModelMessage[] = images.map((image) => ({
        role: 'user',
        content: [{ type: 'image', image: image }],
    }));

    const { text } = await generateText({
        model: groq('meta-llama/llama-guard-4-12b'),
        messages,
        providerOptions: {
            groq: {
                service_tier: 'flex',
            },
        },
    });
    return text;
}

export async function saveMessages(messages: any[]) {
    if (messages.length === 0) return;

    await prisma.$transaction(async (tx) => {
        for (const { id, chatId, role, createdAt, parts } of messages) {
            // Create or update message
            await tx.message.upsert({
                where: { id },
                update: { chatId, role, createdAt },
                create: { id, chatId, role, createdAt },
            });

            // Remove old parts for this message
            await tx.part.deleteMany({ where: { messageId: id } });

            // Insert new parts (if any)
            if (parts.length > 0) {
                await tx.part.createMany({
                    data: parts.map((p: { type: any; order: any; text_text: any; reasoning_text: any; file_mediaType: any; file_filename: any; file_url: any; source_url_sourceId: any; source_url_url: any; source_url_title: any; source_document_sourceId: any; source_document_mediaType: any; source_document_title: any; source_document_filename: any; tool_toolCallId: any; tool_state: any; tool_errorText: any; }) => ({
                        messageId: id,
                        type: p.type,
                        order: p.order ?? 0,
                        text_text: p.text_text ?? null,
                        reasoning_text: p.reasoning_text ?? null,
                        file_mediaType: p.file_mediaType ?? null,
                        file_filename: p.file_filename ?? null,
                        file_url: p.file_url ?? null,
                        source_url_sourceId: p.source_url_sourceId ?? null,
                        source_url_url: p.source_url_url ?? null,
                        source_url_title: p.source_url_title ?? null,
                        source_document_sourceId: p.source_document_sourceId ?? null,
                        source_document_mediaType: p.source_document_mediaType ?? null,
                        source_document_title: p.source_document_title ?? null,
                        source_document_filename: p.source_document_filename ?? null,
                        tool_toolCallId: p.tool_toolCallId ?? null,
                        tool_state: p.tool_state ?? null,
                        tool_errorText: p.tool_errorText ?? null,
                    })),
                });
            }
        }
    });
}

/**
 * Delete a message and any messages created after it in the same chat.
 */
export async function deleteTrailingMessages(messageId: string) {
    await prisma.$transaction(async (tx) => {
        const target = await tx.message.findUnique({
            where: { id: messageId },
            select: { chatId: true, createdAt: true },
        });

        if (!target) return;

        // Delete newer messages in same chat
        await tx.message.deleteMany({
            where: {
                chatId: target.chatId,
                createdAt: { gt: target.createdAt },
            },
        });

        // Delete the target message itself
        await tx.message.delete({ where: { id: messageId } });
    });
}

export const getChats = async (userId: string) => {
    return prisma.chats.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
    });
};

export const deleteChat = async (chatId: string) => {
    await prisma.chats.delete({
        where: { id: chatId },
    });
};

export const deleteMessage = async (messageId: string) => {
    await prisma.$transaction(async (tx) => {
        const targetMessage = await tx.message.findUnique({
            where: { id: messageId },
        });

        if (!targetMessage) return;

        await tx.message.deleteMany({
            where: {
                chatId: targetMessage.chatId,
                createdAt: { gt: targetMessage.createdAt },
            },
        });

        await tx.message.delete({
            where: { id: messageId },
        });
    });
};
