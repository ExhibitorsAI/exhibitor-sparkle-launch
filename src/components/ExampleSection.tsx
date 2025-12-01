import { Sparkles, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";

const ExampleSection = () => {
  const leads = [
    {
      name: "Christine Weaver",
      email: "cweaver@sample.edu",
      district: "Sample School District",
      title: "Technology Director",
      badge: { text: "Hot Lead", color: "bg-red-500" }
    },
    {
      name: "John Martinez",
      email: "jmartinez@example.edu",
      district: "Example District",
      title: "IT Manager",
      badge: { text: "Cold Lead", color: "bg-gray-400" }
    },
    {
      name: "Sarah Johnson",
      email: "sjohnson@demo.edu",
      district: "Demo County Schools",
      title: "CTO",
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
            <h3 className="text-xl font-bold mb-4 text-foreground">Lead Capture</h3>
            <div className="space-y-3">
              {leads.map((lead, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
                  <Checkbox className="mt-1" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-foreground">{lead.name}</div>
                    <div className="text-sm text-muted-foreground truncate">{lead.email}</div>
                    <div className="text-sm text-muted-foreground">{lead.district}</div>
                    <div className="text-sm text-muted-foreground">{lead.title}</div>
                    <Badge className={`${lead.badge.color} text-white mt-2`}>
                      {lead.badge.text}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* AI-Generated Email */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="w-5 h-5 text-purple-600" />
              <h3 className="text-xl font-bold text-foreground">AI-generated email</h3>
            </div>
            <div className="bg-muted/50 rounded-lg p-4 space-y-3">
              <div>
                <span className="text-sm text-muted-foreground">To:</span>
                <span className="ml-2 text-foreground font-medium">cweaver@sample.edu</span>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Subject:</span>
                <span className="ml-2 text-foreground font-medium">
                  Great meeting you at the EdTech Conference!
                </span>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-sm text-foreground leading-relaxed">
                  Hi Christine,
                  <br /><br />
                  It was great connecting with you at the EdTech Conference yesterday! I enjoyed learning about Sample School District's technology initiatives.
                  <br /><br />
                  Based on our conversation about improving student engagement, I think our platform could be a great fit for your district's needs.
                  <br /><br />
                  Would you be available for a quick 15-minute call next week to discuss how we can help?
                  <br /><br />
                  Best regards,<br />
                  [Your Name]
                </p>
              </div>
              <Badge className="bg-red-500 text-white">Hot Lead</Badge>
            </div>
          </Card>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-sm text-muted-foreground mt-8 italic">
          Disclaimer: this is an AI-generated email that has not been reviewed or approved by the prospect
        </p>
      </div>
    </section>
  );
};

export default ExampleSection;
