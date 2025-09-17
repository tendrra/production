"use client"; // Only needed for Next.js App Router


import { useState } from "react";

export default function FeaturesSectionDemo() {
  const [featureData] = useState([
    {
      id: 1,
      title: "Enterprise AI Agents",
      description:
        "Deploy powerful, modular LLM agents for automation, customer service, or internal tools — built to scale.",
    },
    {
      id: 2,
      title: "MLOps Cloud Pipelines",
      description:
        "Train and deploy ML models with Vertex AI, GKE, and CI/CD pipelines — fully managed on Google Cloud.",
    },
    {
      id: 3,
      title: "DevOps & Infra Automation",
      description:
        "Set up CI/CD, monitoring, and IaC using Terraform, GitHub Actions, and Kubernetes best practices.",
    },
    {
      id: 4,
      title: "AI SaaS Platforms",
      description:
        "Launch enterprise-grade dashboards, SaaS tools, and APIs powered by custom AI and scalable infra.",
    },
    {
      id: 5,
      title: "Data Science & BI",
      description:
        "Visualize KPIs and generate predictions using BigQuery, Looker Studio, and advanced forecasting.",
    },
    {
      id: 6,
      title: "AI Media Studio",
      description:
        "Create short-form video, avatars, and brand assets using our free AI media generation tools.",
    },
    {
      id: 7,
      title: "Team & Client Dashboard",
      description:
        "Manage users, permissions, and deployments in a central workspace built for teams and agencies.",
    },
    {
      id: 8,
      title: "Social RAG & Research",
      description:
        "Integrate LangChain pipelines for auto-research from social and academic sources, powered by Firestore.",
    },
  ]);

  const features = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      ),
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      ),
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="14,4 24,24 4,24" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      ),
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="14" cy="14" rx="10" ry="6" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      ),
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      ),
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 14h20" stroke="currentColor" strokeWidth="2" />
          <path d="M14 4v20" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 21l7-14 7 14z" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      ),
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="14" cy="14" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      ),
    },
  ];

  // CopilotKit can now read feature data

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24">
      <h2 className="text-4xl font-extrabold text-white text-center mb-4">
        Enterprise AI Solutions by{" "}
        <span className="text-blue-500">Tendrra</span>
      </h2>
      <p className="text-center text-neutral-400 max-w-2xl mx-auto mb-16 text-lg">
        We help you build, scale, and operate production-grade AI systems — from
        research agents to real-time apps.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {featureData.map((feature, index) => (
          <div
            key={feature.id}
            className="bg-gradient-to-b from-neutral-900 to-neutral-950 border border-neutral-800 rounded-2xl p-6 shadow-xl hover:shadow-blue-600/30 transition-all duration-300 group hover:-translate-y-1"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-neutral-800 text-blue-400 mb-6">
              {features[index]?.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-500 transition">
              {feature.title}
            </h3>
            <p className="text-sm text-neutral-400">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
