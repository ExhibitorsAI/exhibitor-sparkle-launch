import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const PullQuote = () => {
  return (
    <section
      className="py-20 md:py-24 px-6"
      style={{ background: "var(--ink)" }}
    >
      <ScrollAnimation>
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-serif italic text-2xl md:text-[36px] font-light leading-[1.4] text-white mb-6">
            "The first vendor to follow up after a trade show is the one who gets the meeting. Exhibitors.ai makes sure that vendor is always us."
          </p>
          <p className="text-[13px] text-white/75">
            <strong className="text-white font-medium">Head of Business Development</strong>
            <span className="mx-1.5">&mdash;</span>
            National Home Builder
          </p>
        </div>
      </ScrollAnimation>
    </section>
  );
};

export default PullQuote;
