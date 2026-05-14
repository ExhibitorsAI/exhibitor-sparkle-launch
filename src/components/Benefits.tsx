import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const benefits = [
  {
    label: "Recovered Revenue",
    metric: "$35,000",
    description:
      "Annually per exhibitor. Value unlocked by reaching leads while the conversation is still warm.",
  },
  {
    label: "Time Reclaimed",
    metric: "4\u20135 weeks",
    description:
      "The post-show follow-up window, compressed from weeks of manual work into a single day.",
  },
  {
    label: "Time to First Email",
    metric: "\u2264 24h",
    description:
      "From booth to inbox. The first vendor to follow up is the one who gets the meeting.",
  },
];

const Benefits = () => {
  return (
    <section
      className="py-20 px-6"
      style={{ background: "var(--bg-warm)" }}
    >
      <div className="max-w-6xl mx-auto">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary mb-3">
              The Numbers
            </div>
            <h2 className="font-serif text-3xl md:text-[44px] font-light leading-[1.15] tracking-[-0.01em] text-foreground">
              What exhibitors gain back
            </h2>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {benefits.map((b, idx) => (
            <ScrollAnimation key={idx} delay={idx * 120}>
              <div
                className="h-full bg-card rounded-[16px] p-8 text-center border"
                style={{ borderColor: "var(--border-light)" }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted mb-4">
                  {b.label}
                </div>
                <div className="font-serif text-[44px] md:text-5xl font-light text-primary mb-3 leading-none tracking-[-0.02em]">
                  {b.metric}
                </div>
                <div className="text-sm text-ink-secondary">{b.description}</div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
