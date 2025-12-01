import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-exhibition.jpg";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Modern exhibition hall with networking professionals" className="w-full h-full object-cover object-top opacity-50" />
        <div className="absolute inset-0 bg-gradient-hero opacity-70"></div>
      </div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500 rounded-full opacity-20 animate-glow-pulse blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-pink-500 rounded-full opacity-20 animate-glow-pulse delay-1000 blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-6xl mx-auto px-6">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight bg-background/20 backdrop-blur-sm px-8 py-6 rounded-2xl border border-border/20">
            Trade shows leads move{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              fast
            </span>
            .
            <br />
            Exhibitors.ai{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              follows-up
            </span>{" "}
            <span className="bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">
              faster
            </span>
            .
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-12 max-w-4xl mx-auto leading-relaxed">
            Automatically generate personalized sales emails for every single trade show lead in seconds. AI-Powered to follow-up with leads faster than anyone.
          </p>
        </div>
      </div>

      {/* Pink CTA Banner */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-r from-pink-500 to-pink-600 py-4">
        <p className="text-center text-white font-semibold text-lg px-6">
          Trade shows leads move fast. Exhibitors.ai follows-up faster.
        </p>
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