import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import aiAutomation from "@/assets/ai-automation.jpg";

const ValueProposition = () => {
  const features = [
    {
      title: "Auto-Enrichment",
      subtitle: "1.7s Processing",
      description: "Automatically enrich leads with up-to-date company insights",
      icon: "🚀"
    },
    {
      title: "Zero Process",
      subtitle: "Remove 3-5 weeks",
      description: "Eliminate manual follow-up tasks that delay sales goals",
      icon: "⚡"
    },
    {
      title: "Personalized Emails",
      subtitle: "AI-Generated",
      description: "Creates hyper-personalized sales emails for every prospect",
      icon: "🎯"
    },
    {
      title: "Cost Efficient",
      subtitle: "10x Productivity",
      description: "One exhibitor now has the power of 10 sales reps",
      icon: "💰"
    },
    {
      title: "Immediate ROI",
      subtitle: "24-Hour Promise",
      description: "Follow-up in less than 24 hours and scale sales opportunities",
      icon: "📈"
    },
    {
      title: "First-Mover Advantage",
      subtitle: "Win More Deals",
      description: "75% of deals go to the company that follows-up first",
      icon: "🏆"
    }
  ];

  return (
    <section className="py-24 bg-gradient-card">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Value to Exhibitors
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            In 24 hours, exhibitors will have an enriched lead list with hyper-personalized emails created for each lead
          </p>
          
          {/* Main Value Image */}
          <div className="max-w-6xl mx-auto mb-12">
            <img 
              src="/lovable-uploads/e11442c0-bda2-41ae-8a09-cdaf065112fe.png" 
              alt="Before and after comparison showing hot leads going cold vs personalized follow-up in seconds" 
              className="w-full h-auto rounded-lg shadow-elegant animate-wiggle" 
            />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-card hover:shadow-glow transition-all duration-300 transform hover:scale-105 border-primary/10"
            >
              <CardHeader className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <CardTitle className="text-xl font-bold text-foreground mb-2">
                  {feature.title}
                </CardTitle>
                <div className="text-sm font-semibold text-primary bg-secondary px-3 py-1 rounded-full inline-block">
                  {feature.subtitle}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ROI Section */}
        <div className="bg-gradient-hero rounded-2xl p-12 text-center shadow-glow">
          <h3 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            The 24-Hour Promise
          </h3>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            From booth visitor to personalized outreach in less than one day. 
            No more losing deals to faster competitors.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">24hrs</div>
              <div className="text-primary-foreground/80">Complete Process</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">75%</div>
              <div className="text-primary-foreground/80">First-Mover Advantage</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">10x</div>
              <div className="text-primary-foreground/80">Team Productivity</div>
            </div>
          </div>
          
          <Button variant="waitlist" size="lg" className="text-lg px-12 py-6">
            Join the Waitlist Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;