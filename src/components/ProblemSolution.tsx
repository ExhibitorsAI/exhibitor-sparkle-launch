import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ProblemSolution = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            The Exhibition Follow-up Problem
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Most exhibitors lose deals because follow-up takes weeks, not hours
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Problem Side */}
          <div className="space-y-8">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-destructive mb-6">Without Exhibitors.ai</h3>
            </div>
            
            <Card className="bg-gradient-accent border-destructive/20">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-destructive-foreground font-bold text-sm">×</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">3-5 Week Delay</h4>
                      <p className="text-muted-foreground">Manual research and follow-up process takes forever</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-destructive-foreground font-bold text-sm">×</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Generic Outreach</h4>
                      <p className="text-muted-foreground">One-size-fits-all emails that get ignored</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-destructive-foreground font-bold text-sm">×</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Lost Opportunities</h4>
                      <p className="text-muted-foreground">75% of deals go to companies that follow-up first</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Solution Side */}
          <div className="space-y-8">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-primary mb-6">With Exhibitors.ai</h3>
            </div>
            
            <Card className="bg-gradient-card border-primary/20 shadow-glow">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary-foreground font-bold text-sm">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold bg-gradient-white bg-clip-text text-transparent mb-2">24-Hour Automation</h4>
                      <p className="bg-gradient-white bg-clip-text text-transparent">Complete lead enrichment and follow-up in one day</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary-foreground font-bold text-sm">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold bg-gradient-white bg-clip-text text-transparent mb-2">Hyper-Personalized</h4>
                      <p className="bg-gradient-white bg-clip-text text-transparent">AI-crafted emails tailored to each prospect's business</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary-foreground font-bold text-sm">✓</span>
                    </div>
                    <div>
                      <h4 className="font-semibold bg-gradient-white bg-clip-text text-transparent mb-2">Immediate ROI</h4>
                      <p className="bg-gradient-white bg-clip-text text-transparent">Be first to follow-up and win more deals</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="cta" size="lg" className="text-lg px-8 py-6">
            Transform Your Follow-up Process
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;