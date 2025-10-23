"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

// Use reliable PNG endpoints to avoid cross-origin SVG ORB blocking
const logos = [
  { name: "Microsoft", src: "https://logo.clearbit.com/microsoft.com" },
  { name: "Google", src: "https://logo.clearbit.com/google.com" },
  { name: "Apple", src: "https://logo.clearbit.com/apple.com" },
  { name: "Amazon", src: "https://logo.clearbit.com/aws.amazon.com" },
  { name: "Meta", src: "https://logo.clearbit.com/meta.com" },
  { name: "Netflix", src: "https://images.ctfassets.net/y2ske4h2qxkr/2QAMj5S5Ukp14eb6utp2Q6/2c5e2c8ced9767d2dd7c520b07c8403e/Netflix_Logo_PMS.png" },
  { name: "Spotify", src: "https://logo.clearbit.com/spotify.com" },
  // Fallback for Adobe: inline SVG simplified to avoid external fetch
  {
    name: "Adobe",
    src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">\n  <rect width="256" height="256" fill="none"/>\n  <polygon points="128,40 40,216 88,216 128,132 168,216 216,216 128,40" fill="black"/>\n</svg>'
    )}`,
  },
];

export const LogoShowcase = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPosition = 0;

    const animate = () => {
      scrollPosition += 0.5; // Slow movement speed
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  const renderLogo = (logo: { name: string; src: string }) => {
    if (logo.src.startsWith("data:")) {
      return (
        <img
          src={logo.src}
          alt={logo.name}
          className="object-contain filter brightness-0 invert w-full h-full"
          loading="lazy"
        />
      );
    }
    return (
      <Image
        src={logo.src}
        alt={logo.name}
        fill
        sizes="128px"
        className="object-contain filter brightness-0 invert"
      />
    );
  };

  return (
    <section className="py-16" id="clients">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Trusted by Industry Leaders
          </h2>
        </div>
        
        <div 
          ref={scrollRef}
          className="overflow-hidden whitespace-nowrap"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="inline-flex space-x-16 animate-none">
            {/* First set of logos */}
            {logos.map((logo, index) => (
              <div
                key={`first-${index}`}
                className="relative flex-shrink-0 flex items-center justify-center w-32 h-16"
              >
                {renderLogo(logo)}
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {logos.map((logo, index) => (
              <div
                key={`second-${index}`}
                className="relative flex-shrink-0 flex items-center justify-center w-32 h-16"
              >
                {renderLogo(logo)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};