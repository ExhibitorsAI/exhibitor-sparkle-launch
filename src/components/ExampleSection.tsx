import { Sparkles, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
const ExampleSection = () => {
  const leads = [{
    name: "Jennifer Martinez",
    title: "Event Director",
    email: "j.martinez@apple.com",
    notes: "Her and John Thomas are planning WWDC 2026 - 2000 attendees - in city of Denver. Looking for venue recommendations.",
    badge: {
      text: "Hot Lead",
      color: "bg-red-500"
    }
  }, {
    name: "Michael Chen",
    title: "Marketing Manager",
    email: "m.chen@techcorp.com",
    notes: "",
    badge: {
      text: "Cold Lead",
      color: "bg-gray-400"
    }
  }, {
    name: "Sarah Johnson",
    title: "CEO",
    email: "s.johnson@startup.io",
    notes: "",
    badge: {
      text: "Marketing Funnel",
      color: "bg-blue-500"
    }
  }];
  return <section id="examples" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Sales personalization at scale
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">Turn your messy lead list into immediate, personalized, sales engagement. </p>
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
                    <th className="text-left py-3 px-2 text-sm font-semibold text-foreground">Name</th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-foreground">Title</th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-foreground">Email</th>
                    <th className="text-left py-3 px-2 text-sm font-semibold text-foreground">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, index) => <tr key={index} className="border-b border-border/50">
                      <td className="py-4 px-2 text-sm text-foreground">{lead.name}</td>
                      <td className="py-4 px-2 text-sm text-foreground">{lead.title}</td>
                      <td className="py-4 px-2 text-sm text-foreground">{lead.email}</td>
                      <td className="py-4 px-2 text-sm text-muted-foreground">{lead.notes}</td>
                    </tr>)}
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
                <span className="ml-2 text-foreground">Hyatt Denver Properties for WWDC 2026</span>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-sm text-foreground leading-relaxed">Hi Jennifer, It was wonderful connecting with you and John Thomas at the expo! I understand you're planning WWDC 2026 in Denver, an exciting event to bring to our city. 


Hyatt can help make your event exceptional for your 200 guests. Whether that means elevating the experience right here in Denver at a property like the Grand Hyatt or the Hyatt Regency Denver at Colorado Convention Center.  ,Our Denver properties — including the Grand Hyatt Denver and Hyatt Regency Denver at Colorado Convention Center — offer world-class meeting spaces, seamless group accommodations, and the thoughtful care Hyatt is known for. It was particularly interesting to hear that you are open to exploring new options. Whether that means elevating the experience right here in Denver at a property like the Grand Hyatt, May I schedule a brief call to discuss your vision and how we can tailor a proposal for your group? I'm available at your convenience. Warm regards, Sarah Thomas Sales Manager, Hyatt Hotels — Denver

It was wonderful connecting with you and John Thomas at the expo! I understand you're planning WWDC 2026 in Denver, an exciting event to bring to our city.

Hyatt can help make your event exceptional for your 200 guests. Whether that means elevating the experience right here in Denver at a property like the Grand Hyatt or the Hyatt Regency Denver at Colorado Convention Center.




 ,Our Denver properties — including the Grand Hyatt Denver and Hyatt Regency Denver at Colorado Convention Center — offer world-class meeting spaces, seamless group accommodations, and the thoughtful care Hyatt is known for.


It was particularly interesting to hear that you are open to exploring new options. Whether that means elevating the experience right here in Denver at a property like the Grand Hyatt,

May I schedule a brief call to discuss your vision and how we can tailor a proposal for your group? I'm available at your convenience.

Warm regards,
Sarah Thomas
Sales Manager, Hyatt Hotels — Denver<br /><br />
                  It was wonderful connecting with you and John Thomas at the expo! I understand you're planning WWDC 2026 in Denver with 2,000 attendees — what an exciting event to bring to our city.
                  <br /><br />
                  I'd love to share how Hyatt can help make your event exceptional. Our Denver properties — including the Grand Hyatt Denver and Hyatt Regency Denver at Colorado Convention Center — offer world-class meeting spaces, seamless group accommodations, and the thoughtful care Hyatt is known for.
                  <br /><br />
                  May I schedule a brief call to discuss your vision and how we can tailor a proposal for your group? I'm available at your convenience.
                  <br /><br />
                  Warm regards,<br />
                  Sarah Thomas<br />
                  Sales Manager, Hyatt Hotels — Denver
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
    </section>;
};
export default ExampleSection;