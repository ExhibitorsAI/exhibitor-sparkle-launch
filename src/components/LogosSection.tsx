import hyattLogo from "@/assets/logos/hyatt-logo.jpg";
import visitIndyLogo from "@/assets/logos/visit-indy-logo.png";
import clarityLogo from "@/assets/logos/clarity-logo.png";
import michaelHoffman from "@/assets/michael-hoffman.png";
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
        <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 mb-16">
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

        {/* Testimonial */}
        <ScrollAnimation delay={400}>
          <div className="max-w-4xl mx-auto bg-card rounded-2xl p-6 md:p-10 shadow-lg border border-border">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <img 
                src={michaelHoffman} 
                alt="Michael Hoffman" 
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover flex-shrink-0 shadow-md"
              />
              <div className="text-center md:text-left">
                <blockquote className="text-base md:text-lg text-foreground/90 italic leading-relaxed mb-4">
                  "We know that trade shows are a key sales channel today. But only if you follow-up with your leads! We see over and over again that B2B sellers walk away from events with a long list of leads, only to squander the opportunities by not following-up quickly enough. Exhibitors.ai is here to solve this problem, and it will be a boon to the whole events industry."
                </blockquote>
                <div>
                  <p className="font-semibold text-foreground">Michael Hoffman</p>
                  <p className="text-sm text-muted-foreground">CEO, Gather Voices</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default LogosSection;
