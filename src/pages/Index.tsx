import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Testimonial from "@/components/Testimonial";
import ProblemsAndSolutions from "@/components/ProblemsAndSolutions";
import ExampleSection from "@/components/ExampleSection";
import LogosSection from "@/components/LogosSection";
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
        
        <ExampleSection />
        
        <LogosSection />
        
        <Pricing />
        
        <ProposalCTA />
      </main>
      
      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="text-center mb-6">
            <div className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Exhibitors.ai
            </div>
            <p className="text-slate-300 mb-4">
              Questions about which plan is right for you?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-slate-300">
              <a href="tel:4158413027" className="hover:text-white transition-colors">
                (415) 841-3027
              </a>
              <span className="hidden sm:inline">•</span>
              <a href="mailto:sales@exhibitors.ai" className="hover:text-white transition-colors">
                sales@exhibitors.ai
              </a>
            </div>
          </div>
          <div className="text-center text-sm text-slate-400 pt-6 border-t border-slate-700">
            © 2025 Exhibitors.ai. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
