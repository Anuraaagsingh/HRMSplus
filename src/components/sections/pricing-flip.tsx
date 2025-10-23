import Section from "@/components/layout/section";
import CardFlip from "@/components/kokonutui/card-flip";

export function PricingFlipSection() {
  const plans = [
    {
      name: "Silver",
      price: "₹599/mo",
      description: "₹599/mo — Essential tools for small teams",
      features: ["Employee directory", "Basic onboarding", "Email support"],
    },
    {
      name: "Gold",
      price: "₹999/mo",
      description: "₹999/mo — Advanced HR workflows for growing companies",
      features: ["Advanced onboarding", "Payroll integrations", "Priority support", "Custom roles"],
    },
    {
      name: "Platinum",
      price: "₹1999/mo",
      description: "₹1999/mo — Security and scale for larger organizations",
      features: ["SSO & SCIM", "Audit logs", "Custom SLAs", "Dedicated support"],
    },
  ];

  return (
    <Section className="bg-background">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Flip Cards Pricing</h2>
      <p className="text-white/80 mb-8 max-w-2xl">
        Hover a card to flip and see features with the "Start today" action.
      </p>
      {/* Mobile: horizontal snap scroll; Desktop: 3-column grid */}
      <div className="flex gap-4 overflow-x-auto -mx-4 px-4 snap-x snap-mandatory md:grid md:grid-cols-3 md:gap-4 md:overflow-visible">
        {plans.map((p) => (
          <div key={p.name} className="flex-none md:flex-auto snap-start min-w-[280px] sm:min-w-[300px]">
            <CardFlip
              title={p.name}
              subtitle={p.price}
              description={p.description}
              features={p.features}
            />
          </div>
        ))}
      </div>
    </Section>
  );
}