// app/api/chat/route.ts
import { DEFAULT_MODEL, ModelID, models, tendrra } from "@/ai/providers";

import {
  convertToModelMessages,
  createUIMessageStream,
  JsonToSseTransformStream,
  smoothStream,
  stepCountIs,
  streamText,
  UIMessage,
} from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    // Get authorization header


    const { messages, model, chatId }: {
      messages: Array<UIMessage>;
      model: ModelID;
      chatId?: string;
    } = await req.json();


    // ✅ validate model or fallback
    const selectedModel =
      models.find((m) => m.id === model) ??
      models.find((m) => m.id === DEFAULT_MODEL)!;

    // convert UI messages → model messages
    const prompt = convertToModelMessages(messages);

    const streamStartTime = Date.now();

    const stream = createUIMessageStream({
      execute: async ({ writer: dataStream }) => {
        const result = streamText({
          model: tendrra.languageModel(selectedModel.id),
          messages: prompt,
          system: selectedModel.systemPrompt, // ✅ system prompt from model definition
          providerOptions: {
            openai: {
              ...(selectedModel.id.includes("tenddra-nano")
                ? {
                  include: ["reasoning.encrypted_content"],
                  reasoningEffort: "high",
                  reasoningSummary: "detailed",
                  parallelToolCalls: false,
                  strictJsonSchema: false,
                  serviceTier: "flex",
                  textVerbosity: "medium",
                }
                : {}),
            },
          },
          stopWhen: stepCountIs(3),
          maxRetries: 10,
          toolChoice: "auto",
          activeTools: [],
          experimental_transform: smoothStream({
            chunking: "word",
            delayInMs: 140,
          }),
          tools: {},
          onFinish: (event) => {
            console.log("Finish reason:", event.finishReason);
            console.log("Steps:", event.steps);
            console.log("Reasoning:", event.reasoning);
            console.log(
              "Message content:",
              event.response.messages[event.response.messages.length - 1].content
            );
            console.log("Response Body:", event.response.body);
            console.log("Provider metadata:", event.providerMetadata);
            console.log("Sources:", event.sources);
            console.log("Usage:", event.usage);
          },
        });

        dataStream.merge(
          result.toUIMessageStream({
            sendReasoning: true,
            messageMetadata: ({ part }) => {
              if (part.type === "finish") {
                const processingTime = Date.now() - streamStartTime;
                return {
                  model: selectedModel.id,
                  completionTime: processingTime,
                  createdAt: new Date().toISOString(),
                  totalTokens: part.totalUsage?.totalTokens ?? null,
                  inputTokens: part.totalUsage?.inputTokens ?? null,
                  outputTokens: part.totalUsage?.outputTokens ?? null,
                };
              }
            },
          })
        );
      },
      onError: (error) => {
        console.error("Error:", error);
        if (error instanceof Error && error.message.includes("Rate Limit")) {
          return "Oops, you have reached the rate limit! Please try again later.";
        }
        return "Oops, an error occurred!";
      },
      onFinish: async ({ messages }) => {
        // TODO: Save messages to database if needed
      },
    });

    return new Response(stream.pipeThrough(new JsonToSseTransformStream()));
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}