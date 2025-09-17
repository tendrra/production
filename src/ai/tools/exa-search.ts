import { tool } from 'ai';
import Exa from 'exa-js';
import { z } from 'zod';

export const exaSearchTool = tool({
  description: 'Search the web using Exa AI for research and information gathering. Provides intelligent search with embeddings-based and keyword search capabilities.',
  inputSchema: z.object({
    query: z.string().describe('The search query to find relevant web content.'),
    numResults: z.number().min(1).max(100).default(10).describe('Number of search results to return (1-100). Default is 10.'),
    searchType: z.enum(['auto', 'neural', 'keyword']).default('auto').describe('Type of search: auto (default), neural (embeddings-based), or keyword (traditional).'),
    includeText: z.boolean().default(true).describe('Whether to include the full text content of search results. Default is true.'),
    includeSummary: z.boolean().default(false).describe('Whether to include AI-generated summaries of search results. Default is false.'),
    includeHighlights: z.boolean().default(false).describe('Whether to include highlighted relevant passages. Default is false.'),
    startPublishedDate: z.string().optional().describe('Filter results published after this date (YYYY-MM-DD format).'),
    endPublishedDate: z.string().optional().describe('Filter results published before this date (YYYY-MM-DD format).'),
    includeDomains: z.array(z.string()).optional().describe('Array of domains to include in search (e.g., ["nytimes.com", "wsj.com"]).'),
    excludeDomains: z.array(z.string()).optional().describe('Array of domains to exclude from search.'),
    category: z.enum(['company', 'research paper', 'news', 'github', 'tweet', 'movie', 'song', 'personal site', 'pdf']).optional().describe('Filter results by content category.'),
  }),
  execute: async ({
    query,
    numResults = 10,
    searchType = 'auto',
    includeText = true,
    includeSummary = false,
    includeHighlights = false,
    startPublishedDate,
    endPublishedDate,
    includeDomains,
    excludeDomains,
    category,
  }: {
    query: string;
    numResults?: number;
    searchType?: 'auto' | 'neural' | 'keyword';
    includeText?: boolean;
    includeSummary?: boolean;
    includeHighlights?: boolean;
    startPublishedDate?: string;
    endPublishedDate?: string;
    includeDomains?: string[];
    excludeDomains?: string[];
    category?: 'company' | 'research paper' | 'news' | 'github' | 'tweet' | 'movie' | 'song' | 'personal site' | 'pdf';
  }) => {
    try {
      if (!process.env.EXA_API_KEY) {
        return {
          error: 'EXA_API_KEY environment variable is not set',
          results: [],
        };
      }

      const exa = new Exa(process.env.EXA_API_KEY);

      console.log(`Searching with Exa AI: "${query}" (${numResults} results, type: ${searchType})`);

      const start = Date.now();

      // Build search options
      const searchOptions: any = {
        numResults,
        searchType,
      };

      // Add date filters if provided
      if (startPublishedDate) {
        searchOptions.startPublishedDate = startPublishedDate;
      }
      if (endPublishedDate) {
        searchOptions.endPublishedDate = endPublishedDate;
      }

      // Add domain filters if provided
      if (includeDomains && includeDomains.length > 0) {
        searchOptions.includeDomains = includeDomains;
      }
      if (excludeDomains && excludeDomains.length > 0) {
        searchOptions.excludeDomains = excludeDomains;
      }

      // Add category filter if provided
      if (category) {
        searchOptions.category = category;
      }

      // Add content options if requested
      if (includeText || includeSummary || includeHighlights) {
        const contentOptions: any = {};
        
        if (includeText) {
          contentOptions.text = true;
        }
        if (includeSummary) {
          contentOptions.summary = true;
        }
        if (includeHighlights) {
          contentOptions.highlights = true;
        }

        // Use searchAndContents if we need content
        const result = await exa.searchAndContents(query, {
          ...searchOptions,
          ...contentOptions,
        });

        return {
          query,
          searchType: result.resolvedSearchType || searchType,
          results: result.results.map((item: any) => ({
            title: item.title,
            url: item.url,
            publishedDate: item.publishedDate,
            author: item.author,
            text: item.text || null,
            summary: item.summary || null,
            highlights: item.highlights || null,
            highlightScores: item.highlightScores || null,
            image: item.image || null,
            favicon: item.favicon || null,
            id: item.id,
          })),
          totalResults: result.results.length,
          responseTime: (Date.now() - start) / 1000,
          source: 'exa',
          costDollars: result.costDollars || null,
        };
      } else {
        // Use basic search if no content is needed
        const result = await exa.search(query, searchOptions);

        return {
          query,
          searchType: result.resolvedSearchType || searchType,
          results: result.results.map((item: any) => ({
            title: item.title,
            url: item.url,
            publishedDate: item.publishedDate,
            author: item.author,
            image: item.image || null,
            favicon: item.favicon || null,
            id: item.id,
          })),
          totalResults: result.results.length,
          responseTime: (Date.now() - start) / 1000,
          source: 'exa',
          costDollars: result.costDollars || null,
        };
      }
    } catch (error) {
      console.error('Exa search error:', error);
      return {
        error: error instanceof Error ? error.message : 'Failed to perform Exa search',
        results: [],
        query,
        responseTime: 0,
        source: 'exa',
      };
    }
  },
});
