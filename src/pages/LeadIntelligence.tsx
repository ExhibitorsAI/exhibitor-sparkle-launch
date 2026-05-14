import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

/**
 * Maps lead types to design-system classification accents:
 * - Hot Lead   → clay  (warm lead, attention due)
 * - Cold Lead  → slate (research / informational)
 * - Reseller   → sage  (partnership / completed engagement)
 */
type Classification = {
  bg: string;
  light: string;
};

const CLASSIFICATION: Record<string, Classification> = {
  "Hot Lead":  { bg: "var(--clay)",  light: "var(--clay-light)"  },
  "Cold Lead": { bg: "var(--slate)", light: "var(--slate-light)" },
  "Reseller":  { bg: "var(--sage)",  light: "var(--sage-light)"  },
};

const LeadIntelligence = () => {
  const leads = [
    {
      name: "Jennifer Martinez",
      company: "Apple Inc.",
      email: "j.martinez@apple.com",
      notes: "Planning 2026 WWDC with 6,000+ attendees. Denver.",
      type: "Hot Lead",
      expandedNotes: {
        needs:
          "Jennifer is organizing Apple's flagship WWDC 2026 event expecting 2,000+ attendees. She is actively searching for Hyatt hotel properties in Denver to accommodate her event guests and conference attendees.",
        solutions:
          "Present our Denver Hyatt portfolio including Grand Hyatt Denver and Hyatt Regency Denver. Highlight group booking capabilities, meeting spaces, and proximity to convention center. Schedule property tour.",
      },
      research:
        "Apple Inc. is a $3T tech giant hosting 20+ annual events. WWDC is their premier developer conference with 6,000 in-person attendees and millions streaming. Key decision-maker in events team.",
      personalizedEmail: {
        subject: "Hyatt Denver Properties for WWDC 2026",
        body: `Hi Jennifer,

Great meeting you at the expo! You mentioned planning WWDC 2026 with 2,000+ attendees in Denver—that's exciting.

Hyatt has the perfect properties to make your event exceptional. The Grand Hyatt Denver offers 516 rooms just steps from the convention center, while the Hyatt Regency Denver at Colorado Convention Center provides 1,100 rooms with 60,000 sq ft of meeting space.

For an event of Apple's caliber, we can offer:
• Dedicated group booking coordinators
• Exclusive floor blocks for your VIP attendees
• State-of-the-art A/V in all meeting spaces
• Customized catering for 2,000+ guests

Would you be available for a property tour next week? I'd love to show you why top tech companies choose Hyatt for their flagship events.

Warm regards,
Sarah Thomas
Group Sales Manager, Hyatt Hotels — Denver`,
      },
    },
    {
      name: "Michael Chen",
      company: "TechCorp",
      email: "m.chen@techcorp.com",
      notes: "No notes captured",
      type: "Cold Lead",
      expandedNotes: {
        needs:
          "Limited information available. Michael showed initial interest by visiting booth but no specific requirements were discussed or documented during the interaction.",
        solutions:
          "Send introductory nurture sequence highlighting our value proposition. Schedule discovery call to understand their event management needs and current pain points.",
      },
      research:
        "TechCorp is a mid-size SaaS company ($50M ARR) with 500 employees. They host quarterly user conferences and an annual summit. Growing events team looking to scale operations.",
      personalizedEmail: {
        subject: "Elevate TechCorp's Events with Hyatt",
        body: `Hi Michael,

It was great connecting at the expo! I noticed TechCorp is growing rapidly—congratulations on the momentum.

As your team scales your quarterly conferences and annual summit, having the right venue partner becomes essential. Hyatt specializes in helping mid-size tech companies create memorable experiences that strengthen customer relationships.

Here's what we offer growing companies like TechCorp:
• Flexible meeting spaces that scale with your attendee count
• Dedicated event coordinators who understand tech events
• Competitive group rates with simplified booking
• Hybrid event capabilities with built-in A/V

I'd love to learn more about your upcoming events and share how we've helped similar companies. Would a 15-minute discovery call work for you this week?

Best,
Sarah Thomas
Group Sales Manager, Hyatt Hotels`,
      },
    },
    {
      name: "Sarah Johnson",
      company: "Startup.io",
      email: "s.johnson@startup.io",
      notes: "Interested in nurture campaigns for Q1 launch. Wants demo next week.",
      type: "Reseller",
      expandedNotes: {
        needs:
          "Sarah's startup is launching Q1 and needs robust nurture campaign capabilities. She's actively evaluating solutions and requested a product demonstration for the following week.",
        solutions:
          "Prioritize demo scheduling within 48 hours. Prepare custom presentation showcasing nurture automation features. Discuss potential reseller partnership given their agency background.",
      },
      research:
        "Startup.io is a fast-growing event marketing agency serving 50+ clients. They're seeking white-label solutions to offer clients. High potential for recurring revenue through reseller agreement.",
      personalizedEmail: {
        subject: "Hyatt Partnership Opportunity for Startup.io's 50+ Clients",
        body: `Hi Sarah,

Loved our conversation at the expo! Your agency's growth to 50+ clients is impressive, and I can see the potential for a strong partnership.

Since Startup.io specializes in event marketing, I wanted to share our agency partner program. We offer:

• Preferred agency rates across 1,200+ Hyatt properties worldwide
• Dedicated agency liaison for streamlined bookings
• Co-branded marketing materials for your client pitches
• Commission structure on referred group bookings
• Priority availability during peak seasons

Given your Q1 launch timeline, I'd love to discuss how we can support your clients' venue needs from day one. This could be a great differentiator for Startup.io.

Are you available for a demo this Thursday or Friday? I'll prepare a custom presentation on our agency partnership benefits.

Looking forward to it,
Sarah Thomas
Agency Partnerships, Hyatt Hotels`,
      },
    },
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <Card
            className="bg-card overflow-hidden"
            style={{
              borderColor: "var(--border-light)",
              boxShadow: "var(--shadow-2)",
            }}
          >
            <div
              className="px-4 md:px-5 py-3 border-b"
              style={{ background: "var(--bg-warm)", borderColor: "var(--border-light)" }}
            >
              <h1 className="font-serif text-lg md:text-xl text-foreground flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                AI-Enhanced Lead Intelligence
              </h1>
            </div>

            <div className="p-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: "var(--bg-hover)" }}>
                      <th
                        className="text-left py-2 px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted border-b"
                        style={{ borderColor: "var(--border-light)" }}
                      >
                        Name
                      </th>
                      <th
                        className="text-left py-2 px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted border-b"
                        style={{ borderColor: "var(--border-light)" }}
                      >
                        Lead Type
                      </th>
                      <th
                        className="text-left py-2 px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted border-b"
                        style={{ borderColor: "var(--border-light)" }}
                      >
                        Expanded Notes
                      </th>
                      <th
                        className="text-left py-2 px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted border-b"
                        style={{ borderColor: "var(--border-light)" }}
                      >
                        Research
                      </th>
                      <th
                        className="text-left py-2 px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted border-b"
                        style={{ borderColor: "var(--border-light)" }}
                      >
                        Personalized Email
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, index) => {
                      const cls = CLASSIFICATION[lead.type] ?? {
                        bg: "var(--ink-muted)",
                        light: "var(--bg-hover)",
                      };
                      return (
                        <tr
                          key={index}
                          className="border-b last:border-b-0 align-top"
                          style={{ borderColor: "var(--border-light)" }}
                        >
                          <td className="py-2 px-2 text-foreground font-medium align-middle">
                            <div>{lead.name.split(" ")[0]}</div>
                            <div className="text-ink-muted">
                              {lead.name.split(" ").slice(1).join(" ")}
                            </div>
                          </td>
                          <td className="py-2 px-2 align-middle">
                            <span
                              className="text-[9px] font-semibold uppercase tracking-[0.04em] px-2 py-[2px] rounded-[3px] whitespace-nowrap"
                              style={{ background: cls.light, color: cls.bg }}
                            >
                              {lead.type}
                            </span>
                          </td>
                          <td className="py-2 px-2 max-w-[180px]">
                            <div className="space-y-1 group/notes cursor-pointer relative">
                              <div className="group-hover/notes:hidden">
                                <div>
                                  <span
                                    className="text-[11px] font-semibold"
                                    style={{ color: "var(--sage)" }}
                                  >
                                    Needs:
                                  </span>
                                  <p className="text-ink-secondary line-clamp-2">
                                    {lead.expandedNotes.needs}
                                  </p>
                                </div>
                                <div>
                                  <span
                                    className="text-[11px] font-semibold"
                                    style={{ color: "var(--primary)" }}
                                  >
                                    Solutions:
                                  </span>
                                  <p className="text-ink-secondary line-clamp-2">
                                    {lead.expandedNotes.solutions}
                                  </p>
                                </div>
                              </div>
                              <div
                                className="hidden group-hover/notes:block absolute z-10 left-0 top-0 bg-card rounded-[8px] p-3 min-w-[300px] max-w-[400px] border"
                                style={{
                                  borderColor: "var(--border-light)",
                                  boxShadow: "var(--shadow-3)",
                                }}
                              >
                                <div className="space-y-2">
                                  <div>
                                    <span
                                      className="text-[11px] font-semibold"
                                      style={{ color: "var(--sage)" }}
                                    >
                                      Needs:
                                    </span>
                                    <p className="text-ink-secondary">
                                      {lead.expandedNotes.needs}
                                    </p>
                                  </div>
                                  <div>
                                    <span
                                      className="text-[11px] font-semibold"
                                      style={{ color: "var(--primary)" }}
                                    >
                                      Solutions:
                                    </span>
                                    <p className="text-ink-secondary">
                                      {lead.expandedNotes.solutions}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-2 text-ink-secondary max-w-[140px]">
                            <div className="group/research cursor-pointer relative">
                              <div
                                className="line-clamp-4 p-1.5 rounded-[4px] border group-hover/research:invisible"
                                style={{
                                  background: "var(--slate-light)",
                                  borderColor: "var(--slate-light)",
                                }}
                              >
                                {lead.research}
                              </div>
                              <div
                                className="hidden group-hover/research:block absolute z-10 left-0 top-0 rounded-[8px] p-3 min-w-[280px] max-w-[350px] border"
                                style={{
                                  background: "var(--slate-light)",
                                  borderColor: "var(--slate)",
                                  boxShadow: "var(--shadow-3)",
                                }}
                              >
                                {lead.research}
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-2 max-w-[200px]">
                            <div className="group/email cursor-pointer relative">
                              <div
                                className="p-2 rounded-[4px] border group-hover/email:invisible"
                                style={{
                                  background: "var(--primary-light)",
                                  borderColor: "var(--primary-light)",
                                }}
                              >
                                <div
                                  className="text-[11px] font-medium mb-1"
                                  style={{ color: "var(--primary)" }}
                                >
                                  To: {lead.email}
                                </div>
                                <div className="text-[11px] font-semibold text-foreground mb-1 line-clamp-1">
                                  {lead.personalizedEmail.subject}
                                </div>
                                <p className="text-ink-secondary text-[11px] line-clamp-3 whitespace-pre-line">
                                  {lead.personalizedEmail.body}
                                </p>
                              </div>
                              <div
                                className="hidden group-hover/email:block absolute z-10 right-0 top-0 bg-card rounded-[8px] p-4 min-w-[350px] max-w-[450px] border"
                                style={{
                                  borderColor: "var(--border-light)",
                                  boxShadow: "var(--shadow-4)",
                                  borderLeft: "3px solid var(--primary)",
                                }}
                              >
                                <div
                                  className="space-y-2 mb-3 pb-2 border-b"
                                  style={{ borderColor: "var(--border-light)" }}
                                >
                                  <div className="flex">
                                    <span className="text-[11px] font-medium text-ink-muted w-14">
                                      To:
                                    </span>
                                    <span className="text-[11px] text-primary">
                                      {lead.email}
                                    </span>
                                  </div>
                                  <div className="flex">
                                    <span className="text-[11px] font-medium text-ink-muted w-14">
                                      Subject:
                                    </span>
                                    <span className="text-[11px] text-foreground font-medium">
                                      {lead.personalizedEmail.subject}
                                    </span>
                                  </div>
                                </div>
                                <div className="font-serif text-[12px] text-ink-secondary whitespace-pre-line leading-[1.65]">
                                  {lead.personalizedEmail.body}
                                </div>
                                <div
                                  className="mt-3 pt-2 border-t flex items-center gap-1.5"
                                  style={{ borderColor: "var(--border-light)" }}
                                >
                                  <Sparkles className="w-3 h-3 text-primary" />
                                  <p className="text-[10px] text-primary italic">
                                    AI-generated based on booth notes & company research
                                  </p>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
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
