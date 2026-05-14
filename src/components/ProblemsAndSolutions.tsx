import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const beforeItems = [
  "Writing personalized emails from messy notes takes weeks",
  "Sorting leads, prioritizing, and researching companies takes days",
  "Manual follow-up workload drags down your whole sales team",
  "Generic templates get ignored by prospects",
  "Lost deals because competitors reached out first",
];

const afterItems = [
  "Personalized follow-up emails generated in seconds",
  "AI enriches, prioritizes, and researches every lead automatically",
  "One person handles what used to take an entire team",
  "Each email sounds like you personally wrote it",
  "Be the first vendor in every prospect's inbox after the show",
];

const ProblemsAndSolutions = () => {
  return (
    <section id="problem" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary mb-3">
              The Difference
            </div>
            <h2 className="font-serif text-3xl md:text-[44px] font-light leading-[1.15] tracking-[-0.01em] text-foreground mb-4">
              Before &amp; after Exhibitors.ai
            </h2>
            <p className="text-[15px] text-ink-secondary max-w-lg mx-auto leading-[1.7]">
              What AI-powered trade show follow-up changes about the week after a show.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <ScrollAnimation>
            <div
              className="h-full bg-card rounded-[16px] p-7 md:p-8 border"
              style={{ borderColor: "var(--border-light)" }}
            >
              <span
                className="inline-block text-[11px] font-bold uppercase tracking-[0.08em] px-3 py-1 rounded-[4px] mb-5"
                style={{ background: "var(--error-light)", color: "var(--error)" }}
              >
                Before
              </span>
              <h3 className="font-serif text-2xl text-foreground mb-4">The old way</h3>
              <ul className="space-y-2 mb-6">
                {beforeItems.map((item, i) => (
                  <li
                    key={i}
                    className="pl-6 relative text-[14px] text-ink-secondary leading-[1.7]"
                  >
                    <span
                      className="absolute left-0 font-semibold"
                      style={{ color: "var(--error)" }}
                    >
                      ✕
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div
                className="pt-5 border-t"
                style={{ borderColor: "var(--border-light)" }}
              >
                <div
                  className="font-serif text-4xl font-light"
                  style={{ color: "var(--error)" }}
                >
                  3&ndash;5 weeks
                </div>
                <div className="text-xs text-ink-muted mt-1">
                  Average time to complete post-show follow-up
                </div>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={150}>
            <div
              className="h-full bg-card rounded-[16px] p-7 md:p-8 border"
              style={{ borderColor: "var(--border-light)" }}
            >
              <span
                className="inline-block text-[11px] font-bold uppercase tracking-[0.08em] px-3 py-1 rounded-[4px] mb-5"
                style={{ background: "var(--sage-light)", color: "var(--sage)" }}
              >
                After
              </span>
              <h3 className="font-serif text-2xl text-foreground mb-4">
                With Exhibitors.ai
              </h3>
              <ul className="space-y-2 mb-6">
                {afterItems.map((item, i) => (
                  <li
                    key={i}
                    className="pl-6 relative text-[14px] text-ink-secondary leading-[1.7]"
                  >
                    <span
                      className="absolute left-0 font-semibold"
                      style={{ color: "var(--sage)" }}
                    >
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div
                className="pt-5 border-t"
                style={{ borderColor: "var(--border-light)" }}
              >
                <div
                  className="font-serif text-4xl font-light"
                  style={{ color: "var(--sage)" }}
                >
                  24 hours
                </div>
                <div className="text-xs text-ink-muted mt-1">
                  Average time to complete post-show follow-up
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default ProblemsAndSolutions;
