"use client";
import Section from "@/components/layout/section";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Zap, Bot, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  const highlights = [
    { title: "Efficiency", desc: "Automate routine workflows and reduce manual effort.", icon: Zap },
    { title: "Automation", desc: "From onboarding to payroll, streamline processes end-to-end.", icon: Bot },
    { title: "Compliance", desc: "Policy tracking and audit readiness built-in.", icon: ShieldCheck },
  ];

  return (
    <main>
      <Section className="pt-24">
        <div className="rounded-2xl bg-gradient-to-b from-[#fcfcfc] to-white p-8">
          <h1 className="text-4xl font-bold mb-4">About HRMS+</h1>
          <p className="text-muted-foreground max-w-2xl">
            HRMS+ is a modern HR management platform designed for small to mid-sized businesses.
            We help teams automate onboarding, payroll, leave, and compliance so managers can focus on people.
          </p>
        </div>
      </Section>
      <Section>
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map(({ title, desc, icon: Icon }) => (
            <motion.div key={title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
              <Card className="rounded-2xl h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base">{title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>
    </main>
  );
}