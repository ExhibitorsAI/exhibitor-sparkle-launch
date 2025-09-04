import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import aiAutomation from "@/assets/ai-automation.jpg";
const ValueProposition = () => {
  const features = [{
    title: "Auto-Enrichment",
    subtitle: "1.7s Processing",
    description: "Automatically enrich leads with up-to-date company insights",
    icon: "🚀"
  }, {
    title: "Zero Process",
    subtitle: "Remove 3-5 weeks",
    description: "Eliminate manual follow-up tasks that delay sales goals",
    icon: "⚡"
  }, {
    title: "Personalized Emails",
    subtitle: "AI-Generated",
    description: "Creates hyper-personalized sales emails for every prospect",
    icon: "🎯"
  }, {
    title: "Cost Efficient",
    subtitle: "10x Productivity",
    description: "One exhibitor now has the power of 10 sales reps",
    icon: "💰"
  }, {
    title: "Immediate ROI",
    subtitle: "24-Hour Promise",
    description: "Follow-up in less than 24 hours and scale sales opportunities",
    icon: "📈"
  }, {
    title: "First-Mover Advantage",
    subtitle: "Win More Deals",
    description: "75% of deals go to the company that follows-up first",
    icon: "🏆"
  }];
  return <section className="pt-8 pb-24 bg-gradient-card">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Solution for Exhibitors</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">Exhibitors.ai is your AI follow-up tool to generate hundreds of hyper-personalized emails for all your event leads in seconds</p>
          
          {/* Main Value Image */}
          <div className="max-w-6xl mx-auto mb-12">
            <img src="/lovable-uploads/e11442c0-bda2-41ae-8a09-cdaf065112fe.png" alt="Before and after comparison showing hot leads going cold vs personalized follow-up in seconds" className="w-full h-auto rounded-lg shadow-elegant animate-wiggle" />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => <Card key={index} className="bg-card hover:shadow-glow transition-all duration-300 transform hover:scale-105 border-primary/10">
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
            </Card>)}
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
          
          <Button variant="waitlist" size="lg" className="text-lg px-12 py-6" onClick={() => document.getElementById('waitlist')?.scrollIntoView({
          behavior: 'smooth'
        })}>
            Join the Waitlist Today
          </Button>
        </div>

        {/* Services Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Services
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Complete AI-powered solutions for modern exhibitors
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* AI Follow-up */}
            <Card className="bg-card hover:shadow-glow transition-all duration-300 transform hover:scale-105 border-primary/10">
              <CardHeader className="text-center">
                <div className="text-4xl mb-4">⚡️</div>
                <CardTitle className="text-xl font-bold text-foreground mb-2">
                  AI Follow-up
                </CardTitle>
                <div className="text-sm font-semibold text-primary bg-secondary px-3 py-1 rounded-full inline-block">
                  Core Service
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Automatically generate hyper-personalized follow-up emails for every lead within 24 hours. 
                  AI analyzes prospect data and creates compelling outreach that converts.
                </p>
              </CardContent>
            </Card>

            {/* Universal Lead Capture */}
            <Card className="bg-card hover:shadow-glow transition-all duration-300 transform hover:scale-105 border-primary/10 relative">
              <div className="absolute -top-3 -right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold shadow-lg z-10">
                Coming Soon
              </div>
              <CardHeader className="text-center">
                <div className="text-4xl mb-4">📱</div>
                <CardTitle className="text-xl font-bold text-foreground mb-2">
                  Universal Lead Capture
                </CardTitle>
                <div className="text-sm font-semibold text-muted-foreground bg-muted px-3 py-1 rounded-full inline-block">
                  Next Release
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Capture any business card, badge, or nametag instantly with AI-powered recognition. 
                  No more manual data entry or lost leads.
                </p>
              </CardContent>
            </Card>

            {/* Additional AI Services */}
            <Card className="bg-card hover:shadow-glow transition-all duration-300 transform hover:scale-105 border-primary/10">
              <CardHeader className="text-center">
                <div className="text-4xl mb-4">❤️</div>
                <CardTitle className="text-xl font-bold text-foreground mb-2">
                  Additional AI Services
                </CardTitle>
                <div className="text-sm font-semibold text-primary bg-secondary px-3 py-1 rounded-full inline-block">
                  Enhanced Suite
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-muted-foreground text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>Trade Show Pre-Engagement</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>AI Contact Enrichment</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>AI Lead Suggestion</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span>AI Research & Insights</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>;
};
export default ValueProposition;