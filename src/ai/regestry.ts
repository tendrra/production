import { groq } from "@ai-sdk/groq";
import { openai } from "@ai-sdk/openai";
import { createProviderRegistry } from "ai";
import { tendrra } from "./providers";
const registry = createProviderRegistry(
  {
    groq,
    openai,
    tendrra,
  },
  { separator: ' > ' },
);

// Now you can use the custom separator
const defaultmodel = registry.languageModel('groq > deepseek-r1-distill-llama-70b');