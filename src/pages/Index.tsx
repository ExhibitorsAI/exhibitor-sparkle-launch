import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import LogosSection from "@/components/LogosSection";
import ProblemsAndSolutions from "@/components/ProblemsAndSolutions";
import Benefits from "@/components/Benefits";
import ExampleSection from "@/components/ExampleSection";
import ContentRow from "@/components/ContentRow";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import Pricing from "@/components/Pricing";
import PullQuote from "@/components/PullQuote";
import WaitlistForm from "@/components/WaitlistForm";
import ProposalCTA from "@/components/ProposalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main>
        <div id="hero">
          <Hero />
        </div>

        <Benefits />
        <LogosSection />
        <ProblemsAndSolutions />
        <ExampleSection />
        <ContentRow />
        <TestimonialCarousel />
        <Pricing />
        <PullQuote />
        <WaitlistForm />
        <ProposalCTA />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
