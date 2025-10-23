"use client";

import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

interface CardTransform {
  rotateX: number;
  rotateY: number;
  scale: number;
}

interface Card3dFeaturesProps {
  title: string;
  price: string;
  features: string[];
  featured?: boolean;
}

const Card3dFeatures = ({ title, price, features, featured = false }: Card3dFeaturesProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const lastMousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const card = cardRef.current;
    const inner = innerRef.current;

    if (!card || !inner) return;

    let rect: DOMRect;
    let centerX: number;
    let centerY: number;

    const updateTransforms = (mouseX: number, mouseY: number) => {
      if (!rect) {
        rect = card.getBoundingClientRect();
        centerX = rect.left + rect.width / 2;
        centerY = rect.top + rect.height / 2;
      }

      const relativeX = mouseX - centerX;
      const relativeY = mouseY - centerY;

      const cardTransform: CardTransform = {
        rotateX: -relativeY * 0.035,
        rotateY: relativeX * 0.035,
        scale: 1.025,
      };

      const innerTransform: CardTransform = {
        rotateX: -relativeY * 0.025,
        rotateY: relativeX * 0.025,
        scale: 1.05,
      };

      return { cardTransform, innerTransform };
    };

    const animate = () => {
      const transforms = updateTransforms(lastMousePosition.current.x, lastMousePosition.current.y);
      if (!transforms) return;
      const { cardTransform, innerTransform } = transforms;

      card.style.transform = `perspective(1000px) rotateX(${cardTransform.rotateX}deg) rotateY(${cardTransform.rotateY}deg) scale3d(${cardTransform.scale}, ${cardTransform.scale}, ${cardTransform.scale})`;
      card.style.boxShadow = featured ? "0 10px 40px rgba(157, 0, 255, 0.35)" : "0 10px 35px rgba(0, 0, 0, 0.2)";

      inner.style.transform = `perspective(1000px) rotateX(${innerTransform.rotateX}deg) rotateY(${innerTransform.rotateY}deg) scale3d(${innerTransform.scale}, ${innerTransform.scale}, ${innerTransform.scale})`;

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseEnter = () => {
      card.style.transition = "transform 0.2s ease, box-shadow 0.2s ease";
      inner.style.transition = "transform 0.2s ease";
      animate();
    };

    const handleMouseLeave = () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
      card.style.boxShadow = "none";
      card.style.transition = "transform 0.5s ease, box-shadow 0.5s ease";

      inner.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
      inner.style.transition = "transform 0.5s ease";
    };

    card.addEventListener("mouseenter", handleMouseEnter);
    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [featured]);

  return (
    <Card ref={cardRef} className={`h-full rounded-2xl ${featured ? "border-primary bg-primary/5" : ""}`}>
      <div ref={innerRef} className="h-full">
        <CardHeader>
          <CardTitle className="flex items-baseline justify-between">
            <span>{title}</span>
            <span className={`text-2xl font-bold ${featured ? "text-primary" : ""}`}>{price}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check className={`h-4 w-4 ${featured ? "text-primary" : "text-muted-foreground"}`} />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </div>
    </Card>
  );
};

export default Card3dFeatures;