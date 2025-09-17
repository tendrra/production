import { tendrra } from '@/ai/providers';
import { browserTool } from '@/ai/tools/browser';
import { convertToModelMessages, streamText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = await streamText({
    model: tendrra.languageModel('tenddra-nano'),
    messages: convertToModelMessages(messages),
    tools: {
      browser: browserTool,
    },
  });

  return result.toAIStreamResponse();
}