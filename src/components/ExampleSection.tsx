import { ScrollAnimation } from "@/hooks/use-scroll-animation";
import productShowcase from "@/assets/product-showcase.png";

const ExampleSection = () => {
  return (
    <section id="examples" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Turn your messy lead list into immediate sales engagement
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Sales personalization at scale
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={200}>
          <div className="max-w-5xl mx-auto">
            <img
              src={productShowcase}
              alt="AI Message Generator showing lead selection, personalized email follow-ups, LinkedIn messages, and lead details"
              className="w-full rounded-2xl shadow-2xl border border-border/20"
            />
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default ExampleSection;
