import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import ProblemsAndSolutions from "@/components/ProblemsAndSolutions";
import ExampleSection from "@/components/ExampleSection";
import ValueProposition from "@/components/ValueProposition";
import Pricing from "@/components/proposal/Pricing";
import ProposalCTA from "@/components/proposal/ProposalCTA";
import LogosSection from "@/components/LogosSection";

const Index = () => {
  return <div className="min-h-screen">
      {/* Header with Logo */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent">
            Exhibitors.ai
          </div>
        </div>
      </header>

      <main>
        <Hero />
        
        <ProblemsAndSolutions />
        <ExampleSection />
        
        <Pricing />
        <LogosSection />
        <ProposalCTA />
      </main>
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-6 text-center space-y-4">
          <div className="text-lg font-semibold mb-2 text-primary-foreground">
            Exhibitors.ai
          </div>
          <div className="space-y-2">
            <p className="text-sm opacity-90">
              Questions about which plan is right for you?
            </p>
            <div className="flex items-center justify-center gap-6 flex-wrap text-sm">
              <a href="tel:+14158413027" className="flex items-center gap-2 text-primary-foreground hover:underline opacity-90">
                (415) 841-3027
              </a>
              <a href="mailto:sales@exhibitors.ai" className="text-primary-foreground hover:underline opacity-90">
                sales@exhibitors.ai
              </a>
            </div>
          </div>
          <p className="text-sm opacity-80 pt-2">
            © 2025 Exhibitors.ai. All rights reserved.
          </p>
        </div>
      </footer>
    </div>;
};

export default Index;
