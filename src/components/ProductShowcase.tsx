import { Mail, Linkedin, Search, ChevronDown, Clock, Send, Copy, Sparkles } from "lucide-react";

const leads = [
  { name: "Andrew Walker",   company: "Walker Digital", title: "VP of Development",      badge: "Pre-Engagement",  accent: "var(--primary)" },
  { name: "Ashley Huft",     company: "Life Time",      title: "Membership Concierge",   badge: "Existing Customer", accent: "var(--clay)" },
  { name: "Sarah Chen",      company: "Stripe",         title: "Head of Partnerships",   badge: "Post-Engagement",   accent: "var(--sage)" },
  { name: "Marcus Johnson",  company: "Datadog",        title: "Sales Director",         badge: "Research",          accent: "var(--slate)" },
];

const accentLightFor = (accent: string) => {
  switch (accent) {
    case "var(--primary)": return "var(--primary-light)";
    case "var(--clay)":    return "var(--clay-light)";
    case "var(--sage)":    return "var(--sage-light)";
    case "var(--slate)":   return "var(--slate-light)";
    default:               return "var(--bg-hover)";
  }
};

const ProductShowcase = () => {
  return (
    <div
      className="bg-card rounded-[18px] overflow-hidden max-w-5xl mx-auto select-none pointer-events-none border"
      style={{
        borderColor: "var(--border-light)",
        boxShadow: "var(--shadow-4)",
      }}
    >
      {/* Header */}
      <div className="px-8 pt-8 pb-4">
        <h3 className="font-serif text-2xl text-foreground">AI Message Generator</h3>
        <p className="text-sm text-ink-muted mt-1">
          Personalized follow-ups that sound human, not robotic.
        </p>
      </div>

      <div className="px-8 pb-8 flex flex-col lg:flex-row gap-6">
        {/* Left: Lead list */}
        <div className="lg:w-[340px] shrink-0">
          <div
            className="rounded-[12px] p-4 border"
            style={{ borderColor: "var(--border-light)" }}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-serif text-[15px] text-foreground">Select Lead</h4>
              <button
                className="flex items-center gap-1 text-[11px] text-ink-muted rounded-[6px] px-3 py-1.5 border"
                style={{ borderColor: "var(--border-light)" }}
              >
                All Categories <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            <div
              className="flex items-center gap-2 rounded-[6px] px-3 py-2 mb-3"
              style={{ background: "var(--bg-page)" }}
            >
              <Search className="w-4 h-4 text-ink-muted" />
              <span className="text-[11px] text-ink-muted">
                Search by name, company, or title&hellip;
              </span>
            </div>

            <div className="space-y-2">
              {leads.map((lead, i) => (
                <div
                  key={lead.name}
                  className="flex items-center justify-between rounded-[8px] px-3 py-2.5 border"
                  style={{
                    borderColor: i === 0 ? lead.accent : "var(--border-light)",
                    background: i === 0 ? accentLightFor(lead.accent) : "transparent",
                    borderLeftWidth: "3px",
                  }}
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{lead.name}</p>
                    <p className="text-[11px] text-ink-muted">
                      {lead.company} &middot; {lead.title}
                    </p>
                  </div>
                  <span
                    className="text-[9px] font-semibold uppercase tracking-[0.04em] px-2 py-[2px] rounded-[3px]"
                    style={{ background: accentLightFor(lead.accent), color: lead.accent }}
                  >
                    {lead.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Lead details */}
          <div
            className="rounded-[12px] p-4 mt-4 border"
            style={{ borderColor: "var(--border-light)" }}
          >
            <h4 className="font-serif text-[15px] text-foreground mb-2">Lead Details</h4>
            <div className="space-y-1.5 text-[12px] text-ink-secondary">
              <p><span className="text-ink-muted">Name:</span> Andrew Walker</p>
              <p><span className="text-ink-muted">Company:</span> Walker Digital</p>
              <p><span className="text-ink-muted">Role:</span> VP of Development</p>
              <p><span className="text-ink-muted">Event:</span> SaaStr Annual 2026</p>
            </div>
          </div>
        </div>

        {/* Right: messages */}
        <div className="flex-1 space-y-4">
          {/* Email */}
          <div
            className="rounded-[12px] p-5 border"
            style={{ borderColor: "var(--border-light)", borderLeft: "3px solid var(--primary)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <h4 className="font-serif text-[15px] text-foreground">Email Follow-Up</h4>
              </div>
              <Copy className="w-4 h-4 text-ink-muted" />
            </div>
            <div className="font-serif text-[13px] text-ink-secondary space-y-3 leading-[1.65]">
              <p>Hi Andrew,</p>
              <p>
                It was great connecting at SaaStr Annual 2026. Given your role as VP of
                Development at Walker Digital, I think there's a strong opportunity for us
                to collaborate.
              </p>
              <p>
                We help companies like Walker Digital accelerate their pipeline by 3x
                after events like this. Would you be open to a 15-minute call this week?
              </p>
              <p>Looking forward to hearing from you.</p>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                className="flex items-center gap-1.5 text-[11px] text-ink-secondary rounded-[6px] px-4 py-2 border"
                style={{ borderColor: "var(--border-light)" }}
              >
                <Clock className="w-3.5 h-3.5" /> Schedule
              </button>
              <button
                className="flex items-center gap-1.5 text-[11px] text-primary-foreground rounded-[6px] px-4 py-2"
                style={{ background: "var(--primary)" }}
              >
                <Send className="w-3.5 h-3.5" /> Send Now
              </button>
            </div>
          </div>

          {/* LinkedIn */}
          <div
            className="rounded-[12px] p-5 border"
            style={{ borderColor: "var(--border-light)", borderLeft: "3px solid var(--slate)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Linkedin className="w-4 h-4" style={{ color: "var(--slate)" }} />
                <h4 className="font-serif text-[15px] text-foreground">LinkedIn Message</h4>
              </div>
              <Copy className="w-4 h-4 text-ink-muted" />
            </div>
            <div className="font-serif text-[13px] text-ink-secondary leading-[1.65]">
              <p>
                Hi Andrew, great connecting at SaaStr Annual 2026! Loved learning about what
                Walker Digital is building. Would be great to stay in touch and explore
                potential synergies. Let's connect!
              </p>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                className="flex items-center gap-1.5 text-[11px] text-ink-secondary rounded-[6px] px-4 py-2 border"
                style={{ borderColor: "var(--border-light)" }}
              >
                <Copy className="w-3.5 h-3.5" /> Copy
              </button>
              <button
                className="flex items-center gap-1.5 text-[11px] text-primary-foreground rounded-[6px] px-4 py-2"
                style={{ background: "var(--primary)" }}
              >
                <Send className="w-3.5 h-3.5" /> Send
              </button>
            </div>
          </div>

          <button
            className="w-full flex items-center justify-center gap-2 text-[13px] text-ink-secondary rounded-[12px] py-3 border"
            style={{
              borderColor: "var(--border-light)",
              background: "var(--bg-hover)",
            }}
          >
            <Sparkles className="w-4 h-4 text-primary" /> Regenerate Messages
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductShowcase;
