import { Quote } from "lucide-react";
import melaniePhoto from "@/assets/melanie-lucero.jpg";
import ballysLogo from "@/assets/logos/ballys-logo.png";

const Testimonial = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-card border border-border rounded-2xl p-12 shadow-lg">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Photo */}
            <div className="flex-shrink-0">
              <img 
                src={melaniePhoto} 
                alt="Melanie Lucero" 
                className="w-32 h-32 rounded-full object-cover border-4 border-purple-light"
              />
            </div>
            
            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <Quote className="w-12 h-12 text-purple-blue mb-4 mx-auto md:mx-0" />
              <h3 className="text-3xl font-bold text-foreground mb-4">
                A Game Changer
              </h3>
              <p className="text-lg text-muted-foreground mb-4">
                Melanie Lucero
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Vice President Trade Shows, Bally's Corporation
              </p>
              <img 
                src={ballysLogo} 
                alt="Bally's Corporation" 
                className="h-12 mx-auto md:mx-0 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
