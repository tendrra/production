"use client";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { redirect } from "next/navigation"; // Use redirect for navigation

export default function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden w-screen">
      <div className="absolute inset-0 bg-black"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-100 to-blue-400"
          >
            Ready to Transform Your Digital Strategy?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-300 mb-10"
          >
            Greate solutions for your business with our AI-powered platform.OR
            Build Your Own Platform With Cutting Edge Tools and Templates With
            Mentor Support
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              onClick={() => {
                redirect("/sign-up");
              }}
              className="bg-gradient-to-r from-gray-600 to-blue-500 hover:from-gray-700 hover:to-gray-600 text-white text-lg px-8 py-6 rounded-lg"
            >
              Start Now
            </Button>
            <Button
              onClick={() => {
                redirect("/contact-sales");
              }}
              variant="outline"
              className="border-gray-600 text-white hover:bg-gray-800 text-lg px-8 py-6 rounded-lg"
            >
              Contact Sales
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 text-gray-400"
          >
            No credit card required
          </motion.p>
        </div>
      </div>
    </section>
  );
}
