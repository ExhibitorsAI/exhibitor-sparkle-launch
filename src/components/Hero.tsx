import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-exhibition.jpg";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Modern exhibition hall with networking professionals" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      </div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-purple-light rounded-full opacity-20 animate-glow-pulse"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 bg-accent rounded-full opacity-30 animate-glow-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-blue rounded-full opacity-25 animate-glow-pulse delay-500"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-6xl mx-auto px-6">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Exhibitor Follow-up
            <span className="block bg-gradient-accent bg-clip-text text-transparent animate-glow-pulse">
              Automated
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-4xl mx-auto leading-relaxed">Create personalized follow-up emails for all your trade show leads—in seconds.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <Button 
              variant="waitlist" 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Join Waitlist
            </Button>
            <p className="text-primary-foreground/80 text-sm">
              🚀 24-hour lead enrichment guarantee
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-glow-pulse"></div>
        </div>
      </div>
    </section>;
};
export default Hero;