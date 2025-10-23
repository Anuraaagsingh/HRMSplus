import Section from "@/components/layout/section";
import Card3dFeatures from "@/components/blocks/Card3dFeatures";

export function PricingSection() {
  const plans = [
    {
      name: "Silver",
      price: "₹599/mo",
      description: "Essential tools for small teams",
      features: ["Employee directory", "Basic onboarding", "Email support"],
      featured: false,
    },
    {
      name: "Gold",
      price: "₹999/mo",
      description: "Advanced HR workflows for growing companies",
      features: ["Advanced onboarding", "Payroll integrations", "Priority support", "Custom roles"],
      featured: true,
    },
    {
      name: "Platinum",
      price: "₹1999/mo",
      description: "Security and scale for larger organizations",
      features: ["SSO & SCIM", "Audit logs", "Custom SLAs", "Dedicated support"],
      featured: false,
    },
  ];

  return (
    <Section>
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Transparent Pricing</h2>
      <p className="text-white/80 mb-8 max-w-2xl">
        Choose a plan that fits your team. No hidden fees.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <Card3dFeatures
            key={p.name}
            title={p.name}
            price={p.price}
            features={p.features}
            featured={p.featured}
          />
        ))}
      </div>
    </Section>
  );
}