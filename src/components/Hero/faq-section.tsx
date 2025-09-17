import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function TendraFaq() {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
      defaultValue="item-1"
    >
      <AccordionItem value="item-1">
        <AccordionTrigger>What are Enterprise AI Agents?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Our Enterprise AI Agents are powerful, modular LLM (Large Language Model) agents designed to automate various business functions. They can be deployed for customer service, internal operational tools, or other automation needs, built to scale efficiently within your enterprise environment.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How do your MLOps Cloud Pipelines work?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            We provide fully managed MLOps Cloud Pipelines on Google Cloud, utilizing Vertex AI, GKE (Google Kubernetes Engine), and robust CI/CD pipelines. This enables you to train, deploy, and manage your machine learning models seamlessly and at scale.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Can you help with DevOps & Infrastructure Automation?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Absolutely! We specialize in setting up comprehensive DevOps solutions and infrastructure automation. This includes implementing CI/CD, robust monitoring, and Infrastructure as Code (IaC) using tools like Terraform, GitHub Actions, and Kubernetes best practices.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-4">
        <AccordionTrigger>What kind of AI SaaS Platforms do you build?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            We develop and launch enterprise-grade AI SaaS Platforms, which can include custom dashboards, specialized SaaS tools, and scalable APIs. These platforms are powered by custom AI solutions and built on resilient, scalable infrastructure.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-5">
        <AccordionTrigger>How do you approach Data Science & Business Intelligence?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Our Data Science & BI services focus on helping you visualize key performance indicators (KPIs) and generate accurate predictions. We leverage tools like BigQuery and Looker Studio for data analysis and advanced forecasting techniques to provide actionable insights.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-6">
        <AccordionTrigger>What is the AI Media Studio?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            The AI Media Studio offers free AI media generation tools to create various brand assets. This includes generating short-form video content, custom avatars, and other creative media assets to enhance your brand presence.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-7">
        <AccordionTrigger>Tell me about the Team & Client Dashboard.</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Our Team & Client Dashboard provides a central workspace designed for teams and agencies. It allows you to efficiently manage users, permissions, and deployments across all your projects and clients from a single, intuitive interface.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-8">
        <AccordionTrigger>How does Social RAG & Research work?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            We integrate LangChain pipelines to enable automated research from various social and academic sources. This process, powered by Firestore, facilitates advanced Retrieval-Augmented Generation (RAG) capabilities for comprehensive data gathering and analysis.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}