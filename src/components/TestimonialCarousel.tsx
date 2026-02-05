import { useEffect, useState } from "react";
import melanieLucero from "@/assets/melanie-lucero.jpg";
import ballysLogo from "@/assets/logos/ballys-logo.png";
import kevinHoff from "@/assets/kevin-hoff.png";
import classroomComposersLogo from "@/assets/logos/classroom-composers-logo.png";

interface Testimonial {
  image: string;
  name: string;
  title: string;
  quote: string;
  logo: string;
  logoAlt: string;
}

const testimonials: Testimonial[] = [
  {
    image: melanieLucero,
    name: "Melanie Lucero",
    title: "Director of Sales Optimization",
    quote: "A Game Changer",
    logo: ballysLogo,
    logoAlt: "Bally's",
  },
  {
    image: kevinHoff,
    name: "Kevin Hoff",
    title: "CEO of Classroom Composers",
    quote: "Exhibitors.ai gave us a clear, repeatable trade show process and helped drive a 50% increase in sales after the event.",
    logo: classroomComposersLogo,
    logoAlt: "Classroom Composers",
  },
];

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        setIsAnimating(false);
      }, 300);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const current = testimonials[currentIndex];

  return (
    <div className="mt-12 md:mt-16">
      <div
        className={`flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 transition-all duration-300 ${
          isAnimating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="flex-shrink-0">
          <img
            src={current.image}
            alt={current.name}
            className="w-20 h-20 md:w-32 md:h-32 rounded-full object-cover border-4 border-pink-300 shadow-lg"
          />
        </div>
        <div className="text-center md:text-left w-full md:w-80 min-h-[140px] md:min-h-[160px] flex flex-col justify-center">
          <p className="text-primary-foreground font-semibold italic text-lg md:text-2xl mb-2 md:mb-3 line-clamp-3">
            "{current.quote}"
          </p>
          <p className="text-primary-foreground font-medium text-base md:text-lg">
            {current.name}
          </p>
          <p className="text-primary-foreground/70 text-sm md:text-base">
            {current.title}
          </p>
          <img
            src={current.logo}
            alt={current.logoAlt}
            className="h-6 md:h-8 object-contain mt-2 mx-auto md:mx-0"
          />
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-4">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsAnimating(true);
              setTimeout(() => {
                setCurrentIndex(index);
                setIsAnimating(false);
              }, 300);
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
