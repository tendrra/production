import { GoogleAuth } from 'google-auth-library';

interface DeploymentConfig {
  agentId: string;
  userId: string;
  agentName: string;
  agentType: string;
  config: any;
}

interface CloudRunServiceResponse {
  apiVersion: string;
  kind: string;
  metadata: {
    name: string;
    namespace: string;
    [key: string]: any;
  };
  spec: {
    [key: string]: any;
  };
  status?: {
    url?: string;
    [key: string]: any;
  };
}

export async function deployAgentToCloudRun(config: DeploymentConfig): Promise<string> {
  try {
    // Initialize Google Auth
    const auth = new GoogleAuth({
      scopes: ['https://www.googleapis.com/auth/cloud-platform'],
    });

    const authClient = await auth.getClient();
    const projectId = process.env.GOOGLE_CLOUD_PROJECT_ID;
    const region = process.env.GOOGLE_CLOUD_REGION || 'us-central1';

    if (!projectId) {
      throw new Error('GOOGLE_CLOUD_PROJECT_ID environment variable is required');
    }

    // Generate unique service name
    const serviceName = `agent-${config.agentId.toLowerCase().replace(/[^a-z0-9-]/g, '-')}`;

    // Create Cloud Run service configuration
    const serviceConfig = {
      apiVersion: 'serving.knative.dev/v1',
      kind: 'Service',
      metadata: {
        name: serviceName,
        namespace: projectId,
        labels: {
          'tendrra.com/agent-id': config.agentId,
          'tendrra.com/user-id': config.userId,
          'tendrra.com/agent-type': config.agentType,
        },
        annotations: {
          'run.googleapis.com/ingress': 'all',
          'run.googleapis.com/ingress-status': 'all',
        },
      },
      spec: {
        template: {
          metadata: {
            annotations: {
              'autoscaling.knative.dev/maxScale': '10',
              'run.googleapis.com/cpu-throttling': 'false',
              'run.googleapis.com/execution-environment': 'gen2',
            },
          },
          spec: {
            containerConcurrency: 80,
            timeoutSeconds: 300,
            containers: [
              {
                image: `gcr.io/${projectId}/tendrra-agent:latest`,
                ports: [
                  {
                    name: 'http1',
                    containerPort: 8080,
                  },
                ],
                env: [
                  {
                    name: 'AGENT_ID',
                    value: config.agentId,
                  },
                  {
                    name: 'AGENT_TYPE',
                    value: config.agentType,
                  },
                  {
                    name: 'AGENT_CONFIG',
                    value: JSON.stringify(config.config),
                  },
                  {
                    name: 'DATABASE_URL',
                    valueFrom: {
                      secretKeyRef: {
                        name: 'database-url',
                        key: 'url',
                      },
                    },
                  },
                  {
                    name: 'OPENAI_API_KEY',
                    valueFrom: {
                      secretKeyRef: {
                        name: 'openai-api-key',
                        key: 'key',
                      },
                    },
                  },
                ],
                resources: {
                  limits: {
                    cpu: '1000m',
                    memory: '512Mi',
                  },
                },
              },
            ],
          },
        },
        traffic: [
          {
            percent: 100,
            latestRevision: true,
          },
        ],
      },
    };

    // Deploy to Cloud Run
    const url = `https://${region}-run.googleapis.com/apis/serving.knative.dev/v1/namespaces/${projectId}/services`;

    const response = await authClient.request<CloudRunServiceResponse>({
      url,
      method: 'POST',
      data: serviceConfig,
    });

    if (response.status !== 200 && response.status !== 201) {
      throw new Error(`Cloud Run deployment failed: ${response.statusText}`);
    }

    // Extract service URL
    const serviceUrl = response.data?.status?.url || `https://${serviceName}-${projectId}.a.run.app`;

    return serviceUrl;
  } catch (error) {
    console.error('Cloud Run deployment failed:', error);
    throw error;
  }
}

export async function deleteCloudRunService(agentId: string): Promise<void> {
  try {
    const auth = new GoogleAuth({
      scopes: ['https://www.googleapis.com/auth/cloud-platform'],
    });

    const authClient = await auth.getClient();
    const projectId = process.env.GOOGLE_CLOUD_PROJECT_ID;
    const region = process.env.GOOGLE_CLOUD_REGION || 'us-central1';

    if (!projectId) {
      throw new Error('GOOGLE_CLOUD_PROJECT_ID environment variable is required');
    }

    const serviceName = `agent-${agentId.toLowerCase().replace(/[^a-z0-9-]/g, '-')}`;
    const url = `https://${region}-run.googleapis.com/apis/serving.knative.dev/v1/namespaces/${projectId}/services/${serviceName}`;

    await authClient.request({
      url,
      method: 'DELETE',
    });
  } catch (error) {
    console.error('Failed to delete Cloud Run service:', error);
    throw error;
  }
}

// Docker configuration for agent deployment
export function generateDockerfile(agentType: string): string {
  return `
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy application code
COPY . .

# Build the application
RUN npm run build

# Expose port
EXPOSE 8080

# Set environment variables
ENV NODE_ENV=production
ENV PORT=8080

# Start the agent server
CMD ["npm", "start"]
`;
}

export function generateAgentServer(agentId: string, agentType: string): string {
  return `
import express from 'express';
import { generateText } from 'ai';
import { tendrra } from './ai/providers';
import { getVectorStore } from './lib/vector-store';

const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', agentId: '${agentId}', agentType: '${agentType}' });
});

// Main agent endpoint
app.post('/chat', async (req, res) => {
  try {
    const { message, userId } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get user's knowledge base
    const vectorStore = await getVectorStore(userId);
    const context = await vectorStore.similaritySearch(message, 3);
    
    // Generate response based on agent type
    let systemPrompt = '';
    switch ('${agentType}') {
      case 'NEWSLETTER':
        systemPrompt = 'You are a newsletter agent. Create engaging, informative content.';
        break;
      case 'HACKER_NEWS':
        systemPrompt = 'You are a Hacker News curator. Analyze technology trends.';
        break;
      case 'RESEARCH':
        systemPrompt = 'You are a research agent. Provide thorough, well-researched responses.';
        break;
      default:
        systemPrompt = 'You are a helpful AI assistant.';
    }
    
    if (context.length > 0) {
      systemPrompt += '\\n\\nContext from knowledge base:\\n' + 
        context.map(doc => doc.pageContent).join('\\n\\n');
    }

    const { text } = await generateText({
      model: tendrra.languageModel('tenddra-nano'),
      system: systemPrompt,
      prompt: message,
    });

    res.json({ response: text, agentId: '${agentId}' });
  } catch (error) {
    console.error('Agent error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(\`Agent \${process.env.AGENT_ID} listening on port \${port}\`);
});
`;
}
