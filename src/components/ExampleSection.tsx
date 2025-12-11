import { Card } from "@/components/ui/card";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const ExampleSection = () => {
  const leads = [{
    name: "Jennifer Martinez",
    company: "Apple Inc.",
    email: "j.martinez@apple.com",
    notes: "Planning 2026 WWDC with 6,000+ attendees. Denver.",
    type: "Hot Lead",
    typeColor: "bg-red-500",
    expandedNotes: {
      needs: "Jennifer is organizing Apple's flagship WWDC 2026 event expecting 2,000+ attendees. She is actively searching for Hyatt hotel properties in Denver to accommodate her event guests and conference attendees.",
      solutions: "Present our Denver Hyatt portfolio including Grand Hyatt Denver and Hyatt Regency Denver. Highlight group booking capabilities, meeting spaces, and proximity to convention center. Schedule property tour."
    },
    research: "Apple Inc. is a $3T tech giant hosting 20+ annual events. WWDC is their premier developer conference with 6,000 in-person attendees and millions streaming. Key decision-maker in events team."
  }, {
    name: "Michael Chen",
    company: "TechCorp",
    email: "m.chen@techcorp.com",
    notes: "No notes captured",
    type: "Cold Lead",
    typeColor: "bg-blue-500",
    expandedNotes: {
      needs: "Limited information available. Michael showed initial interest by visiting booth but no specific requirements were discussed or documented during the interaction.",
      solutions: "Send introductory nurture sequence highlighting our value proposition. Schedule discovery call to understand their event management needs and current pain points."
    },
    research: "TechCorp is a mid-size SaaS company ($50M ARR) with 500 employees. They host quarterly user conferences and an annual summit. Growing events team looking to scale operations."
  }, {
    name: "Sarah Johnson",
    company: "Startup.io",
    email: "s.johnson@startup.io",
    notes: "Interested in nurture campaigns for Q1 launch. Wants demo next week.",
    type: "Reseller",
    typeColor: "bg-orange-500",
    expandedNotes: {
      needs: "Sarah's startup is launching Q1 and needs robust nurture campaign capabilities. She's actively evaluating solutions and requested a product demonstration for the following week.",
      solutions: "Prioritize demo scheduling within 48 hours. Prepare custom presentation showcasing nurture automation features. Discuss potential reseller partnership given their agency background."
    },
    research: "Startup.io is a fast-growing event marketing agency serving 50+ clients. They're seeking white-label solutions to offer clients. High potential for recurring revenue through reseller agreement."
  }];

  return (
    <section id="examples" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <ScrollAnimation>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Turn your messy lead list into immediate, personalized, sales engagement.
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Sales personalization at scale
            </p>
          </div>
        </ScrollAnimation>

        {/* Before/After Labels - Hidden on mobile */}
        <div className="hidden md:grid md:grid-cols-2 gap-6 max-w-7xl mx-auto mb-4">
          <div className="text-center">
            <span className="inline-block bg-gray-200 text-gray-700 px-4 py-1 rounded-full text-sm font-semibold">BEFORE</span>
          </div>
          <div className="text-center">
            <span className="inline-block bg-gradient-to-r from-purple-500 to-violet-600 text-white px-4 py-1 rounded-full text-sm font-semibold">AFTER</span>
          </div>
        </div>

        {/* Content Grid - Before & After Side by Side */}
        <ScrollAnimation delay={200}>
        <div className="grid md:grid-cols-2 gap-6 max-w-7xl mx-auto mb-8">
          {/* BEFORE: Lead Capture Table */}
          <Card className="bg-white border border-border/50 shadow-sm overflow-hidden">
            <div className="bg-gray-100 px-4 md:px-5 py-3 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-base md:text-lg font-semibold text-foreground">Leads Captured at Event</h3>
                <span className="md:hidden inline-block bg-gray-200 text-gray-700 px-3 py-0.5 rounded-full text-xs font-semibold">BEFORE</span>
              </div>
            </div>
            <div className="p-5">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-700 border-b border-gray-200">Name</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-700 border-b border-gray-200">Company</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-700 border-b border-gray-200">Email</th>
                      <th className="text-left py-3 px-3 text-sm font-semibold text-gray-700 border-b border-gray-200">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, index) => (
                      <tr key={index} className="border-b border-border/30 last:border-b-0">
                        <td className="py-3 px-3 text-sm text-foreground font-medium">{lead.name}</td>
                        <td className="py-3 px-3 text-sm text-muted-foreground">{lead.company}</td>
                        <td className="py-3 px-3 text-sm text-blue-600">{lead.email}</td>
                        <td className="py-3 px-3 text-sm text-muted-foreground">{lead.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>

          {/* AFTER: Enhanced Lead Intelligence Table */}
          <Card className="bg-white border-2 border-purple-200 shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-purple-100 to-violet-100 px-4 md:px-5 py-3 border-b border-purple-200">
              <div className="flex items-center justify-between">
                <h3 className="text-base md:text-lg font-semibold text-foreground flex items-center gap-2">
                  <span className="text-purple-600">✨</span> AI-Enhanced Lead Intelligence
                </h3>
                <span className="md:hidden inline-block bg-gradient-to-r from-purple-500 to-violet-600 text-white px-3 py-0.5 rounded-full text-xs font-semibold">AFTER</span>
              </div>
            </div>
            <div className="p-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-purple-50/70">
                      <th className="text-left py-2 px-2 font-semibold text-purple-900 border-b border-purple-200">Name</th>
                      <th className="text-left py-2 px-2 font-semibold text-purple-900 border-b border-purple-200">Lead Type</th>
                      <th className="text-left py-2 px-2 font-semibold text-purple-900 border-b border-purple-200">Expanded Notes</th>
                      <th className="text-left py-2 px-2 font-semibold text-purple-900 border-b border-purple-200">Research</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, index) => (
                      <tr key={index} className="border-b border-purple-100 last:border-b-0 align-top">
                        <td className="py-2 px-2 text-foreground font-medium align-middle">
                          <div>{lead.name.split(' ')[0]}</div>
                          <div className="text-muted-foreground">{lead.name.split(' ').slice(1).join(' ')}</div>
                        </td>
                        <td className="py-2 px-2 align-middle">
                          <span className={`${lead.typeColor} text-white px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap`}>
                            {lead.type}
                          </span>
                        </td>
                        <td className="py-2 px-2 max-w-[180px]">
                          <div className="space-y-1 group/notes cursor-pointer relative">
                            <div className="group-hover/notes:hidden">
                              <div>
                                <span className="font-bold text-green-700">Needs:</span>
                                <p className="text-muted-foreground line-clamp-2">{lead.expandedNotes.needs}</p>
                              </div>
                              <div>
                                <span className="font-bold text-blue-700">Solutions:</span>
                                <p className="text-muted-foreground line-clamp-2">{lead.expandedNotes.solutions}</p>
                              </div>
                            </div>
                            <div className="hidden group-hover/notes:block absolute z-10 left-0 top-0 bg-white border border-purple-200 rounded-lg shadow-xl p-3 min-w-[300px] max-w-[400px]">
                              <div className="space-y-2">
                                <div>
                                  <span className="font-bold text-green-700">Needs:</span>
                                  <p className="text-muted-foreground">{lead.expandedNotes.needs}</p>
                                </div>
                                <div>
                                  <span className="font-bold text-blue-700">Solutions:</span>
                                  <p className="text-muted-foreground">{lead.expandedNotes.solutions}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-2 px-2 text-muted-foreground max-w-[140px]">
                          <div className="group/research cursor-pointer relative">
                            <div className="line-clamp-4 bg-amber-50 p-1.5 rounded border border-amber-200 group-hover/research:invisible">
                              {lead.research}
                            </div>
                            <div className="hidden group-hover/research:block absolute z-10 left-0 top-0 bg-amber-50 border border-amber-300 rounded-lg shadow-xl p-3 min-w-[280px] max-w-[350px]">
                              {lead.research}
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
        </ScrollAnimation>

        {/* AI-Generated Email - Full Width at Bottom */}
        <ScrollAnimation delay={400}>
        <div className="max-w-3xl mx-auto">
          <Card className="bg-white border-2 border-purple-200 shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-purple-100 to-violet-100 px-5 py-3 border-b border-purple-200">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <span className="text-purple-600">✨</span> AI-Generated Email
              </h3>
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
                <p className="text-xs text-purple-600 italic">
                  ✨ Every email is uniquely crafted using AI to reference specific details from your booth conversations
                </p>
              </div>
            </div>
          </Card>
        </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default ExampleSection;
