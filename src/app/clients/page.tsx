"use client";
import Section from "@/components/layout/section";
import { TestimonialCard } from "@/components/blocks/TestimonialCard";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function ClientsPage() {
  const testimonials = [
    { name: "Ava Thompson", role: "HR Lead", company: "Acme Inc.", quote: "HRMS+ streamlined our HR. The team is happier and managers have real insights." },
    { name: "Michael Chen", role: "Operations", company: "BrightLabs", quote: "We replaced spreadsheets with automated workflows. Huge time savings." },
    { name: "Sara Patel", role: "People Ops", company: "NorthWave", quote: "Onboarding is now a breeze. The dashboard keeps us on track." },
    { name: "David Ross", role: "VP HR", company: "Taskify", quote: "Compliance has improved and reporting is painless." },
    { name: "Emily Cruz", role: "HRBP", company: "Horizon", quote: "Our managers finally have a single source of truth." },
    { name: "Liam Johnson", role: "Admin", company: "Finova", quote: "Secure, fast, and intuitive. Support is excellent." },
  ];

  const [index, setIndex] = useState(0);
  const windowSize = 3;

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + windowSize) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, [testimonials.length]);

  const visible = testimonials.slice(index, index + windowSize).length === windowSize
    ? testimonials.slice(index, index + windowSize)
    : [...testimonials.slice(index), ...testimonials.slice(0, (index + windowSize) % testimonials.length)];

  return (
    <main>
      <Section className="pt-24">
        <h1 className="text-4xl font-bold mb-6">Clients</h1>
        <p className="text-muted-foreground mb-6 max-w-2xl">
          We partner with forward-thinking companies across industries to modernize HR operations.
        </p>
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {visible.map((t) => (
                <TestimonialCard key={t.name} {...t} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center justify-center gap-8 grayscale">
          {["Acme","BrightLabs","NorthWave","Taskify","Horizon","Finova"].map((l) => (
            <div key={l} className="h-8 w-24 bg-secondary rounded" aria-label={`${l} logo`} />
          ))}
        </div>
      </Section>
    </main>
  );
}