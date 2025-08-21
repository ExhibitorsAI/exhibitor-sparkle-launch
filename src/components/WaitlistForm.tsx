import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const WaitlistForm = () => {
  return (
    <section id="waitlist" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-card shadow-glow border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Join the Waitlist
              </CardTitle>
              <p className="text-lg text-muted-foreground">
                Be the first to try the AI lead platform built for exhibitors
              </p>
            </CardHeader>
            
            <CardContent className="p-4">
              <iframe 
                width="100%" 
                height="480px" 
                src="https://forms.office.com/Pages/ResponsePage.aspx?id=iT0_b4dQE0iDBs1OAI5Ya0rkX4KzkUpDqIg1hc6QNG9UN0lJMk1VQjA4SFNBOTJCNEVSQ1pZU1dGWi4u&embed=true" 
                frameBorder="0" 
                marginWidth={0} 
                marginHeight={0} 
                style={{border: 'none', maxWidth:'100%', maxHeight:'100vh'}} 
                allowFullScreen 
                title="Waitlist Form"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WaitlistForm;