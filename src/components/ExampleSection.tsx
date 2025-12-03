import { Card } from "@/components/ui/card";

const ExampleSection = () => {
  const leads = [
    {
      name: "Jennifer Martinez",
      email: "j.martinez@apple.com",
      notes: "Planning 2026 WWDC with 6,000+ attendees. Needs automated lead capture and personalized follow-up.",
    },
    {
      name: "Michael Chen",
      email: "m.chen@techcorp.com",
      notes: "No notes captured",
    },
    {
      name: "Sarah Johnson",
      email: "s.johnson@startup.io",
      notes: "Interested in nurture campaigns for Q1 launch. Wants demo next week.",
    },
  ];

  return (
    <section id="examples" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Sales personalization at scale
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Turn your messy lead list into immediate, personalized, sales engagement.
          </p>
        </div>

        {/* Content Grid - Side by side */}
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Lead Capture Table */}
          <Card className="bg-white border border-border/50 shadow-sm overflow-hidden">
            <div className="bg-blue-50 px-5 py-3 border-b border-blue-100">
              <h3 className="text-lg font-semibold text-foreground">Leads Captured at Event</h3>
            </div>
            <div className="p-5">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-blue-50/70">
                      <th className="text-left py-3 px-3 text-sm font-semibold text-blue-900/80 border-b border-blue-100">Name</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-blue-900/80 border-b border-blue-100">Email</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-blue-900/80 border-b border-blue-100">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, index) => (
                      <tr key={index} className="border-b border-border/30 last:border-b-0">
                        <td className="py-3 px-3 text-sm text-foreground font-medium">{lead.name}</td>
                        <td className="py-3 px-3 text-sm text-blue-600">{lead.email}</td>
                        <td className="py-3 px-3 text-sm text-muted-foreground">{lead.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>

          {/* AI-Generated Email */}
          <Card className="bg-white border border-border/50 shadow-sm overflow-hidden">
            <div className="bg-blue-50 px-5 py-3 border-b border-blue-100">
              <h3 className="text-lg font-semibold text-foreground">AI-Generated Email</h3>
            </div>
            <div className="p-5">
              <div className="space-y-1 mb-4">
                <div>
                  <span className="text-sm font-semibold text-foreground">To:</span>
                  <span className="ml-2 text-sm text-blue-600">j.martinez@apple.com</span>
                </div>
                <div>
                  <span className="text-sm font-semibold text-foreground">Subject:</span>
                  <span className="ml-2 text-sm text-foreground">Streamline Your WWDC 2026 Event Planning</span>
                </div>
              </div>
              <p className="text-sm text-foreground leading-relaxed">
                Hi Jennifer,
                <br /><br />
                Great meeting you at the expo yesterday! You mentioned you're planning WWDC 2026 with 6,000+ attendees and need a better way to handle lead capture and personalized follow-up.
                <br /><br />
                That's what Exhibitors.ai automates - fast lead collection, instant enrichment, and tailored outreach your partners will love.
                <br /><br />
                Does this cover everything you need? Let's discuss on a follow-up call next Monday at 11am.
                <br /><br />
                Best,<br />
                Your Event Solutions Team
              </p>
              <div className="mt-4">
                <p className="text-sm text-blue-600 italic">
                  ✨ Every email is uniquely crafted using AI to reference specific details from your booth conversations
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ExampleSection;
