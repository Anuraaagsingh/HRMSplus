"use client";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { AnimatedTestimonials } from "@/components/ui/shadcn-io/animated-testimonials/index";
import { PricingSection } from "@/components/sections/pricing";
import { PricingFlipSection } from "@/components/sections/pricing-flip";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { ContactHomeSection } from "@/components/sections/contact-home";
import { ImageCarouselSection } from "@/components/sections/image-carousel";
import { LogoShowcase } from "@/components/sections/logo-showcase";

export default function HomePage() {
  return (
    <main>
      <section id="home" className="relative h-screen flex items-center scroll-mt-20">
        {/* Unicorn Studio interactive background */}
        <div className="absolute inset-0 -z-10">
          <div data-us-project="tAiPZmdwaOsYXVwG5zWN" className="w-full h-full" />
        </div>

        <div className="w-full">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">
                HR Management Made Easy
              </h1>
              <p className="mt-6 text-lg text-white/80 max-w-xl">
                Streamline onboarding, payroll, and compliance with a modern, fluid HR platform.
              </p>
              <div className="mt-8">
                <Button
                  size="lg"
                  className="rounded-2xl bg-white text-black hover:bg-[#9D00FF] hover:text-white transition-all ease-out duration-200 px-8 hover:px-11"
                >
                  Try it out
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="features" className="scroll-mt-20">
        <ContainerScroll
        titleComponent={
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              HRMS+
            </h2>
            <p className="mt-3 text-base md:text-lg text-white/80">
              Modern HR platform to manage people, payroll, and compliance — unified, fast, and delightful.
            </p>
          </div>
        }
      >
        <div className="h-full w-full p-6 md:p-10">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 text-zinc-900 dark:text-zinc-100">
            <div className="rounded-xl bg-white/70 dark:bg-zinc-800/60 p-4">
              <h3 className="font-semibold">Onboarding</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">Smart checklists, documents, and approvals</p>
            </div>
            <div className="rounded-xl bg-white/70 dark:bg-zinc-800/60 p-4">
              <h3 className="font-semibold">Payroll</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">Automate salaries, taxes, and payouts</p>
            </div>
            <div className="rounded-xl bg-white/70 dark:bg-zinc-800/60 p-4">
              <h3 className="font-semibold">Compliance</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">Policies, audits, and ready-made templates</p>
            </div>
            <div className="rounded-xl bg-white/70 dark:bg-zinc-800/60 p-4">
              <h3 className="font-semibold">Attendance</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">Biometric and web-based tracking</p>
            </div>
            <div className="rounded-xl bg-white/70 dark:bg-zinc-800/60 p-4">
              <h3 className="font-semibold">Leaves</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">Custom policies, calendars, and approvals</p>
            </div>
            <div className="rounded-xl bg-white/70 dark:bg-zinc-800/60 p-4">
              <h3 className="font-semibold">Performance</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">Goals, reviews, and growth cycles</p>
            </div>
          </div>
        </div>
      </ContainerScroll>
      </div>

      <section id="clients" className="scroll-mt-20">
        {(() => {
          const testimonials = [
            {
              quote:
                "The attention to detail and innovative features have completely transformed our workflow. This is exactly what we've been looking for.",
              name: "Sarah Chen",
              designation: "Head of Operations at Stellar Labs",
              src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
            {
              quote:
                "The scalability and performance have been game-changing for our organization. Highly recommend to any growing business.",
              name: "Lisa Thompson",
              designation: "VP of Technology at FutureNet",
              src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            },
          ];
          return <AnimatedTestimonials testimonials={testimonials} autoplay />;
        })()}

        <LogoShowcase />

        <ImageCarouselSection />
      </section>

      <section id="pricing" className="scroll-mt-20">
        <PricingSection />
        <PricingFlipSection />
      </section>

      <section id="contact" className="scroll-mt-20">
        <ContactHomeSection />
      </section>

      <Script
        src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.33/dist/unicornStudio.umd.js"
        strategy="afterInteractive"
        onLoad={() => {
          try {
            if (typeof window !== "undefined" && (window as any).UnicornStudio) {
              const us = (window as any).UnicornStudio;
              if (!us.isInitialized) {
                us.init();
                us.isInitialized = true;
              }
            }
          } catch (e) {
            console.error("UnicornStudio init error:", e);
          }
        }}
      />
    </main>
  );
}