import Section from "@/components/layout/section";
import { FeatureCard } from "@/components/blocks/FeatureCard";
import { UserPlus, CreditCard, Calendar, BarChart3, FileText, PieChart } from "lucide-react";

export default function FeaturesPage() {
  const features = [
    { title: "Employee Onboarding", desc: "Smooth onboarding journeys for new hires", icon: <UserPlus className="h-5 w-5" /> },
    { title: "Payroll Management", desc: "Accurate, timely payroll processing", icon: <CreditCard className="h-5 w-5" /> },
    { title: "Attendance & Leave Tracking", desc: "Track presence and PTO with ease", icon: <Calendar className="h-5 w-5" /> },
    { title: "Performance Reviews", desc: "Structured reviews and goal tracking", icon: <BarChart3 className="h-5 w-5" /> },
    { title: "Document Management", desc: "Centralized, secure document storage", icon: <FileText className="h-5 w-5" /> },
    { title: "Analytics Dashboard", desc: "Actionable insights for leaders", icon: <PieChart className="h-5 w-5" /> },
  ];

  return (
    <main>
      <Section className="pt-24">
        <h1 className="text-4xl font-bold mb-6">Features</h1>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          All-in-one HR tools designed for growing teams. Built with modern UX and secure cloud infrastructure.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title} description={f.desc} />
          ))}
        </div>
      </Section>
    </main>
  );
}