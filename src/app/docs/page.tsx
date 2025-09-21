"use client";

import { FloatingNav } from "@/components/ui/floating-navbar";
import { navItems } from "@/lib/constants";
import { BookOpen, Bot, FileText, Palette, Search, Sparkles, Zap } from "lucide-react";
import Link from "next/link";

export default function DocsPage() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      <FloatingNav navItems={navItems} />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Tendrra Documentation
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Complete guide to Tendrra's AI-powered platform for content creation, research, and automation
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Link href="#getting-started" className="group">
              <div className="p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition-all group-hover:bg-gray-900">
                <BookOpen className="w-8 h-8 text-blue-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Getting Started</h3>
                <p className="text-gray-400">Quick setup and first steps</p>
              </div>
            </Link>
            
            <Link href="#solutions" className="group">
              <div className="p-6 rounded-xl border border-gray-800 hover:border-purple-500 transition-all group-hover:bg-gray-900">
                <Sparkles className="w-8 h-8 text-purple-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Solutions</h3>
                <p className="text-gray-400">AI-powered tools and features</p>
              </div>
            </Link>
            
            <Link href="#api" className="group">
              <div className="p-6 rounded-xl border border-gray-800 hover:border-green-500 transition-all group-hover:bg-gray-900">
                <Zap className="w-8 h-8 text-green-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">API Reference</h3>
                <p className="text-gray-400">Integration and development</p>
              </div>
            </Link>
            
            <Link href="#examples" className="group">
              <div className="p-6 rounded-xl border border-gray-800 hover:border-pink-500 transition-all group-hover:bg-gray-900">
                <FileText className="w-8 h-8 text-pink-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Examples</h3>
                <p className="text-gray-400">Real-world use cases</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Getting Started Section */}
      <section id="getting-started" className="py-16 px-4 md:px-8 lg:px-16 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Getting Started</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-4">What is Tendrra?</h3>
              <p className="text-gray-300 leading-relaxed">
                Tendrra is an AI-powered platform that combines multiple intelligent tools to help you create, 
                research, and automate tasks. Our platform includes AI agents, content creation tools, 
                research capabilities, and art generation features.
              </p>
              
              <div className="space-y-4">
                <h4 className="text-xl font-semibold">Key Features:</h4>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-blue-400" />
                    <span>AI Agents for task automation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-purple-400" />
                    <span>Content creation and editing</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Search className="w-5 h-5 text-green-400" />
                    <span>Deep research and analysis</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Palette className="w-5 h-5 text-pink-400" />
                    <span>AI art generation</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-4">Quick Setup</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
                  <h4 className="font-semibold mb-2">1. Create Account</h4>
                  <p className="text-gray-300 text-sm">Sign up with Google, GitHub, Twitter, or email</p>
                </div>
                
                <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
                  <h4 className="font-semibold mb-2">2. Choose Your Workspace</h4>
                  <p className="text-gray-300 text-sm">Select from Dashboard, Studio, or Templates</p>
                </div>
                
                <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
                  <h4 className="font-semibold mb-2">3. Start Creating</h4>
                  <p className="text-gray-300 text-sm">Begin with AI agents or content creation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Solutions & Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* AI Agents */}
            <div className="p-8 rounded-xl border border-gray-800 hover:border-blue-500 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <Bot className="w-8 h-8 text-blue-400" />
                <h3 className="text-2xl font-semibold">AI Agents</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Intelligent automation agents that can handle complex tasks, research, and content creation.
              </p>
              <ul className="space-y-2 text-gray-400 mb-6">
                <li>• Task automation and workflow management</li>
                <li>• Intelligent content generation</li>
                <li>• Research and data analysis</li>
                <li>• Custom agent creation</li>
              </ul>
              <Link href="/solutions/ai-agents" className="text-blue-400 hover:text-blue-300 font-semibold">
                Learn More →
              </Link>
            </div>

            {/* Content Creation */}
            <div className="p-8 rounded-xl border border-gray-800 hover:border-purple-500 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-8 h-8 text-purple-400" />
                <h3 className="text-2xl font-semibold">Content Creation</h3>
              </div>
              <p className="text-gray-300 mb-4">
                AI-powered content creation tools for articles, social media, and marketing materials.
              </p>
              <ul className="space-y-2 text-gray-400 mb-6">
                <li>• Article and blog post generation</li>
                <li>• Social media content creation</li>
                <li>• Marketing copy and campaigns</li>
                <li>• Content optimization and SEO</li>
              </ul>
              <Link href="/solutions/content-creation" className="text-purple-400 hover:text-purple-300 font-semibold">
                Learn More →
              </Link>
            </div>

            {/* Research Tools */}
            <div className="p-8 rounded-xl border border-gray-800 hover:border-green-500 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <Search className="w-8 h-8 text-green-400" />
                <h3 className="text-2xl font-semibold">Research Tools</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Advanced research capabilities with deep analysis and data processing.
              </p>
              <ul className="space-y-2 text-gray-400 mb-6">
                <li>• Deep web research and analysis</li>
                <li>• Data extraction and processing</li>
                <li>• Market research and insights</li>
                <li>• Academic research support</li>
              </ul>
              <Link href="/solutions/research" className="text-green-400 hover:text-green-300 font-semibold">
                Learn More →
              </Link>
            </div>

            {/* Art Generation */}
            <div className="p-8 rounded-xl border border-gray-800 hover:border-pink-500 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <Palette className="w-8 h-8 text-pink-400" />
                <h3 className="text-2xl font-semibold">Art Generation</h3>
              </div>
              <p className="text-gray-300 mb-4">
                AI-powered art and image generation for creative projects and visual content.
              </p>
              <ul className="space-y-2 text-gray-400 mb-6">
                <li>• AI image generation from text</li>
                <li>• Style customization and editing</li>
                <li>• Creative asset creation</li>
                <li>• Brand visual development</li>
              </ul>
              <Link href="/solutions/art-generation" className="text-pink-400 hover:text-pink-300 font-semibold">
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* API Reference Section */}
      <section id="api" className="py-16 px-4 md:px-8 lg:px-16 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">API Reference</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Integration</h3>
              <p className="text-gray-300 mb-6">
                Integrate Tendrra's AI capabilities into your applications with our comprehensive API.
              </p>
              
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
                  <h4 className="font-semibold mb-2">Authentication</h4>
                  <code className="text-sm text-green-400">Bearer Token Authentication</code>
                </div>
                
                <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
                  <h4 className="font-semibold mb-2">Rate Limits</h4>
                  <p className="text-gray-300 text-sm">1000 requests per hour for free tier</p>
                </div>
                
                <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
                  <h4 className="font-semibold mb-2">Endpoints</h4>
                  <p className="text-gray-300 text-sm">RESTful API with JSON responses</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-4">Quick Start</h3>
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h4 className="font-semibold mb-3">Example Request</h4>
                <pre className="text-sm text-green-400 overflow-x-auto">
{`curl -X POST https://api.tendrra.com/v1/chat \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "message": "Hello, how can you help me?",
    "model": "gpt-4"
  }'`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section id="examples" className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Examples & Use Cases</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3">Content Marketing</h3>
              <p className="text-gray-300 mb-4">
                Create engaging blog posts, social media content, and marketing campaigns.
              </p>
              <Link href="/examples/content-marketing" className="text-blue-400 hover:text-blue-300 text-sm">
                View Example →
              </Link>
            </div>
            
            <div className="p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3">Research & Analysis</h3>
              <p className="text-gray-300 mb-4">
                Conduct market research, analyze competitors, and gather insights.
              </p>
              <Link href="/examples/research-analysis" className="text-blue-400 hover:text-blue-300 text-sm">
                View Example →
              </Link>
            </div>
            
            <div className="p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3">Creative Design</h3>
              <p className="text-gray-300 mb-4">
                Generate visual assets, logos, and creative designs for your brand.
              </p>
              <Link href="/examples/creative-design" className="text-blue-400 hover:text-blue-300 text-sm">
                View Example →
              </Link>
            </div>
            
            <div className="p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3">Automation</h3>
              <p className="text-gray-300 mb-4">
                Automate repetitive tasks and workflows with AI agents.
              </p>
              <Link href="/examples/automation" className="text-blue-400 hover:text-blue-300 text-sm">
                View Example →
              </Link>
            </div>
            
            <div className="p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3">Customer Support</h3>
              <p className="text-gray-300 mb-4">
                Build intelligent chatbots and customer service automation.
              </p>
              <Link href="/examples/customer-support" className="text-blue-400 hover:text-blue-300 text-sm">
                View Example →
              </Link>
            </div>
            
            <div className="p-6 rounded-xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3">Data Analysis</h3>
              <p className="text-gray-300 mb-4">
                Process and analyze large datasets with AI-powered insights.
              </p>
              <Link href="/examples/data-analysis" className="text-blue-400 hover:text-blue-300 text-sm">
                View Example →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of users who are already creating amazing content with Tendrra
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sign-up">
              <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
            </Link>
            <Link href="/dashboard">
              <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
                Explore Dashboard
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
} 