import { useEffect, useRef, useState } from "react";
import michaelHoffman from "@/assets/michael-hoffman.png";
import melanieLucero from "@/assets/melanie-lucero.jpg";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

interface TestimonialItem {
  name: string;
  title: string;
  company: string;
  quote: string;
  image: string;
}

const testimonials: TestimonialItem[] = [
  {
    name: "Michael Hoffman",
    title: "CEO",
    company: "Gather Voices",
    quote:
      "We know that trade shows are a key sales channel today. But only if you follow-up with your leads! B2B sellers walk away from events with a long list of leads, only to squander the opportunities by not following-up quickly enough. Exhibitors.ai is here to solve this problem, and it will be a boon to the whole events industry.",
    image: michaelHoffman,
  },
  {
    name: "Melanie Lucero",
    title: "Director of Sales Optimization",
    company: "Bally's",
    quote: "A game changer.",
    image: melanieLucero,
  },
];

/**
 * Desktop: static grid — all testimonials visible side-by-side (up to 3 columns).
 * Mobile: native horizontal scroll-snap with dots that scroll to the selected slide.
 */
const TestimonialCarousel = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => {
      const slideWidth = el.clientWidth;
      if (slideWidth === 0) return;
      const idx = Math.round(el.scrollLeft / slideWidth);
      setActiveIndex(Math.max(0, Math.min(testimonials.length - 1, idx)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToIndex = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary mb-3">
              What Exhibitors Say
            </div>
            <h2 className="font-serif text-3xl md:text-[44px] font-light leading-[1.15] tracking-[-0.01em] text-foreground">
              Trusted by trade show professionals
            </h2>
          </div>
        </ScrollAnimation>

        <ScrollAnimation delay={150}>
          {/* Mobile: horizontal scroll-snap. Desktop: plain grid. */}
          {/*
            TODO: switch desktop grid to `lg:grid-cols-3` when we have a
            third testimonial. Flagged in questions-for-michel.md.
            Current: 2 cards, 2-col centered on desktop.
          */}
          <div
            ref={scrollerRef}
            className="
              flex md:grid md:grid-cols-2
              gap-5 md:gap-6
              overflow-x-auto md:overflow-visible
              snap-x snap-mandatory md:snap-none
              -mx-6 px-6 md:mx-0 md:px-0
              scrollbar-hide
              md:max-w-3xl md:mx-auto
            "
            style={{ scrollbarWidth: "none" }}
          >
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex-shrink-0 w-full md:w-auto snap-center"
              >
                <div
                  className="h-full bg-card rounded-[12px] p-7 border"
                  style={{ borderColor: "var(--border-light)" }}
                >
                  <div
                    className="text-sm mb-4 tracking-[2px]"
                    style={{ color: "var(--clay)" }}
                  >
                    ★★★★★
                  </div>
                  <p className="font-serif italic text-[15px] leading-[1.7] text-ink-secondary mb-6">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                    />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {t.name}
                      </div>
                      <div className="text-[11px] text-ink-muted">
                        {t.title} &mdash; {t.company}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollAnimation>

        {/* Dots — only visible on mobile since desktop shows all slides */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className="rounded-full transition-all duration-200"
              style={{
                width: idx === activeIndex ? "24px" : "8px",
                height: "8px",
                background:
                  idx === activeIndex ? "var(--ink)" : "var(--border)",
              }}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
