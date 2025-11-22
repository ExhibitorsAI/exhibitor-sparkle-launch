import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselApi } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { Clock, AlertCircle, TrendingDown, Zap, Users, TrendingUp } from "lucide-react";
import hyattLogo from "@/assets/logos/hyatt-logo.jpg";
import visitIndyLogo from "@/assets/logos/visit-indy-logo.png";
import clarityLogo from "@/assets/logos/clarity-logo.png";
import ineventLogo from "@/assets/logos/inevent-logo.png";
const ProblemSolution = () => {
  const [api, setApi] = useState<CarouselApi>();

  const clientLogos = [
    { src: hyattLogo, alt: "Hyatt Hotels", name: "Hyatt" },
    { src: visitIndyLogo, alt: "Visit Indy", name: "Visit Indy" },
    { src: clarityLogo, alt: "Clarity", name: "Clarity" },
    { src: ineventLogo, alt: "InEvent", name: "InEvent" }
  ];

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [api]);

  return <>
    {/* Working With Section */}
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Working with:</h2>
          <Carousel
            setApi={setApi}
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {clientLogos.map((logo, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 basis-1/2 md:basis-1/4">
                  <div className="flex items-center justify-center p-6 h-32">
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="max-h-24 max-w-full object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>

    {/* Problem Section */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">The Exhibitor Follow-up Problem</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">90% of exhibitors lose deals because the follow-up process takes weeks, not hours</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Problem Side */}
          <div className="space-y-8">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-destructive mb-6">Status Quo for Exhibitors</h3>
            </div>
            
            <Card className="bg-card border-destructive/30">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-destructive" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2 text-lg">3-5 Week Follow-up</h4>
                      <p className="text-muted-foreground">Manual research and email writing creates massive delays</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="w-6 h-6 text-destructive" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2 text-lg">Generic Messages</h4>
                      <p className="text-muted-foreground">One-size-fits-all emails get ignored and deleted</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingDown className="w-6 h-6 text-destructive" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2 text-lg">Lost Sales Opportunities</h4>
                      <p className="text-muted-foreground">Potential revenue is wasted when leads aren't captured efficiently</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Solution Side */}
          <div className="space-y-8">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-primary mb-6">Exhibitors.ai Solutions</h3>
            </div>
            
            <Card className="bg-gradient-card border-primary/30">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Zap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2 text-lg">24-Hour Follow-up</h4>
                      <p className="text-muted-foreground">AI automatically enriches leads and generates personalized emails</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2 text-lg">Hyper-Personalization</h4>
                      <p className="text-muted-foreground">AI crafts unique emails based on role, grade level, and interests</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2 text-lg">Increase Sales Opportunities</h4>
                      <p className="text-muted-foreground">Hot and cold leads are engaged before competitors do</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            variant="cta" 
            size="lg" 
            className="text-lg px-8 py-6"
            onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Transform Your Follow-up Process
          </Button>
        </div>
      </div>
    </section>
  </>;
};
export default ProblemSolution;