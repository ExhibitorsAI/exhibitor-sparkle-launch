import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Testimonial from "@/components/Testimonial";
import ProblemsAndSolutions from "@/components/ProblemsAndSolutions";
import ExampleSection from "@/components/ExampleSection";
import LogosSection from "@/components/LogosSection";
import Benefits from "@/components/Benefits";
import Pricing from "@/components/Pricing";
import ProposalCTA from "@/components/ProposalCTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        <div id="hero">
          <Hero />
        </div>
        
        <Testimonial />
        
        <ProblemsAndSolutions />
        
        <Benefits />
        
        <ExampleSection />
        
        <LogosSection />
        
        <Pricing />
        
        <ProposalCTA />
      </main>
      
      {/* Footer */}
      <footer>
        {/* Gradient top bar */}
        <div className="h-2 bg-gradient-to-r from-purple-300 via-purple-400 to-violet-500" />
        
        <div className="bg-[hsl(240,80%,25%)] text-white py-12">
          <div className="container mx-auto px-6 text-center">
            <h3 className="text-2xl font-bold mb-4">
              Exhibitors.ai
            </h3>
            <p className="text-white/80 mb-4">
              Questions about which plan is right for you?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/80">
              <a href="tel:4158413027" className="hover:text-white transition-colors">
                (415) 841-3027
              </a>
              <a href="mailto:sales@exhibitors.ai" className="hover:text-white transition-colors">
                sales@exhibitors.ai
              </a>
            </div>
            <p className="text-white/60 text-sm mt-8">
              © 2025 Exhibitor Tech, Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
