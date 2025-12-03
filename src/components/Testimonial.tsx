const Testimonial = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://exhibitorsai-my.sharepoint.com/personal/sales_exhibitors_ai/_layouts/15/embed.aspx?UniqueId=ee73d7ff-bfbf-4450-b343-5a0733921dfe&embed=%7B%22hvm%22%3Atrue%2C%22ust%22%3Atrue%7D&referrer=StreamWebApp&referrerScenario=EmbedDialog.Create"
              className="absolute inset-0 w-full h-full"
              frameBorder="0"
              scrolling="no"
              allowFullScreen
              title="exhibitorsAIpromo.mp4"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
