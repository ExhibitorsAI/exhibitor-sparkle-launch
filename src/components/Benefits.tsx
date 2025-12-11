import { Card } from "@/components/ui/card";
import { Rocket, Clock, TrendingUp } from "lucide-react";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const benefits = [
  {
    metric: "10x",
    label: "Productivity",
    description: "Multiply your team's output",
    icon: Rocket
  },
  {
    metric: "40",
    label: "Hours Saved",
    description: "Per show, per sales rep",
    icon: Clock
  },
  {
    metric: "25%",
    label: "More Opportunities",
    description: "Increase in qualified leads",
    icon: TrendingUp
  }
];

const Benefits = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <ScrollAnimation key={index} delay={index * 150}>
                <Card 
                  className="aspect-auto md:aspect-square flex flex-col items-center justify-center text-center p-6 md:p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 hover:shadow-lg transition-shadow"
                >
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <span className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                    {benefit.metric}
                  </span>
                  <h3 className="text-xl md:text-2xl font-semibold mt-4 text-foreground">
                    {benefit.label}
                  </h3>
                  <p className="text-muted-foreground mt-2">
                    {benefit.description}
                  </p>
                </Card>
              </ScrollAnimation>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
