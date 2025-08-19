import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import ValueProposition from "@/components/ValueProposition";
import WaitlistForm from "@/components/WaitlistForm";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        <div id="hero">
          <Hero />
        </div>
        
        <div id="problem">
          <ProblemSolution />
        </div>
        
        <div id="value">
          <ValueProposition />
        </div>
        
        <div id="waitlist">
          <WaitlistForm />
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-6 text-center">
          <img 
            src="/lovable-uploads/239f540c-7ed1-44b4-aa04-b42259c042ae.png" 
            alt="Exhibitors.ai" 
            className="h-6 mx-auto mb-2"
          />
          <p className="text-sm opacity-80">
            © 2024 Exhibitors.ai. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
