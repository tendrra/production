import { tool } from 'ai';
import Exa from 'exa-js';
import { z } from 'zod';

export const exaAnswerTool = tool({
  description: 'Get direct answers to questions using Exa AI. Searches the web and provides AI-generated answers with citations.',
  inputSchema: z.object({
    question: z.string().describe('The question to answer using web search results.'),
    includeText: z.boolean().default(true).describe('Whether to include full text content from sources. Default is true.'),
    numResults: z.number().min(1).max(20).default(5).describe('Number of search results to use for generating the answer. Default is 5.'),
    includeDomains: z.array(z.string()).optional().describe('Array of domains to focus the search on (e.g., ["wikipedia.org", "britannica.com"]).'),
    excludeDomains: z.array(z.string()).optional().describe('Array of domains to exclude from search.'),
    startPublishedDate: z.string().optional().describe('Only use sources published after this date (YYYY-MM-DD format).'),
    endPublishedDate: z.string().optional().describe('Only use sources published before this date (YYYY-MM-DD format).'),
    outputSchema: z.object({
      type: z.literal('object'),
      properties: z.record(z.any()),
      required: z.array(z.string()).optional(),
      additionalProperties: z.boolean().optional(),
    }).optional().describe('JSON schema for structured answer output. If provided, the answer will be formatted according to this schema.'),
  }),
  execute: async ({
    question,
    includeText = true,
    numResults = 5,
    includeDomains,
    excludeDomains,
    startPublishedDate,
    endPublishedDate,
    outputSchema,
  }: {
    question: string;
    includeText?: boolean;
    numResults?: number;
    includeDomains?: string[];
    excludeDomains?: string[];
    startPublishedDate?: string;
    endPublishedDate?: string;
    outputSchema?: {
      type: 'object';
      properties: Record<string, any>;
      required?: string[];
      additionalProperties?: boolean;
    };
  }) => {
    try {
      if (!process.env.EXA_API_KEY) {
        return {
          error: 'EXA_API_KEY environment variable is not set',
          question,
          answer: null,
          citations: [],
        };
      }

      const exa = new Exa(process.env.EXA_API_KEY);

      console.log(`Getting answer from Exa AI for: "${question}"`);

      const start = Date.now();

      // Build answer options
      const answerOptions: any = {
        text: includeText,
        numResults,
      };

      // Add domain filters if provided
      if (includeDomains && includeDomains.length > 0) {
        answerOptions.includeDomains = includeDomains;
      }
      if (excludeDomains && excludeDomains.length > 0) {
        answerOptions.excludeDomains = excludeDomains;
      }

      // Add date filters if provided
      if (startPublishedDate) {
        answerOptions.startPublishedDate = startPublishedDate;
      }
      if (endPublishedDate) {
        answerOptions.endPublishedDate = endPublishedDate;
      }

      // Add output schema if provided
      if (outputSchema) {
        answerOptions.outputSchema = outputSchema;
      }

      // Get answer from Exa
      const result = await exa.answer(question, answerOptions);

      console.log(`Answer generated in ${(Date.now() - start) / 1000}s`);

      return {
        question,
        answer: result.answer,
        citations: result.citations?.map((citation: any) => ({
          title: citation.title,
          url: citation.url,
          author: citation.author || null,
          publishedDate: citation.publishedDate || null,
          text: citation.text || null,
          image: citation.image || null,
          favicon: citation.favicon || null,
        })) || [],
        responseTime: (Date.now() - start) / 1000,
        source: 'exa-answer',
        costDollars: result.costDollars || null,
      };

    } catch (error) {
      console.error('Exa answer error:', error);
      return {
        error: error instanceof Error ? error.message : 'Failed to get answer from Exa',
        question,
        answer: null,
        citations: [],
        responseTime: 0,
        source: 'exa-answer',
      };
    }
  },
});

export const exaSimilarTool = tool({
  description: 'Find content similar to a given URL using Exa AI. Useful for finding related articles, papers, or content.',
  inputSchema: z.object({
    url: z.string().url().describe('The URL to find similar content for.'),
    numResults: z.number().min(1).max(50).default(10).describe('Number of similar results to return. Default is 10.'),
    includeText: z.boolean().default(false).describe('Whether to include full text content of similar results. Default is false.'),
    excludeSourceDomain: z.boolean().default(true).describe('Whether to exclude results from the same domain as the source URL. Default is true.'),
    startPublishedDate: z.string().optional().describe('Only include results published after this date (YYYY-MM-DD format).'),
    endPublishedDate: z.string().optional().describe('Only include results published before this date (YYYY-MM-DD format).'),
    category: z.enum(['company', 'research paper', 'news', 'github', 'tweet', 'movie', 'song', 'personal site', 'pdf']).optional().describe('Filter similar results by content category.'),
  }),
  execute: async ({
    url,
    numResults = 10,
    includeText = false,
    excludeSourceDomain = true,
    startPublishedDate,
    endPublishedDate,
    category,
  }: {
    url: string;
    numResults?: number;
    includeText?: boolean;
    excludeSourceDomain?: boolean;
    startPublishedDate?: string;
    endPublishedDate?: string;
    category?: 'company' | 'research paper' | 'news' | 'github' | 'tweet' | 'movie' | 'song' | 'personal site' | 'pdf';
  }) => {
    try {
      if (!process.env.EXA_API_KEY) {
        return {
          error: 'EXA_API_KEY environment variable is not set',
          sourceUrl: url,
          results: [],
        };
      }

      const exa = new Exa(process.env.EXA_API_KEY);

      console.log(`Finding similar content to: ${url}`);

      const start = Date.now();

      // Build similar search options
      const similarOptions: any = {
        numResults,
        excludeSourceDomain,
      };

      // Add date filters if provided
      if (startPublishedDate) {
        similarOptions.startPublishedDate = startPublishedDate;
      }
      if (endPublishedDate) {
        similarOptions.endPublishedDate = endPublishedDate;
      }

      // Add category filter if provided
      if (category) {
        similarOptions.category = category;
      }

      let result;

      if (includeText) {
        // Use findSimilarAndContents if text content is needed
        result = await exa.findSimilarAndContents(url, {
          ...similarOptions,
          text: true,
        });
      } else {
        // Use basic findSimilar
        result = await exa.findSimilar(url, similarOptions);
      }

      console.log(`Found ${result.results.length} similar results in ${(Date.now() - start) / 1000}s`);

      return {
        sourceUrl: url,
        results: result.results.map((item: any) => ({
          title: item.title,
          url: item.url,
          publishedDate: item.publishedDate,
          author: item.author,
          text: item.text || null,
          image: item.image || null,
          favicon: item.favicon || null,
          id: item.id,
        })),
        totalResults: result.results.length,
        responseTime: (Date.now() - start) / 1000,
        source: 'exa-similar',
        costDollars: result.costDollars || null,
      };

    } catch (error) {
      console.error('Exa similar search error:', error);
      return {
        error: error instanceof Error ? error.message : 'Failed to find similar content',
        sourceUrl: url,
        results: [],
        responseTime: 0,
        source: 'exa-similar',
      };
    }
  },
});
