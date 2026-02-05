import { useEffect, useState } from "react";
import melanieLucero from "@/assets/melanie-lucero.jpg";
import kevinHoff from "@/assets/kevin-hoff.png";

interface Testimonial {
  image: string;
  name: string;
  title: string;
  company: string;
  quote: string;
  borderColor: string;
}

const testimonials: Testimonial[] = [
  {
    image: melanieLucero,
    name: "Melanie Lucero",
    title: "Director of Sales Optimization",
    company: "Bally's",
    quote: "A Game Changer",
    borderColor: "border-pink-300",
  },
  {
    image: kevinHoff,
    name: "Kevin Hoff",
    title: "CEO",
    company: "Classroom Composers",
    quote: "Exhibitors.ai gave us a clear, repeatable trade show process and helped drive a 50% increase in sales after the event.",
    borderColor: "border-red-500",
  },
];

const TestimonialCarousel = () => {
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
    }, 6000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="mt-12 md:mt-16">
      <div
        className={`flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 transition-all duration-300 ${
          isAnimating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="flex-shrink-0">
          <img
            src={displayedTestimonial.image}
            alt={displayedTestimonial.name}
            className={`w-20 h-20 md:w-32 md:h-32 rounded-full object-cover border-4 shadow-lg ${displayedTestimonial.borderColor}`}
          />
        </div>
        <div className="text-center md:text-left w-full md:w-96 min-h-[160px] md:min-h-[180px] flex flex-col justify-center">
          <p className="text-primary-foreground font-semibold italic text-lg md:text-xl mb-2 md:mb-3">
            "{displayedTestimonial.quote}"
          </p>
          <p className="text-primary-foreground font-medium text-base md:text-lg">
            {displayedTestimonial.name}
          </p>
          <p className="text-primary-foreground/70 text-sm md:text-base">
            {displayedTestimonial.title}, {displayedTestimonial.company}
          </p>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-4">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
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
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-primary-foreground w-6"
                : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;
