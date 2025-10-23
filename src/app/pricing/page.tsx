import Section from "@/components/layout/section";
import { PricingCard } from "@/components/blocks/PricingCard";

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$29/mo",
      description: "Essential tools for small teams",
      features: ["Employee directory", "Basic onboarding", "Email support"],
      featured: false,
    },
    {
      name: "Business",
      price: "$79/mo",
      description: "Advanced HR workflows for growing companies",
      features: ["Advanced onboarding", "Payroll integrations", "Priority support", "Custom roles"],
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Security and scale for large organizations",
      features: ["SSO & SCIM", "Audit logs", "Custom SLAs", "Dedicated support"],
      featured: false,
    },
  ];

  return (
    <main>
      <Section className="pt-24">
        <h1 className="text-4xl font-bold mb-6">Pricing</h1>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Transparent pricing that scales with your team. Try HRMS+ free.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <PricingCard
              key={p.name}
              name={p.name}
              price={p.price}
              description={p.description}
              features={p.features}
              featured={p.featured}
            />
          ))}
        </div>
      </Section>
    </main>
  );
}