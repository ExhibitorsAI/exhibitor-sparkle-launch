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
          <div className="flex justify-center mb-2">
            <img 
              src="/lovable-uploads/72b286fb-2b8b-41ab-9b33-a1700afa0eb0.png" 
              alt="Exhibitors.ai logo" 
              className="h-6 w-auto"
            />
          </div>
          <p className="text-sm opacity-80">
            © 2024 Exhibitors.ai. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
