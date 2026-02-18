import heroImage from "@/assets/hero-exhibition.jpg";
import kevinHoff from "@/assets/kevin-hoff.png";
const Hero = () => {
  return <section className="relative min-h-[94vh] flex items-center justify-center bg-gradient-hero overflow-hidden pt-20 md:pt-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Modern exhibition hall with networking professionals" className="w-full h-full object-cover object-top opacity-50" />
        <div className="absolute inset-0 bg-gradient-hero opacity-70"></div>
      </div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500 rounded-full opacity-20 animate-glow-pulse blur-3xl"></div>
        <div className="absolute top-32 right-10 w-64 h-64 bg-blue-400 rounded-full opacity-10 animate-glow-pulse delay-1000 blur-3xl"></div>
        <div className="absolute top-24 right-32 w-48 h-48 bg-blue-300 rounded-full opacity-8 animate-glow-pulse delay-500 blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-6xl mx-auto px-6">
        <div className="animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight bg-primary/10 backdrop-blur-md px-8 py-6 rounded-2xl border border-primary/20 shadow-xl">
            Automating
            <br />
            messy trade show leads
            <br />
            into <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-violet-400 bg-clip-text text-transparent">personalized sales engagement</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-4xl mx-auto leading-relaxed bg-pink-200/40 backdrop-blur-md px-6 py-4 rounded-xl border border-pink-300/30 shadow-lg">Turns every booth conversation into a personalized sales engagement—in seconds.</p>
          
          {/* Kevin Hoff Testimonial */}
          <div className="mt-12 md:mt-16">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
              <div className="flex-shrink-0">
                <img
                  src={kevinHoff}
                  alt="Kevin Hoff"
                  className="w-20 h-20 md:w-32 md:h-32 rounded-full object-cover border-4 border-red-500 shadow-lg"
                />
              </div>
              <div className="text-center md:text-left w-full md:w-96 flex flex-col justify-center">
                <p className="text-primary-foreground font-semibold italic text-lg md:text-xl mb-2 md:mb-3">
                  "Exhibitors.ai gave us a clear, repeatable trade show process and helped drive a 50% increase in sales after the event."
                </p>
                <p className="text-primary-foreground font-medium text-base md:text-lg">
                  Kevin Hoff
                </p>
                <p className="text-primary-foreground/70 text-sm md:text-base">
                  CEO, Classroom Composers
                </p>
              </div>
            </div>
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