import { Mail, Linkedin, Search, ChevronDown, Clock, Send, Copy, Sparkles } from "lucide-react";

const leads = [
  { name: "Andrew Walker", company: "Walker Digital", title: "VP of Development", badge: "Hot Leads", badgeColor: "bg-red-500" },
  { name: "Ashley Huft", company: "Life Time", title: "Membership Concierge", badge: "Warm Leads", badgeColor: "bg-orange-400" },
  { name: "Sarah Chen", company: "Stripe", title: "Head of Partnerships", badge: "Partner", badgeColor: "bg-purple-500" },
  { name: "Marcus Johnson", company: "Datadog", title: "Sales Director", badge: "Cold Leads", badgeColor: "bg-blue-500" },
];

const ProductShowcase = () => {
  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden max-w-5xl mx-auto select-none pointer-events-none">
      {/* Header */}
      <div className="px-8 pt-8 pb-4">
        <h3 className="text-2xl font-bold text-gray-900">AI Message Generator</h3>
        <p className="text-sm text-gray-500 mt-1">Personalized follow-ups that sound human, not robotic</p>
      </div>

      <div className="px-8 pb-8 flex gap-6">
        {/* Left sidebar - Lead List */}
        <div className="w-[340px] shrink-0">
          <div className="border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900 text-sm">Select Lead</h4>
              <button className="flex items-center gap-1 text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5">
                All Categories <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 mb-3">
              <Search className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-gray-400">Search by name, company, or title...</span>
            </div>

            <div className="space-y-2">
              {leads.map((lead, i) => (
                <div
                  key={lead.name}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${
                    i === 0
                      ? "border-2 border-blue-500 bg-blue-50/50"
                      : "border border-gray-100 hover:bg-gray-50"
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                    <p className="text-xs text-gray-500">{lead.company} · {lead.title}</p>
                  </div>
                  <span className={`text-[10px] font-medium text-white px-2 py-0.5 rounded-full ${lead.badgeColor}`}>
                    {lead.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Lead Details */}
          <div className="border border-gray-200 rounded-xl p-4 mt-4">
            <h4 className="font-semibold text-gray-900 text-sm mb-2">Lead Details</h4>
            <div className="space-y-1.5 text-xs text-gray-600">
              <p><span className="text-gray-400">Name:</span> Andrew Walker</p>
              <p><span className="text-gray-400">Company:</span> Walker Digital</p>
              <p><span className="text-gray-400">Role:</span> VP of Development</p>
              <p><span className="text-gray-400">Event:</span> SaaStr Annual 2026</p>
            </div>
          </div>
        </div>

        {/* Right side - Messages */}
        <div className="flex-1 space-y-4">
          {/* Email Follow-Up */}
          <div className="border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <h4 className="font-semibold text-gray-900 text-sm">Email Follow-Up</h4>
              </div>
              <Copy className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-sm text-gray-700 space-y-3 leading-relaxed">
              <p>Hi Andrew,</p>
              <p>
                It was great connecting at SaaStr Annual 2026. Given your role as VP of Development
                at Walker Digital, I think there's a strong opportunity for us to collaborate.
              </p>
              <p>
                We help companies like Walker Digital accelerate their pipeline by 3x after events
                like this. Would you be open to a 15-minute call this week?
              </p>
              <p>Looking forward to hearing from you.</p>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 rounded-lg px-4 py-2">
                <Clock className="w-3.5 h-3.5" /> Schedule
              </button>
              <button className="flex items-center gap-1.5 text-xs text-white bg-blue-600 rounded-lg px-4 py-2">
                <Send className="w-3.5 h-3.5" /> Send Now
              </button>
            </div>
          </div>

          {/* LinkedIn Message */}
          <div className="border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-blue-700" />
                <h4 className="font-semibold text-gray-900 text-sm">LinkedIn Message</h4>
              </div>
              <Copy className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-sm text-gray-700 leading-relaxed">
              <p>
                Hi Andrew, great connecting at SaaStr Annual 2026! Loved learning about what Walker
                Digital is building. Would be great to stay in touch and explore potential synergies.
                Let's connect!
              </p>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 rounded-lg px-4 py-2">
                <Copy className="w-3.5 h-3.5" /> Copy
              </button>
              <button className="flex items-center gap-1.5 text-xs text-white bg-blue-600 rounded-lg px-4 py-2">
                <Send className="w-3.5 h-3.5" /> Send
              </button>
            </div>
          </div>

          {/* Regenerate */}
          <button className="w-full flex items-center justify-center gap-2 text-sm text-gray-600 border border-gray-200 rounded-xl py-3 bg-gray-50/50">
            <Sparkles className="w-4 h-4" /> Regenerate Messages
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductShowcase;
