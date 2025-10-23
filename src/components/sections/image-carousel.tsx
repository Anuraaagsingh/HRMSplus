"use client";

import Section from "@/components/layout/section";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export function ImageCarouselSection({
  images = [
    {
      src: "https://images.unsplash.com/photo-1551292831-023188e782de?q=80&w=2714&auto=format&fit=crop",
      alt: "Team collaborating in modern office",
    },
    {
      src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=2670&auto=format&fit=crop",
      alt: "Dashboard on laptop screen",
    },
    {
      src: "https://images.unsplash.com/photo-1542157585-ef20bfcce569?q=80&w=2625&auto=format&fit=crop",
      alt: "People working with documents",
    },
  ],
  intervalMs = 3000,
}: {
  images?: { src: string; alt: string }[];
  intervalMs?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!images.length) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [images.length, intervalMs]);

  const current = images[index];

  return (
    <Section id="image-carousel">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="HRMS+ gallery"
        aria-live="polite"
        className="max-w-5xl mx-auto"
      >
        <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden border border-input bg-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.src + index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 768px) 100vw, 1024px"
                priority={index === 0}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2" aria-label="Carousel slide indicators">
          {images.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`h-2.5 w-2.5 rounded-full ${i === index ? "bg-foreground" : "bg-muted"}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}