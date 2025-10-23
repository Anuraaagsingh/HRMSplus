"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarSrc?: string;
}

export function TestimonialCard({ name, role, company, quote, avatarSrc }: TestimonialCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="rounded-2xl h-full">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-10 w-10">
              {avatarSrc ? (
                <AvatarImage src={avatarSrc} alt={`${name} avatar`} />
              ) : (
                <AvatarFallback>{initials}</AvatarFallback>
              )}
            </Avatar>
            <div>
              <p className="font-medium text-sm">{name}</p>
              <p className="text-xs text-muted-foreground">{role} • {company}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">“{quote}”</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}