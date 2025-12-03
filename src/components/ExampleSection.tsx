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
              <div className="space-y-1 mb-4 pb-3 border-b border-border/30">
                <div className="flex">
                  <span className="text-xs font-medium text-muted-foreground w-16">To:</span>
                  <span className="text-xs text-blue-600">j.martinez@apple.com</span>
                </div>
                <div className="flex">
                  <span className="text-xs font-medium text-muted-foreground w-16">Subject:</span>
                  <span className="text-xs text-foreground font-medium">Hyatt Denver Properties for WWDC 2026</span>
                </div>
              </div>
              <div className="text-sm text-foreground leading-relaxed space-y-3">
                <p>Hi Jennifer,</p>
                <p>Great meeting you and John at the expo yesterday! You mentioned you're planning WWDC 2026 with 2,000+ attendees and considering Denver as the destination.</p>
                <p>Hyatt can help make your event exceptional for your 2,000 guests at properties like the Grand Hyatt or the Hyatt Regency Denver.</p>
                <p>For next steps, let's schedule to discuss your vision and share our award-winning group amenities with you!</p>
                <div className="pt-2">
                  <p>Warm regards,</p>
                  <p className="font-medium">Sarah Thomas</p>
                  <p className="text-muted-foreground text-xs">Sales Manager, Hyatt Hotels — Denver</p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-border/30">
                <p className="text-xs text-blue-600 italic">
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