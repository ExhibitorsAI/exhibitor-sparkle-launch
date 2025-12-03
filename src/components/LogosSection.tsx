import hyattLogo from "@/assets/logos/hyatt-logo.jpg";
import visitIndyLogo from "@/assets/logos/visit-indy-logo.png";
import clarityLogo from "@/assets/logos/clarity-logo.png";

const LogosSection = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <h3 className="text-center text-xl font-semibold text-muted-foreground mb-12">
          Working with:
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24">
          <img 
            src={hyattLogo} 
            alt="Hyatt" 
            className="h-24 md:h-32 object-contain hover:scale-110 transition-all duration-300 drop-shadow-lg rounded-lg"
          />
          <img 
            src={visitIndyLogo} 
            alt="Visit Indy" 
            className="h-24 md:h-32 object-contain hover:scale-110 transition-all duration-300 drop-shadow-lg rounded-lg"
          />
          <img 
            src={clarityLogo} 
            alt="Clarity" 
            className="h-24 md:h-32 object-contain hover:scale-110 transition-all duration-300 drop-shadow-lg rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default LogosSection;
