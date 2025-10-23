"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};

export function AnimatedTestimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, [testimonials.length]);

  const current = testimonials[index];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name + index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <Card className="rounded-2xl bg-white/5 backdrop-blur">
                  <CardContent className="p-6">
                    <p className="text-lg text-white/90">“{current.quote}”</p>
                    <div className="mt-4 text-sm text-white/70">
                      <span className="font-medium text-white">{current.name}</span>
                      <span className="ml-2">• {current.designation}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
          <div>
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden border border-white/10">
              <Image
                src={current.src}
                alt={`${current.name} headshot`}
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
        <div className="mt-8 flex items-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 w-2.5 rounded-full ${i === index ? "bg-white" : "bg-white/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}