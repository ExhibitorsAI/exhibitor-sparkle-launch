import { ScrollAnimation } from "@/hooks/use-scroll-animation";
import ProductShowcase from "./ProductShowcase";

const ExampleSection = () => {
  return (
    <section id="examples" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Within minutes — Send personalized sales engagement
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your unfair advantage after every show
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
