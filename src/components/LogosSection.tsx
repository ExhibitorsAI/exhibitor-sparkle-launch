import { useEffect, useState } from "react";
import hyattLogo from "@/assets/logos/hyatt-logo.jpg";
import visitIndyLogo from "@/assets/logos/visit-indy-logo.png";
import clarityLogo from "@/assets/logos/clarity-logo.png";
import michaelHoffman from "@/assets/michael-hoffman.png";
import melanieLucero from "@/assets/melanie-lucero.jpg";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

interface TestimonialData {
  image: string;
  name: string;
  title: string;
  company: string;
  quote: string;
}

const testimonials: TestimonialData[] = [
  {
    image: michaelHoffman,
    name: "Michael Hoffman",
    title: "CEO",
    company: "Gather Voices",
    quote: `"We know that trade shows are a key sales channel today. But only if you follow-up with your leads!\n\nB2B sellers walk away from events with a long list of leads, only to squander the opportunities by not following-up quickly enough.\n\nExhibitors.ai is here to solve this problem, and it will be a boon to the whole events industry."`,
  },
  {
    image: melanieLucero,
    name: "Melanie Lucero",
    title: "Director of Sales Optimization",
    company: "Bally's",
    quote: '"A Game Changer"',
  },
];

const LogosSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedTestimonial, setDisplayedTestimonial] = useState(testimonials[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        const nextIndex = (currentIndex + 1) % testimonials.length;
        setCurrentIndex(nextIndex);
        setDisplayedTestimonial(testimonials[nextIndex]);
        setTimeout(() => {
          setIsAnimating(false);
        }, 50);
      }, 300);
    }, 8000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleDotClick = (index: number) => {
    if (index !== currentIndex) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex(index);
        setDisplayedTestimonial(testimonials[index]);
        setTimeout(() => {
          setIsAnimating(false);
        }, 50);
      }, 300);
    }
  };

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
            <img src={hyattLogo} alt="Hyatt" className="h-24 md:h-32 object-contain hover:scale-110 transition-all duration-300 drop-shadow-lg rounded-lg" />
          </ScrollAnimation>
          <ScrollAnimation delay={200}>
            <img src={visitIndyLogo} alt="Visit Indy" className="h-24 md:h-32 object-contain hover:scale-110 transition-all duration-300 drop-shadow-lg rounded-lg" />
          </ScrollAnimation>
          <ScrollAnimation delay={300}>
            <img src={clarityLogo} alt="Clarity" className="h-24 md:h-32 object-contain hover:scale-110 transition-all duration-300 drop-shadow-lg rounded-lg" />
          </ScrollAnimation>
        </div>

        {/* Testimonial Carousel */}
        <ScrollAnimation delay={400}>
          <div className="max-w-4xl mx-auto bg-card rounded-2xl p-6 md:p-10 shadow-lg border border-border">
            <div
              className={`flex flex-col md:flex-row items-center md:items-start gap-6 transition-all duration-300 ${
                isAnimating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
              }`}
            >
              <img
                src={displayedTestimonial.image}
                alt={displayedTestimonial.name}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover flex-shrink-0 shadow-md"
              />
              <div className="text-center md:text-left">
                <blockquote className="text-base md:text-lg text-foreground/90 italic leading-relaxed mb-4 whitespace-pre-line">
                  {displayedTestimonial.quote}
                </blockquote>
                <div>
                  <p className="font-semibold text-foreground">{displayedTestimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {displayedTestimonial.title}, {displayedTestimonial.company}
                  </p>
                </div>
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-foreground w-6"
                      : "bg-muted-foreground/40 hover:bg-muted-foreground/60"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default LogosSection;
