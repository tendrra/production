"use client";
import React from "react";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import profileimg from '../../../public/profile.jpg'

import { useToast } from "@/hooks/use-toast";

export function HeroContact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4">
      <BackgroundRippleEffect />
      <div className="z-10 mt-20 grid w-full max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
        {/* Left Side: Profile Card */}
        <CardContainer className="inter-var w-[20rem]">
          <CardBody className="bg-white/10 relative h-auto w-full rounded-xl border border-black/[0.1] p-6 backdrop-blur-sm dark:border-white/[0.2] dark:bg-black/10">
            <CardItem translateZ="50" className="flex items-center flex-col space-x-4">
              <img
                src={profileimg.src}
             
                className=" object-cover animate shimer ease-in"
                alt="Lijan Haque"
              />
              <div>
                <div className="flex items-center">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Lijan Haque
                  </h1>
                  <svg
                    className="ml-2 h-6 w-6 text-blue-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-sm text-gray-500 dark:text-neutral-300">
           Founder & Owner Tendrra  |     Full stack Web Developer | AI & ML | DevOps | Cloud Computing
                  | Edge Function
                </p>
              </div>
            </CardItem>

            <CardItem
              as="p"
              translateZ="60"
              className="mt-4 max-w-sm text-sm text-neutral-500 dark:text-neutral-300"
            >
              Got an idea? Let&apos;s chat on WhatsApp or jump on a quick call.
            </CardItem>

            <div className="mt-6 flex flex-col gap-4">
              <CardItem translateZ={20} as="button" className="w-full">
                <a
                  href="https://wa.me/your-whatsapp-number" // Replace with your WhatsApp link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-sm font-normal text-neutral-700 backdrop-blur-sm transition-colors hover:bg-white/30 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                >
                </a>
              </CardItem>
              <CardItem translateZ={20} as="button" className="w-full">
                <a
                  href="https://cal.com/your-cal-link" // Replace with your booking link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-bold text-white transition-shadow hover:shadow-lg"
                >
                  Book a Call
                </a>
              </CardItem>
            </div>

            <CardItem
              translateZ="40"
              className="mt-6 flex items-center justify-center space-x-4"
            >
              <a
                href="https://twitter.com/your-profile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-white"
              >
              </a>
              <a
                href="https://linkedin.com/in/your-profile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-white"
              >
              </a>
              <a
                href="https://github.com/your-profile"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition-colors hover:text-white"
              >
              </a>
            </CardItem>
          </CardBody>
        </CardContainer>

        {/* Right Side: Contact Form */}
        <div className="w-full flex items-center justify-center">
          <div className="w-full max-w-xl rounded-xl bg-white/10 p-6 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">
                  Your name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                  className="w-full rounded-md border-0 bg-[#111]/80 p-3 text-white placeholder:text-gray-500 focus:ring-1 focus:ring-fuchsia-500"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="company" className="sr-only">
                    Company name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    placeholder="Company name"
                    className="w-full rounded-md border-0 bg-[#111]/80 p-3 text-white placeholder:text-gray-500 focus:ring-1 focus:ring-fuchsia-500"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">
                    Your email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your email"
                    required
                    className="w-full rounded-md border-0 bg-[#111]/80 p-3 text-white placeholder:text-gray-500 focus:ring-1 focus:ring-fuchsia-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="service" className="sr-only">
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full rounded-md border-0 bg-[#111]/80 p-3 text-white focus:ring-1 focus:ring-fuchsia-500"
                  >
                    <option>Gen AI</option>
                    <option>Web Development</option>
                    <option>DevOps</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="sr-only">
                    Budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    className="w-full rounded-md border-0 bg-[#111]/80 p-3 text-white focus:ring-1 focus:ring-fuchsia-500"
                  >
                    <option>$1K - $5K</option>
                    <option>$5K - $10K</option>
                    <option>$10K+</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="sr-only">
                  Tell us more about your idea!
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us more about your idea!"
                  required
                  rows={5}
                  className="w-full resize-none rounded-md border-0 bg-[#111]/80 p-3 text-white placeholder:text-gray-500 focus:ring-1 focus:ring-fuchsia-500"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 font-bold text-white transition-shadow hover:shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
        </div>
      </div>
  );
}