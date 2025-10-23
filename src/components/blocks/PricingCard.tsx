"use client";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  name: string;
  price: string;
  description?: string;
  features: string[];
  cta?: string;
  featured?: boolean;
  className?: string;
}

export function PricingCard({ name, price, description, features, cta = "Start Free Trial", featured = false, className }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4 }}
      className={cn("h-full", className)}
    >
      <Card className={cn("h-full rounded-2xl border", featured && "border-primary bg-primary/5")}>        
        <CardHeader>
          <CardTitle className="flex items-baseline justify-between">
            <span>{name}</span>
            <span className={cn("text-2xl font-bold", featured && "text-primary")}>{price}</span>
          </CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check className={cn("h-4 w-4", featured ? "text-primary" : "text-muted-foreground")} />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <Button className="mt-6 w-full rounded-2xl" variant={featured ? "default" : "outline"}>
            {cta}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}