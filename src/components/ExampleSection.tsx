import { Card } from "@/components/ui/card";

const ExampleSection = () => {
  const leads = [
    {
      name: "Jennifer Martinez",
      email: "j.martinez@apple.com",
      company: "Apple",
      leadType: "Hot Lead",
      leadColor: "bg-red-500",
      needs: "Planning for the 2026 WWDC event with over 6,000 attendees. Requires automated lead capture and personalized follow-up strategies to manage engagement effectively.",
      solutions: "Propose a tailored follow-up strategy that leverages insights from the WWDC event. Offer integration solutions that can connect with their existing event technology stack.",
      research: "Apple is a leading global technology company renowned for its consumer electronics and software. Their annual WWDC is a significant event for developers. Their interest in automated lead capture suggests a focus on optimizing event engagement processes."
    },
    {
      name: "Michael Chen",
      email: "m.chen@techcorp.com",
      company: "TechCorp",
      leadType: "Cold Lead",
      leadColor: "bg-blue-500",
      needs: "No specific needs were captured during the initial interaction. This indicates a potential opportunity to explore their requirements.",
      solutions: "Initiate a discovery call to understand their current business challenges and identify how our services can provide value and address their needs.",
      research: "TechCorp is identified as a technology solutions provider. Further research is recommended to ascertain their specific market niche and current technology infrastructure to tailor our sales approach effectively."
    },
    {
      name: "Sarah Johnson",
      email: "s.johnson@startup.io",
      company: "Startup.io",
      leadType: "Reseller",
      leadColor: "bg-orange-500",
      needs: "Expressed interest in nurture campaigns for the Q1 launch and requested a demo for the upcoming week.",
      solutions: "Develop and present a targeted nurture campaign proposal. Schedule the demo for next week, ensuring a presentation that highlights features most relevant to their stated interests.",
      research: "Startup.io appears to be a platform or service catering to startups. Their interest in nurture campaigns and demos indicates they are actively evaluating solutions to drive growth and enhance customer engagement."
    }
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

        {/* Enhanced Lead Capture Table - Full Width */}
        <Card className="bg-white border border-border/50 shadow-sm overflow-hidden mb-8 max-w-7xl mx-auto">
          <div className="bg-blue-50 px-6 py-4 border-b border-blue-100">
            <h3 className="text-xl font-bold text-[hsl(240,80%,25%)]">Leads Captured at Event</h3>
          </div>
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full border border-blue-100 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-blue-50/70">
                    <th className="text-left py-4 px-4 text-sm font-bold text-[hsl(240,80%,25%)] border-b border-blue-100 w-28">Lead Type</th>
                    <th className="text-left py-4 px-4 text-sm font-bold text-[hsl(240,80%,25%)] border-b border-blue-100 w-36">Name</th>
                    <th className="text-left py-4 px-4 text-sm font-bold text-[hsl(240,80%,25%)] border-b border-blue-100 w-48">Email</th>
                    <th className="text-left py-4 px-4 text-sm font-bold text-[hsl(240,80%,25%)] border-b border-blue-100">Notes</th>
                    <th className="text-left py-4 px-4 text-sm font-bold text-[hsl(240,80%,25%)] border-b border-blue-100 w-72">Research</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, index) => (
                    <tr key={index} className="border-b border-blue-100/50 last:border-b-0 hover:bg-blue-50/30 transition-colors">
                      <td className="py-5 px-4 align-top">
                        <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-semibold text-white ${lead.leadColor} shadow-sm`}>
                          {lead.leadType}
                        </span>
                      </td>
                      <td className="py-5 px-4 align-top">
                        <span className="text-sm font-semibold text-[hsl(240,80%,25%)]">{lead.name}</span>
                      </td>
                      <td className="py-5 px-4 align-top">
                        <span className="text-sm text-blue-600">{lead.email}</span>
                      </td>
                      <td className="py-5 px-4 align-top">
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-xs font-bold text-[hsl(240,80%,25%)] uppercase tracking-wide mb-1">Needs</h4>
                            <p className="text-sm text-foreground leading-relaxed">{lead.needs}</p>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-[hsl(240,80%,25%)] uppercase tracking-wide mb-1">Solutions</h4>
                            <p className="text-sm text-foreground leading-relaxed">{lead.solutions}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-5 px-4 align-top">
                        <div className="bg-purple-50/50 rounded-lg p-3 border border-purple-100">
                          <h4 className="text-xs font-bold text-purple-700 uppercase tracking-wide mb-1">{lead.company}</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">{lead.research}</p>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        {/* AI-Generated Email - Below */}
        <Card className="bg-white border border-border/50 shadow-sm overflow-hidden max-w-3xl mx-auto">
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
    </section>
  );
};

export default ExampleSection;
