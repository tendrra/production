# AI Agent System Setup Guide

This guide will help you set up the comprehensive AI agent system with Inngest, vector stores, and Cloud Run deployment.

## Features

✅ **Inngest Background Agents** - Daily newsletter and Hacker News digest agents
✅ **Vector Store Integration** - Pinecone/ChromaDB for user knowledge storage
✅ **Agent Management UI** - Create, customize, and deploy agents
✅ **Knowledge Base System** - Store and organize information for agents
✅ **Interactive Playground** - Test agents with knowledge base
✅ **Cloud Run Deployment** - Deploy custom agents to Google Cloud Run
✅ **Email Integration** - Automated email delivery via Resend

## Prerequisites

1. **Database**: PostgreSQL database (configured in `DATABASE_URL`)
2. **Vector Store**: Pinecone account or ChromaDB setup
3. **Email Service**: Resend API key
4. **Cloud Deployment**: Google Cloud Platform account (optional)
5. **AI Models**: OpenAI API key

## Environment Variables

Add these to your `.env.local` file:

```bash
# Database
DATABASE_URL="postgresql://..."

# Vector Store (choose one)
PINECONE_API_KEY="your-pinecone-api-key"
CHROMA_URL="http://localhost:8000"  # For local ChromaDB

# Email Service
RESEND_API_KEY="your-resend-api-key"

# AI Models
OPENAI_API_KEY="your-openai-api-key"

# Cloud Run Deployment (optional)
GOOGLE_CLOUD_PROJECT_ID="your-project-id"
GOOGLE_CLOUD_REGION="us-central1"
GOOGLE_APPLICATION_CREDENTIALS="path/to/service-account.json"

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## Database Setup

1. **Run Prisma migrations**:
```bash
npx prisma generate
npx prisma db push
```

2. **Verify the new tables**:
- `Agent` - Stores user agents
- `KnowledgeDocument` - Stores user knowledge base

## Vector Store Setup

### Option 1: Pinecone (Recommended for Production)

1. Create a Pinecone account at https://pinecone.io
2. Create an index with:
   - Dimension: 1536 (for OpenAI text-embedding-3-small)
   - Metric: cosine
   - Cloud: AWS
   - Region: us-east-1
3. Add your API key to environment variables

### Option 2: ChromaDB (Local Development)

1. **Install ChromaDB**:
```bash
pip install chromadb
```

2. **Start ChromaDB server**:
```bash
chroma run --host localhost --port 8000
```

## Inngest Setup

1. **Start the development server**:
```bash
npm run dev
```

2. **Start Inngest dev server** (in another terminal):
```bash
npm run ingest:dev
```

3. **Verify Inngest functions**:
   - Visit http://localhost:8288
   - You should see the registered functions:
     - `daily-newsletter-agent`
     - `hacker-news-agent`
     - `user-knowledge-sync`

## Testing the System

### 1. Create Knowledge Documents

1. Navigate to `/dashboard/knowledge`
2. Click "Add Document"
3. Add some sample content:
   - Title: "My Interests"
   - Content: "I'm interested in AI, machine learning, and web development..."
   - Category: "Personal"
   - Tags: "ai, ml, webdev"

### 2. Create an Agent

1. Navigate to `/dashboard/agent`
2. Click "Create Agent"
3. Configure your agent:
   - Name: "My Newsletter Agent"
   - Type: "Newsletter Agent"
   - Description: "Sends me daily AI news"
   - Schedule: "0 8 * * *" (daily at 8 AM)
   - Enable email notifications

### 3. Test in Playground

1. Navigate to `/dashboard/playground`
2. Switch to "Agent Testing" tab
3. Select your agent
4. Select knowledge documents
5. Enter a test prompt: "What's new in AI today?"
6. Click "Test Agent"

### 4. Deploy Agent (Optional)

1. In the agent management page
2. Click the cloud deploy button
3. Monitor deployment status
4. Once deployed, your agent will have a public URL

## Email Configuration

### Setting up Resend

1. Create account at https://resend.com
2. Verify your domain (or use resend.dev for testing)
3. Create API key
4. Add to environment variables

### Testing Email Delivery

The system will automatically send emails when:
- Daily newsletter agents run (8 AM daily)
- Hacker News agents run (9 AM daily)
- Agents are configured with `emailEnabled: true`

## Cloud Run Deployment

### Prerequisites

1. **Google Cloud Setup**:
```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
```

2. **Create service account**:
```bash
gcloud iam service-accounts create tendrra-agent-deployer
gcloud projects add-iam-policy-binding YOUR_PROJECT_ID \
  --member="serviceAccount:tendrra-agent-deployer@YOUR_PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/run.admin"
```

3. **Create secrets**:
```bash
echo -n "your-database-url" | gcloud secrets create database-url --data-file=-
echo -n "your-openai-key" | gcloud secrets create openai-api-key --data-file=-
```

### Deployment Process

When you click "Deploy" on an agent:
1. System generates a Docker container for the agent
2. Builds and pushes to Google Container Registry
3. Deploys to Cloud Run with agent-specific configuration
4. Returns public URL for the deployed agent

## Monitoring and Logs

### Inngest Dashboard
- Visit http://localhost:8288 for local development
- Monitor function executions and failures

### Agent Logs
- Check browser console for frontend errors
- Check server logs for API errors
- Use `docker logs` for deployed agents

### Database Monitoring
```bash
npx prisma studio
```

## Troubleshooting

### Common Issues

1. **Vector store connection fails**:
   - Verify API keys and URLs
   - Check network connectivity
   - Ensure proper dimensions for embeddings

2. **Inngest functions not running**:
   - Verify Inngest dev server is running
   - Check function registration in `/api/inngest`
   - Review cron expressions

3. **Email delivery fails**:
   - Verify Resend API key
   - Check domain verification
   - Review email templates

4. **Agent deployment fails**:
   - Verify Google Cloud credentials
   - Check project permissions
   - Review Cloud Run quotas

### Getting Help

1. Check the browser console for errors
2. Review server logs in terminal
3. Use Prisma Studio to inspect database
4. Check Inngest dashboard for function status

## Next Steps

1. **Customize Agent Types**: Add new agent types in the database schema
2. **Enhanced Knowledge Processing**: Add file upload and parsing
3. **Advanced Scheduling**: Implement custom scheduling per agent
4. **Analytics Dashboard**: Track agent performance and usage
5. **Multi-tenant Support**: Isolate agents by organization

## API Endpoints

- `GET /api/agents` - List user agents
- `POST /api/agents` - Create new agent
- `PATCH /api/agents/[id]` - Update agent
- `DELETE /api/agents/[id]` - Delete agent
- `POST /api/agents/[id]/deploy` - Deploy agent to Cloud Run
- `GET /api/knowledge` - List knowledge documents
- `POST /api/knowledge` - Create knowledge document
- `POST /api/playground/test` - Test agent with knowledge

The system is now ready for production use! 🚀
