import { ScrollAnimation } from "@/hooks/use-scroll-animation";
import ProductShowcase from "./ProductShowcase";

const ExampleSection = () => {
  return (
    <section id="examples" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary mb-3">
              The Platform
            </div>
            <h2 className="font-serif text-3xl md:text-[44px] font-light leading-[1.15] tracking-[-0.01em] text-foreground mb-4">
              Built for trade show professionals
            </h2>
            <p className="text-[15px] text-ink-secondary max-w-lg mx-auto leading-[1.7]">
              Your unfair advantage after every show.
            </p>
          </div>
        </ScrollAnimation>
        <ScrollAnimation delay={200}>
          <ProductShowcase />
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default ExampleSection;
