import { Card } from "@/components/ui/card";

const LeadIntelligence = () => {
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <Card className="bg-white border-2 border-purple-200 shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-purple-100 to-violet-100 px-4 md:px-5 py-3 border-b border-purple-200">
              <h1 className="text-lg md:text-xl font-semibold text-foreground flex items-center gap-2">
                <span className="text-purple-600">✨</span> AI-Enhanced Lead Intelligence
              </h1>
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
      </div>
    </div>
  );
};

export default LeadIntelligence;
