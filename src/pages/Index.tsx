import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProblemsAndSolutions from "@/components/ProblemsAndSolutions";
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
          <ProblemsAndSolutions />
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
          <div className="text-lg font-semibold mb-2 bg-gradient-accent bg-clip-text text-transparent">
            Exhibitors.ai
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
