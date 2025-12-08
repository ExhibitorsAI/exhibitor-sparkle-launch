import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$499",
      period: "",
      description: "Perfect for a strategic trade show",
      features: [
        "1 event included",
        "Auto-enrichment for all leads",
        "Lead Management dashboard",
        "AI-personalized follow-up emails",
        "Email support"
      ],
      buttonText: "Get Started",
      buttonVariant: "outline" as const,
      highlighted: false
    },
    {
      name: "5 Event Pro Pack",
      price: "$1,250",
      period: "($250/event)",
      description: "Best value for regular exhibitors",
      badge: "20% Savings",
      popular: true,
      features: [
        "5 events included",
        "All Starter features",
        "Pre-engagement add-on",
        "Better per-event value",
        "Onboarding support for all users"
      ],
      buttonText: "Get Started",
      buttonVariant: "default" as const,
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Unlimited leads",
      features: [
        "All Pro features",
        "Custom integrations",
        "Dedicated account team",
        "Volume discounts"
      ],
      buttonText: "Contact Sales",
      buttonVariant: "outline" as const,
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-white via-purple-50 to-purple-100">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Plans Designed to Scale With Your Events
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your trade show needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`p-8 relative ${
                plan.highlighted 
                  ? "border-4 border-purple-400 shadow-2xl scale-105" 
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white">
                  Most Popular
                </Badge>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                {plan.badge && (
                  <Badge variant="secondary" className="mb-4">
                    {plan.badge}
                  </Badge>
                )}
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">
                    {plan.period}
                  </span>
                </div>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.buttonVariant}
                className="w-full"
                size="lg"
              >
                {plan.buttonText}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
