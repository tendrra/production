import { google } from "@ai-sdk/google";
import { groq } from "@ai-sdk/groq";
import { createOpenAI, openai } from "@ai-sdk/openai";
import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from "ai";

// ---- MIDDLEWARE ----
const middleware = extractReasoningMiddleware({
  tagName: "reasoning",
  separator: "\n",
});

export const huggingface = createOpenAI({
  baseURL: "https://router.huggingface.co/v1",
  apiKey: process.env.HF_TOKEN,
});

// ---- INTERFACES ----
export interface ModelDefinition {
  id: string;
  name: string;
  provider: "openai" | "google" | "groq" | "huggingface" | "custom";
  reasoning?: boolean;
  default?: boolean;
  systemPrompt: string; // 👈 required for every model
}

// ---- PROVIDERS ----
export const tendrra = customProvider({
  languageModels: {
    "tendrra-default": openai("gpt-4o"),
    "tenddra-nano": wrapLanguageModel({
      model: openai.responses("gpt-5-nano"),
      middleware,
    }),
    "deepseek-r1-distill-llama-70b": wrapLanguageModel({
      middleware: extractReasoningMiddleware({ tagName: "think" }),
      model: groq("deepseek-r1-distill-llama-70b"),
    }),
    "ather-reasoning-high": wrapLanguageModel({
      model: openai.responses("gpt-5-mini"),
      middleware,
    }),
    "gemini-2.0-flash": wrapLanguageModel({
      model: google("gemini-1.5-flash-latest"),
      middleware,
    }),
  },
});

// ---- MODELS LIST ----
export const models: ModelDefinition[] = [
  {
    id: "tendrra-default",
    name: "Tendrra Default (GPT-4o)",
    provider: "openai",
    default: true,
    systemPrompt: "You are Tendrra’s default assistant, optimized for helpful and safe responses.",
  },
  {
    id: "tenddra-nano",
    name: "Tendrra-Nano (Mini)",
    provider: "openai",
    reasoning: true,
    systemPrompt: "You are Tendrra-Nano, a lightweight reasoning model. Focus on concise and efficient reasoning.",
  },
  {
    id: "ather-reasoning-high",
    name: "Ather Reasoning High",
    provider: "openai",
    reasoning: true,
    systemPrompt: "You are Ather Reasoning High. Provide deep, structured reasoning and detailed explanations.",
  },
  {
    id: "gemini-2.0-flash",
    name: "Gemini 2.0 Flash",
    provider: "google",
    systemPrompt: "You are Gemini Flash, optimized for fast and creative tasks. Prioritize speed while staying accurate.",
  },
  {
    id: "deepseek-r1-distill-llama-70b",
    name: "DeepSeek-R1 Llama 70B",
    provider: "groq",
    reasoning: true,
    systemPrompt: "You are DeepSeek Llama-70B, a reasoning-focused model. Provide step-by-step explanations with clarity.",
  },
];

// ---- TYPES ----
export type ModelID = (typeof models)[number]["id"];

// ---- DEFAULT ----
export const DEFAULT_MODEL: ModelID =
  (models.find((m) => m.default) ?? models[0]).id;
