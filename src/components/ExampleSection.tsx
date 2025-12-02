import { Sparkles, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";

const ExampleSection = () => {
  const leads = [
    {
      name: "Jennifer Martinez",
      title: "Event Director",
      email: "j.martinez@apple.com",
      notes: "Planning 2026 WWDC with 6,000+ attendees. Needs automated lead capture and personalized follow-up.",
      badge: { text: "Hot Lead", color: "bg-red-500" }
    },
    {
      name: "Michael Chen",
      title: "Marketing Manager",
      email: "m.chen@techcorp.com",
      notes: "",
      badge: { text: "Cold Lead", color: "bg-gray-400" }
    },
    {
      name: "Sarah Johnson",
      title: "CEO",
      email: "s.johnson@startup.io",
      notes: "",
      badge: { text: "Marketing Funnel", color: "bg-blue-500" }
    }
  ];

  return (
    <section id="examples" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full mb-6">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">AI-Powered Personalization</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Sales personalization at scale
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Imagine if all your leads received a personalized email instantly after meeting you at the trade show
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Lead Capture Table */}
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4 text-foreground">Leads Captured at Event</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-sm font-semibold text-foreground">Lead Type</th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-foreground">Name</th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-foreground">Title</th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-foreground">Email</th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-foreground">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, index) => (
                    <tr key={index} className="border-b border-border/50">
                      <td className="py-4 px-2">
                        <Badge className={`${lead.badge.color} text-white`}>
                          {lead.badge.text}
                        </Badge>
                      </td>
                      <td className="py-4 px-2 text-sm text-foreground">{lead.name}</td>
                      <td className="py-4 px-2 text-sm text-foreground">{lead.title}</td>
                      <td className="py-4 px-2 text-sm text-foreground">{lead.email}</td>
                      <td className="py-4 px-2 text-sm text-muted-foreground">{lead.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* AI-Generated Email */}
          <Card className="p-6">
            <div className="bg-muted/50 rounded-lg p-4 space-y-4">
              <div>
                <span className="text-sm font-semibold text-foreground">To:</span>
                <span className="ml-2 text-foreground">j.martinez@apple.com</span>
              </div>
              <div>
                <span className="text-sm font-semibold text-foreground">Subject:</span>
                <span className="ml-2 text-foreground">Streamline Your WWDC 2026 Event Planning</span>
              </div>
              <div className="border-t border-border pt-4">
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
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-sm text-muted-foreground italic">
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
