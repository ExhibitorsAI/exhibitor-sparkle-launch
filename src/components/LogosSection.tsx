import hyattLogo from "@/assets/logos/hyatt-logo.jpg";
import visitIndyLogo from "@/assets/logos/visit-indy-logo.png";
import clarityLogo from "@/assets/logos/clarity-logo.png";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const LogosSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <ScrollAnimation>
          <h3 className="text-center text-xl font-semibold text-muted-foreground mb-12">
            Working with:
          </h3>
        </ScrollAnimation>
        <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24">
          <ScrollAnimation delay={100}>
            <img 
              src={hyattLogo} 
              alt="Hyatt" 
              className="h-24 md:h-32 object-contain hover:scale-110 transition-all duration-300 drop-shadow-lg rounded-lg"
            />
          </ScrollAnimation>
          <ScrollAnimation delay={200}>
            <img 
              src={visitIndyLogo} 
              alt="Visit Indy" 
              className="h-24 md:h-32 object-contain hover:scale-110 transition-all duration-300 drop-shadow-lg rounded-lg"
            />
          </ScrollAnimation>
          <ScrollAnimation delay={300}>
            <img 
              src={clarityLogo} 
              alt="Clarity" 
              className="h-24 md:h-32 object-contain hover:scale-110 transition-all duration-300 drop-shadow-lg rounded-lg"
            />
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default LogosSection;
