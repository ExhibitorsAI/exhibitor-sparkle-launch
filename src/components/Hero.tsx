import { useState } from "react";
import kevinHoff from "@/assets/kevin-hoff.png";
import { Button } from "@/components/ui/button";

const DEMO_VIDEO_ID = "5Xq2yO_HoO0";

const Hero = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const handleJoinBeta = () => {
    window.open("https://5j5ywgl6e54.typeform.com/to/C9LUHQ2t", "_blank");
  };

  const scrollToHowItWorks = () => {
    const el = document.getElementById("examples");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-background pt-16 min-h-screen flex items-center">
      <div className="w-full px-6 md:px-10 lg:px-16 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14 items-center">

          {/* ─── LEFT: tagline + benefit (1/3) ─── */}
          <div className="lg:col-span-1 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                Automated Trade Show Follow-Up
              </span>
              <div className="h-px flex-1 bg-border max-w-[60px]" />
            </div>

            <h1 className="font-serif font-light text-foreground mb-10 tracking-[-0.02em]">
              <span className="block text-3xl md:text-4xl lg:text-[44px] leading-[1.2]">
                Turn every booth conversation into a
              </span>
              <span
                className="block italic text-5xl md:text-6xl lg:text-[80px] leading-[1.05] my-1"
                style={{
                  textDecoration: "underline",
                  textDecorationColor: "hsl(var(--primary))",
                  textDecorationThickness: "0.08em",
                  textUnderlineOffset: "0.06em",
                }}
              >
                meaningful
              </span>
              <span className="block text-3xl md:text-4xl lg:text-[44px] leading-[1.2]">
                follow-up &mdash; in minutes, not weeks.
              </span>
            </h1>

            <p className="text-[15px] text-ink-secondary leading-[1.7] mb-8">
              AI-powered personalization that sounds like you, not a template. Be first in every prospect's inbox after the show.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Button
                size="lg"
                className="h-12 px-7 text-[15px] font-medium"
                onClick={handleJoinBeta}
              >
                Join the Beta
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-7 text-[15px] font-medium border-border text-ink-secondary hover:text-foreground hover:border-ink-muted hover:bg-transparent"
                onClick={scrollToHowItWorks}
              >
                See How It Works
              </Button>
            </div>

            {/* Kevin Hoff — social-proof testimonial */}
            <div className="flex items-start gap-4 pt-6 border-t border-[color:var(--border-light)]">
              <img
                src={kevinHoff}
                alt="Kevin Hoff"
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
              <div className="text-sm">
                <p className="font-serif italic text-ink-secondary leading-snug mb-1">
                  "A clear, repeatable trade show process &mdash; 50% increase in sales after the event."
                </p>
                <p className="text-xs text-ink-muted">
                  <span className="font-medium text-foreground">Kevin Hoff</span>
                  <span className="mx-1.5">&middot;</span>
                  CEO, Classroom Composers
                </p>
              </div>
            </div>
          </div>

          {/* ─── RIGHT: video (2/3) ─── */}
          <div className="lg:col-span-2">
            <div
              className="relative w-full aspect-video rounded-[16px] overflow-hidden shadow-4"
              style={{ background: "var(--ink)" }}
            >
              {isVideoPlaying ? (
                <iframe
                  src={`https://www.youtube.com/embed/${DEMO_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                  title="Exhibitors AI Promo"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsVideoPlaying(true)}
                  aria-label="Play product demo video"
                  className="group absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(42,157,143,0.35) 0%, rgba(26,26,26,0.2) 45%, rgba(194,120,58,0.25) 100%)",
                    }}
                  />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[80px] h-[80px] rounded-full bg-white flex items-center justify-center shadow-3 transition-transform duration-200 group-hover:scale-110">
                      <div
                        className="ml-1 w-0 h-0"
                        style={{
                          borderTop: "16px solid transparent",
                          borderBottom: "16px solid transparent",
                          borderLeft: "24px solid var(--primary)",
                        }}
                      />
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-7 right-7 flex items-end justify-between text-white text-left gap-4">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60 mb-[6px]">
                        Watch Demo
                      </div>
                      <div className="font-serif text-[20px] leading-tight text-white max-w-[420px]">
                        From spreadsheet to sent follow-ups &mdash; in 2 minutes.
                      </div>
                    </div>
                    <div className="text-[13px] text-white/60 flex-shrink-0 pb-1 whitespace-nowrap">
                      2:00
                    </div>
                  </div>
                </button>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
