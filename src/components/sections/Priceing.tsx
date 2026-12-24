import SerifTiers from "@/components/spectrumui/blocks/pricing/serif-tiers";

const plans = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For individuals getting started.",
    price: {
      monthly: 0,
      annual: 0,
    },
    cta: "Get started",
    features: ["5 projects", "Basic analytics", "Community support"],
  },
  {
    id: "pro",
    name: "Professional",
    tagline: "For growing businesses.",
    price: {
      monthly: 29,
      annual: 24,
    },
    cta: "Choose Pro",
    featured: true,
    badge: "Most popular",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "Team collaboration",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For larger organizations.",
    price: {
      monthly: 79,
      annual: 65,
    },
    cta: "Contact sales",
    features: [
      "Everything in Pro",
      "Custom integrations",
      "Dedicated support",
      "Advanced security",
    ],
  },
];

export default function Pricing() {
  return (
    <div className="mx-auto max-w-7xl p-6">
      <SerifTiers
        eyebrow="OUR PRICING"
        heading="Simple pricing for everyone"
        subheading="Choose the plan that works for your business."
        plans={plans}
        variant="Ember"
      />
    </div>
  );
}
