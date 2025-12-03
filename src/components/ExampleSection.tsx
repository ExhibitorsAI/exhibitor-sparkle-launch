import { Card } from "@/components/ui/card";
const ExampleSection = () => {
  const leads = [{
    name: "Jennifer Martinez",
    email: "j.martinez@apple.com",
    notes: "Planning 2026 WWDC with 6,000+ attendees. Needs automated lead capture and personalized follow-up."
  }, {
    name: "Michael Chen",
    email: "m.chen@techcorp.com",
    notes: "No notes captured"
  }, {
    name: "Sarah Johnson",
    email: "s.johnson@startup.io",
    notes: "Interested in nurture campaigns for Q1 launch. Wants demo next week."
  }];
  return <section id="examples" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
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
                    {leads.map((lead, index) => <tr key={index} className="border-b border-border/30 last:border-b-0">
                        <td className="py-3 px-3 text-sm text-foreground font-medium">{lead.name}</td>
                        <td className="py-3 px-3 text-sm text-blue-600">{lead.email}</td>
                        <td className="py-3 px-3 text-sm text-muted-foreground">{lead.notes}</td>
                      </tr>)}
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
                  <span className="ml-2 text-sm text-foreground">Hyatt Denver Properties for WWDC 2026</span>
                </div>
              </div>
              <p className="text-sm text-foreground leading-relaxed">Hi Jennifer,

Great meeting you and John at the expo yesterday! You mentioned you're planning WWDC 2026 with 2,000+ attendees and considering Denver as the destination.

Hyatt can help make your event exceptional for your 2,000 guests at properties like the Grand Hyatt or the Hyatt Regency Denver.

For next steps, let's schedule to discuss your vision and share our award-winning group amenities with you!

Warm regards,
Sarah Thomas
Sales Manager, Hyatt Hotels — Denver<br /><br />
                It was wonderful connecting with you and John Thomas at the expo! I understand you're planning WWDC 2026 in Denver with 2,000 attendees — what an exciting event to bring to our city.
                <br /><br />
                Hyatt can help make your event exceptional for your 2,000 guests at properties like the Grand Hyatt or the Hyatt Regency Denver.
                <br /><br />
                May I schedule a brief call to discuss your vision and how we can tailor a proposal for your group? I'm available at your convenience.
                <br /><br />
                Warm regards,<br />
                Sarah Thomas<br />
                Sales Manager, Hyatt Hotels — Denver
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
    </section>;
};
export default ExampleSection;