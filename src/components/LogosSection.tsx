import hyattLogo from "@/assets/logos/hyatt-logo.jpg";
import visitIndyLogo from "@/assets/logos/visit-indy-logo.png";
import clarityLogo from "@/assets/logos/clarity-logo.png";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const LogosSection = () => {
  return (
    <section
      className="py-12 md:py-14 px-6 border-t border-b bg-background"
      style={{
        borderColor: "var(--border-light)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted text-center mb-8">
            Working with
          </div>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 lg:gap-20">
            <img
              src={hyattLogo}
              alt="Hyatt"
              className="h-14 md:h-16 object-contain opacity-65 hover:opacity-90 transition-opacity duration-200"
            />
            <img
              src={visitIndyLogo}
              alt="Visit Indy"
              className="h-14 md:h-16 object-contain opacity-65 hover:opacity-90 transition-opacity duration-200"
            />
            <img
              src={clarityLogo}
              alt="Clarity"
              className="h-14 md:h-16 object-contain opacity-65 hover:opacity-90 transition-opacity duration-200"
            />
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default LogosSection;
