import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

const ProposalCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-purple-700">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Transform Your Follow-Up?
        </h2>
        <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
          Join the exhibitors who are winning more deals with faster, personalized outreach.
        </p>
        
        <Button 
          size="lg" 
          className="text-lg px-12 py-7 mb-8 bg-gray-200 hover:bg-gray-300 text-purple-600 font-semibold"
          onClick={() => window.open('https://5j5ywgl6e54.typeform.com/to/C9LUHQ2t', '_blank')}
        >
          Join Beta
        </Button>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white">
          <a 
            href="tel:4158413027" 
            className="flex items-center gap-2 hover:text-blue-200 transition-colors"
          >
            <Phone className="w-5 h-5" />
            <span>(415) 841-3027</span>
          </a>
          <a 
            href="mailto:sales@exhibitors.ai" 
            className="flex items-center gap-2 hover:text-blue-200 transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span>sales@exhibitors.ai</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProposalCTA;
