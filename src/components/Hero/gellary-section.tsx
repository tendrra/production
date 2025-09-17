"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";


export function Showcase() {
    const templates =[
  {
    "id": 1,
    "title": "Forest Retreat",
    "description": "Experience the tranquility of nature with this serene forest template.",
    "image": "data:image/jpeg;base64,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",
    "link": "/templates/forest-retreat"
  },
  {
    "id": 2,
    "title": "Urban Modern",
    "description": "A sleek and modern template perfect for city-based businesses.",
    "image": "data:image/jpeg;base64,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",
    "link": "/templates/urban-modern"
  },
  {
    "id": 3,
    "title": "Coastal Vibes",
    "description": "Capture the breezy and relaxed feel of the coast with this template.",
    "image": "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "link": "/templates/coastal-vibes"
  },
  {
    "id": 4,
    "title": "Mountain Adventure",
    "description": "A bold and adventurous template for travel and outdoor brands.",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4EHZa7CJULQMecYdmd42-HRK6PP9y0ty0bQ&s",
    "link": "/templates/mountain-adventure"
  }
]
  return (
    <div className="flex flex-wrap w-screen p-4 gap-20  justify-center">
      {templates.map((template) => (
        <CardContainer key={template.id} className="inter-var">
          <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
            <CardItem
              translateZ="50"
              className="text-xl font-bold text-neutral-600 dark:text-white"
            >
              {template.title}
            </CardItem>
            <CardItem
              as="p"
              translateZ="60"
              className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
            >
              {template.description}
            </CardItem>
            <CardItem translateZ="100" className="w-full mt-4">
              <img
                src={template.image}
                height="1000"
                width="1000"
                className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                alt={template.title}
              />
            </CardItem>
            <div className="flex justify-between items-center mt-20">
              <CardItem
                translateZ={20}
                as="a"
                href={template.link}
                target="__blank"
                className="px-4 py-2 rounded-xl text-xs font-normal dark:text-white"
              >
                Preview →
              </CardItem>
              <CardItem
                translateZ={20}
                as="button"
                className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
              >
                Use Template
              </CardItem>
            </div>
          </CardBody>
        </CardContainer>
      ))}
    </div>
  );
}