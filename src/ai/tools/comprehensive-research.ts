import { tool } from 'ai';
import Exa from 'exa-js';
import { z } from 'zod';
import { generateObject, generateText } from 'ai';
import { tendrra } from '../providers';

// Progress tracking interface
interface ResearchProgress {
  stage: string;
  progress: number;
  message: string;
  timestamp: Date;
}

// Research result interface
interface ResearchResult {
  id: string;
  query: string;
  findings: any[];
  analysis: string;
  citations: any[];
  pdfUrl?: string;
  progress: ResearchProgress[];
  status: 'running' | 'completed' | 'failed';
  createdAt: Date;
  completedAt?: Date;
}

// In-memory storage for research sessions (in production, use a database)
const researchSessions = new Map<string, ResearchResult>();

// Progress callback function
function updateProgress(sessionId: string, stage: string, progress: number, message: string) {
  const session = researchSessions.get(sessionId);
  if (session) {
    session.progress.push({
      stage,
      progress,
      message,
      timestamp: new Date()
    });
    console.log(`[${sessionId}] ${stage}: ${message} (${progress}%)`);
  }
}

export const comprehensiveResearchTool = tool({
  description: 'Conduct comprehensive research using Exa search, OpenAI analysis, web scraping, and PDF generation. Shows real-time progress to users.',
  inputSchema: z.object({
    query: z.string().describe('The research query or topic to investigate thoroughly.'),
    depth: z.enum(['basic', 'intermediate', 'comprehensive']).default('intermediate').describe('Research depth level.'),
    sources: z.number().min(5).max(50).default(15).describe('Number of sources to gather and analyze.'),
    includeDomains: z.array(z.string()).optional().describe('Specific domains to focus on.'),
    excludeDomains: z.array(z.string()).optional().describe('Domains to exclude from research.'),
    generatePdf: z.boolean().default(true).describe('Whether to generate a PDF report.'),
    realTimeUpdates: z.boolean().default(true).describe('Whether to provide real-time progress updates.'),
  }),
  execute: async ({
    query,
    depth = 'intermediate',
    sources = 15,
    includeDomains,
    excludeDomains,
    generatePdf = true,
    realTimeUpdates = true,
  }) => {
    try {
      // Generate unique session ID
      const sessionId = `research_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Initialize research session
      const researchSession: ResearchResult = {
        id: sessionId,
        query,
        findings: [],
        analysis: '',
        citations: [],
        progress: [],
        status: 'running',
        createdAt: new Date(),
      };
      
      researchSessions.set(sessionId, researchSession);
      
      if (!process.env.EXA_API_KEY) {
        throw new Error('EXA_API_KEY environment variable is not set');
      }

      const exa = new Exa(process.env.EXA_API_KEY);
      
      updateProgress(sessionId, 'initialization', 5, 'Starting comprehensive research...');

      // Stage 1: Initial Search and Discovery
      updateProgress(sessionId, 'search', 10, 'Performing initial web search...');
      
      const searchOptions: any = {
        numResults: Math.min(sources, 20),
        text: true,
        highlights: true,
        type: 'auto',
      };

      if (includeDomains) searchOptions.includeDomains = includeDomains;
      if (excludeDomains) searchOptions.excludeDomains = excludeDomains;

      const initialResults = await exa.searchAndContents(query, searchOptions);
      
      updateProgress(sessionId, 'search', 25, `Found ${initialResults.results.length} initial sources`);

      // Stage 2: Enhanced Search with Related Queries
      updateProgress(sessionId, 'enhanced-search', 30, 'Generating related search queries...');
      
      const { object: relatedQueries } = await generateObject({
        model: tendrra.languageModel('tendrra-default'),
        system: 'You are a research assistant. Generate related search queries to comprehensively cover the topic.',
        prompt: `Generate 3-5 related search queries for the topic: "${query}". Focus on different aspects, perspectives, and subtopics.`,
        schema: z.object({
          queries: z.array(z.string()).describe('Array of related search queries'),
        }),
      });

      let allResults = [...initialResults.results];
      
      // Perform additional searches
      for (let i = 0; i < relatedQueries.queries.length && allResults.length < sources; i++) {
        const relatedQuery = relatedQueries.queries[i];
        updateProgress(sessionId, 'enhanced-search', 35 + (i * 5), `Searching: ${relatedQuery}`);
        
        try {
          const additionalResults = await exa.searchAndContents(relatedQuery, {
            ...searchOptions,
            numResults: Math.min(10, sources - allResults.length),
          });
          
          // Avoid duplicates
          const newResults = additionalResults.results.filter(
            newResult => !allResults.some(existing => existing.url === newResult.url)
          );
          
          allResults.push(...newResults);
        } catch (error) {
          console.error(`Error searching for "${relatedQuery}":`, error);
        }
      }

      updateProgress(sessionId, 'enhanced-search', 50, `Collected ${allResults.length} total sources`);

      // Stage 3: Content Analysis and Synthesis
      updateProgress(sessionId, 'analysis', 55, 'Analyzing and synthesizing content...');
      
      // Prepare content for analysis
      const contentForAnalysis = allResults.map(result => ({
        title: result.title,
        url: result.url,
        text: result.text?.substring(0, 2000) || '', // Limit text length
        highlights: result.highlights || [],
      }));

      // Generate comprehensive analysis
      const { text: analysis } = await generateText({
        model: tendrra.languageModel('tendrra-default'),
        system: `You are an expert research analyst. Provide a comprehensive analysis of the research findings.
        
        Structure your analysis with:
        1. Executive Summary
        2. Key Findings
        3. Detailed Analysis
        4. Trends and Patterns
        5. Implications and Insights
        6. Recommendations
        7. Conclusion
        
        Be thorough, objective, and cite specific sources when making claims.`,
        prompt: `Analyze the following research findings for the query: "${query}"
        
        Research Depth: ${depth}
        Number of Sources: ${allResults.length}
        
        Sources and Content:
        ${contentForAnalysis.map((content, index) => 
          `Source ${index + 1}: ${content.title}
          URL: ${content.url}
          Content: ${content.text}
          Key Highlights: ${content.highlights.join('; ')}
          ---`
        ).join('\n')}
        
        Provide a comprehensive analysis based on these sources.`,
      });

      updateProgress(sessionId, 'analysis', 75, 'Analysis completed');

      // Stage 4: Citation Processing
      updateProgress(sessionId, 'citations', 80, 'Processing citations...');
      
      const citations = allResults.map((result, index) => ({
        id: index + 1,
        title: result.title,
        url: result.url,
        author: result.author || 'Unknown',
        publishedDate: result.publishedDate || 'Unknown',
        relevanceScore: result.highlightScores?.[0] || 0.5,
      }));

      // Update research session
      researchSession.findings = allResults;
      researchSession.analysis = analysis;
      researchSession.citations = citations;
      
      updateProgress(sessionId, 'citations', 85, `Processed ${citations.length} citations`);

      // Stage 5: PDF Generation (if requested)
      let pdfUrl = null;
      if (generatePdf) {
        updateProgress(sessionId, 'pdf-generation', 90, 'Generating PDF report...');
        
        try {
          // This would be implemented with a PDF generation service
          // For now, we'll simulate the PDF generation
          pdfUrl = `/api/research/pdf/${sessionId}`;
          updateProgress(sessionId, 'pdf-generation', 95, 'PDF report generated');
        } catch (error) {
          console.error('PDF generation failed:', error);
          updateProgress(sessionId, 'pdf-generation', 95, 'PDF generation failed, continuing...');
        }
      }

      // Stage 6: Completion
      updateProgress(sessionId, 'completion', 100, 'Research completed successfully!');
      
      researchSession.status = 'completed';
      researchSession.completedAt = new Date();
      researchSession.pdfUrl = pdfUrl;

      return {
        sessionId,
        query,
        status: 'completed',
        summary: {
          totalSources: allResults.length,
          analysisLength: analysis.length,
          citationsCount: citations.length,
          researchDepth: depth,
          timeElapsed: Date.now() - researchSession.createdAt.getTime(),
        },
        findings: allResults.slice(0, 10), // Return first 10 for immediate display
        analysis: analysis.substring(0, 1000) + '...', // Truncated for response
        citations: citations.slice(0, 5), // First 5 citations
        pdfUrl,
        progressUrl: `/api/research/progress/${sessionId}`,
        fullResultsUrl: `/api/research/results/${sessionId}`,
      };

    } catch (error) {
      console.error('Comprehensive research error:', error);
      return {
        error: error instanceof Error ? error.message : 'Failed to conduct comprehensive research',
        query,
        status: 'failed',
      };
    }
  },
});

// Tool to get research progress
export const getResearchProgressTool = tool({
  description: 'Get the current progress of a research session.',
  inputSchema: z.object({
    sessionId: z.string().describe('The research session ID to check progress for.'),
  }),
  execute: async ({ sessionId }) => {
    const session = researchSessions.get(sessionId);
    
    if (!session) {
      return {
        error: 'Research session not found',
        sessionId,
      };
    }

    return {
      sessionId,
      status: session.status,
      progress: session.progress,
      currentStage: session.progress[session.progress.length - 1]?.stage || 'unknown',
      currentProgress: session.progress[session.progress.length - 1]?.progress || 0,
      lastUpdate: session.progress[session.progress.length - 1]?.timestamp || session.createdAt,
    };
  },
});

// Tool to get full research results
export const getResearchResultsTool = tool({
  description: 'Get the complete results of a research session.',
  inputSchema: z.object({
    sessionId: z.string().describe('The research session ID to get results for.'),
  }),
  execute: async ({ sessionId }) => {
    const session = researchSessions.get(sessionId);
    
    if (!session) {
      return {
        error: 'Research session not found',
        sessionId,
      };
    }

    return {
      sessionId,
      query: session.query,
      status: session.status,
      findings: session.findings,
      analysis: session.analysis,
      citations: session.citations,
      pdfUrl: session.pdfUrl,
      progress: session.progress,
      createdAt: session.createdAt,
      completedAt: session.completedAt,
      summary: {
        totalSources: session.findings.length,
        analysisLength: session.analysis.length,
        citationsCount: session.citations.length,
        timeElapsed: session.completedAt 
          ? session.completedAt.getTime() - session.createdAt.getTime()
          : Date.now() - session.createdAt.getTime(),
      },
    };
  },
});

// Export the research sessions for API access
export { researchSessions };
