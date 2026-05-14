import { Check } from "lucide-react";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";
import { Button } from "@/components/ui/button";

interface Plan {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  featured?: boolean;
  ctaLabel: string;
}

const plans: Plan[] = [
  {
    name: "Starter",
    price: "$499",
    description: "Perfect for a strategic trade show.",
    features: [
      "1 event included",
      "Auto-enrichment for all leads",
      "Lead Management dashboard",
      "AI-personalized follow-up emails",
      "Email support",
    ],
    ctaLabel: "Join the Beta",
  },
  {
    name: "Pro Pack",
    price: "$1,999",
    period: "$399 per event after",
    description: "Best value for regular exhibitors.",
    features: [
      "Everything in Starter",
      "5 events included",
      "AI Profile Creation",
      "Pre-engagement outreach to schedule onsite meetings",
      "Know-Before-You-Go trainings",
      "Priority support",
    ],
    featured: true,
    ctaLabel: "Join the Beta",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Unlimited leads and events.",
    features: [
      "Everything in Pro Pack",
      "Dedicated account team",
      "Custom integrations",
      "Volume discounts",
    ],
    ctaLabel: "Contact Sales",
  },
];

const Pricing = () => {
  const handleJoinBeta = () => {
    window.open("https://5j5ywgl6e54.typeform.com/to/C9LUHQ2t", "_blank");
  };
  const handleContactSales = () => {
    window.location.href = "mailto:sales@exhibitors.ai";
  };

  return (
    <section id="pricing" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary mb-3">
              Pricing
            </div>
            <h2 className="font-serif text-3xl md:text-[44px] font-light leading-[1.15] tracking-[-0.01em] text-foreground mb-4">
              Plans designed to scale with your events
            </h2>
            <p className="text-[15px] text-ink-secondary max-w-lg mx-auto leading-[1.7]">
              Choose the plan that fits your trade show cadence.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {plans.map((plan, idx) => (
            <ScrollAnimation key={plan.name} delay={idx * 120}>
              <div
                className="h-full bg-card rounded-[18px] p-8 flex flex-col border"
                style={{
                  borderColor: plan.featured ? "var(--primary)" : "var(--border-light)",
                  boxShadow: plan.featured ? "var(--shadow-2)" : "none",
                }}
              >
                {plan.featured && (
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary mb-3">
                    Most Popular
                  </div>
                )}
                <h3 className="font-serif text-xl text-foreground mb-3">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-serif text-5xl font-light text-foreground leading-none">
                    {plan.price}
                  </span>
                </div>
                {plan.period && (
                  <div className="text-[11px] text-ink-muted mb-2">{plan.period}</div>
                )}
                <p className="text-sm text-ink-secondary mb-6 leading-[1.6]">
                  {plan.description}
                </p>
                <ul className="space-y-3 flex-grow mb-7">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="w-[16px] h-[16px] text-primary flex-shrink-0 mt-[2px]" />
                      <span className="text-ink-secondary leading-[1.5]">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full h-11 text-[14px] font-medium ${
                    plan.featured ? "" : "bg-foreground text-background hover:bg-foreground/90"
                  }`}
                  onClick={plan.ctaLabel === "Contact Sales" ? handleContactSales : handleJoinBeta}
                >
                  {plan.ctaLabel}
                </Button>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
