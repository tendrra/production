import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function getCompletion(prompt: string) {
  const result = await streamText({
    model: openai('gpt-4-turbo'),
    prompt,
  });

  return result;
}
