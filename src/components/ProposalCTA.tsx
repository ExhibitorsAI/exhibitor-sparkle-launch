import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

const ProposalCTA = () => {
  const handleJoinBeta = () => {
    window.open("https://5j5ywgl6e54.typeform.com/to/C9LUHQ2t", "_blank");
  };

  return (
    <section className="py-20 px-6" style={{ background: "var(--primary-dark)" }}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-[44px] font-light leading-[1.15] tracking-[-0.01em] text-white mb-5">
          Ready to transform your trade show follow-up?
        </h2>
        <p className="text-base text-white leading-[1.7] mb-10 max-w-2xl mx-auto">
          Join the exhibitors who are winning more deals with AI-powered sales personalization.
        </p>

        <Button
          size="lg"
          className="h-14 px-10 text-[15px] font-medium bg-white text-[color:var(--primary-dark)] hover:bg-white/95 mb-10"
          onClick={handleJoinBeta}
        >
          Join the Beta
        </Button>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white text-sm">
          <a
            href="tel:4158413027"
            className="flex items-center gap-2 hover:underline"
          >
            <Phone className="w-4 h-4" />
            <span>(415) 841-3027</span>
          </a>
          <a
            href="mailto:sales@exhibitors.ai"
            className="flex items-center gap-2 hover:underline"
          >
            <Mail className="w-4 h-4" />
            <span>sales@exhibitors.ai</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProposalCTA;
