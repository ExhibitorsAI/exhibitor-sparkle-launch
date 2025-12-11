import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const Testimonial = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <ScrollAnimation>
          <div className="max-w-4xl mx-auto">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.youtube.com/embed/5Xq2yO_HoO0"
              className="absolute inset-0 w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Exhibitors AI Promo"
            />
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default Testimonial;
