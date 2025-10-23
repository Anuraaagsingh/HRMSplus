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
    <Section>
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Flip Cards Pricing</h2>
      <p className="text-white/80 mb-8 max-w-2xl">
        Hover a card to flip and see features with the "Start today" action.
      </p>
      <div className="grid md:grid-cols-3 gap-4 place-items-center">
        {plans.map((p) => (
          <CardFlip
            key={p.name}
            title={p.name}
            subtitle={p.price}
            description={p.description}
            features={p.features}
          />
        ))}
      </div>
    </Section>
  );
}