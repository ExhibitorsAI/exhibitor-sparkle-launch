import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const ContentRow = () => {
  return (
    <section
      className="py-20 px-6"
      style={{ background: "var(--bg-warm)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollAnimation>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary mb-3">
                Your Voice, Amplified
              </div>
              <h2 className="font-serif text-3xl md:text-[44px] font-light leading-[1.15] tracking-[-0.01em] text-foreground mb-5">
                The hard part isn't sending &mdash; it's sounding like you.
              </h2>
              <p className="text-[15px] text-ink-secondary leading-[1.7]">
                Writing 200 personalized follow-up emails that actually sound like you wrote them is impossible by hand. Exhibitors.ai's generation profile captures your sales voice so every email feels personally crafted &mdash; because in every way that matters, it is.
              </p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={150}>
            <div
              className="bg-card rounded-[16px] p-6 border"
              style={{
                borderColor: "var(--border-light)",
                borderLeft: "3px solid var(--clay)",
                boxShadow: "var(--shadow-2)",
              }}
            >
              <div className="flex items-start justify-between gap-3 mb-1">
                <div>
                  <div className="font-serif text-[16px] text-foreground leading-tight">
                    James Rodriguez
                  </div>
                  <div className="text-[11px] text-ink-muted mt-[2px]">
                    Director of Sales &middot; BuildTech Solutions
                  </div>
                </div>
                <span
                  className="text-[9px] font-semibold uppercase tracking-[0.04em] px-2 py-[2px] rounded-[3px] whitespace-nowrap"
                  style={{ background: "var(--clay-light)", color: "var(--clay)" }}
                >
                  Existing Customer
                </span>
              </div>
              <div className="text-[11px] text-ink-muted mb-4">IBS &middot; Feb 2026</div>
              <div className="font-serif text-[13.5px] leading-[1.7] text-ink-secondary">
                James, thanks for stopping by our booth at IBS. It was great catching up on how BuildTech is expanding into the mid-Atlantic market &mdash; and on your plans for the hospitality vertical. I'd love to pick up where we left off on the specialty trades integration next month&hellip;
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span
                  className="text-[9px] font-semibold uppercase tracking-[0.04em] px-2 py-[2px] rounded-[3px]"
                  style={{ background: "var(--primary-light)", color: "var(--primary)" }}
                >
                  Your Voice
                </span>
                <span
                  className="text-[9px] font-semibold uppercase tracking-[0.04em] px-2 py-[2px] rounded-[3px]"
                  style={{ background: "var(--bg-page)", color: "var(--ink-muted)" }}
                >
                  Casual Tone
                </span>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default ContentRow;
