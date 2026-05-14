import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { waitlistSchema } from "@/lib/validations";
import { z } from "zod";
import { ScrollAnimation } from "@/hooks/use-scroll-animation";

const WaitlistForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    showsPerYear: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      waitlistSchema.parse(formData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation Error",
          description: error.errors[0].message,
          variant: "destructive",
        });
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("waitlist_submissions").insert({
        first_name: formData.firstName.trim(),
        last_name: formData.lastName.trim(),
        email: formData.email.trim().toLowerCase(),
        company: formData.company?.trim() || null,
        shows_per_year: formData.showsPerYear || null,
      });

      if (error) throw error;

      toast({
        title: "You're on the list.",
        description: "We'll be in touch the moment Exhibitors.ai opens up.",
      });

      setFormData({ firstName: "", lastName: "", email: "", company: "", showsPerYear: "" });
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Something went wrong. Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="waitlist"
      className="py-20 px-6"
      style={{ background: "var(--bg-warm)" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Info side */}
          <ScrollAnimation>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary mb-3">
              Early Access
            </div>
            <h2 className="font-serif text-3xl md:text-[40px] font-light leading-[1.15] tracking-[-0.01em] text-foreground mb-5">
              Be first in line when we open up.
            </h2>
            <p className="text-[15px] text-ink-secondary leading-[1.7] mb-8 max-w-md">
              Exhibitors.ai is in private beta. Drop your details and we'll reach out as soon as there's a spot for your trade show calendar.
            </p>

            <div className="space-y-4">
              <a
                href="tel:+14158413027"
                className="flex items-center gap-3 text-sm text-ink-secondary hover:text-foreground transition-colors"
              >
                <span
                  className="w-9 h-9 rounded-[8px] flex items-center justify-center"
                  style={{ background: "var(--primary-light)", color: "var(--primary)" }}
                >
                  <Phone className="w-4 h-4" />
                </span>
                <span>(415) 841-3027</span>
              </a>
              <a
                href="mailto:sales@exhibitors.ai"
                className="flex items-center gap-3 text-sm text-ink-secondary hover:text-foreground transition-colors"
              >
                <span
                  className="w-9 h-9 rounded-[8px] flex items-center justify-center"
                  style={{ background: "var(--primary-light)", color: "var(--primary)" }}
                >
                  <Mail className="w-4 h-4" />
                </span>
                <span>sales@exhibitors.ai</span>
              </a>
            </div>
          </ScrollAnimation>

          {/* Form side */}
          <ScrollAnimation delay={150}>
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-[16px] p-7 md:p-8 border"
              style={{
                borderColor: "var(--border-light)",
                boxShadow: "var(--shadow-2)",
              }}
            >
              <h3 className="font-serif text-xl text-foreground mb-6">Join the waitlist</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    First Name
                  </label>
                  <Input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="Jane"
                    className="h-10 bg-card border-border rounded-md focus-visible:ring-[3px] focus-visible:ring-[color:var(--primary-light)] focus-visible:border-primary focus-visible:ring-offset-0"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Last Name
                  </label>
                  <Input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="Smith"
                    className="h-10 bg-card border-border rounded-md focus-visible:ring-[3px] focus-visible:ring-[color:var(--primary-light)] focus-visible:border-primary focus-visible:ring-offset-0"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Work Email
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="h-10 bg-card border-border rounded-md focus-visible:ring-[3px] focus-visible:ring-[color:var(--primary-light)] focus-visible:border-primary focus-visible:ring-offset-0"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Company
                </label>
                <Input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Acme Design Group"
                  className="h-10 bg-card border-border rounded-md focus-visible:ring-[3px] focus-visible:ring-[color:var(--primary-light)] focus-visible:border-primary focus-visible:ring-offset-0"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  How many trade shows do you exhibit at each year?
                </label>
                <Select
                  value={formData.showsPerYear}
                  onValueChange={(value) => setFormData({ ...formData, showsPerYear: value })}
                >
                  <SelectTrigger className="h-10 bg-card border-border rounded-md">
                    <SelectValue placeholder="Select&hellip;" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-10">1&ndash;10</SelectItem>
                    <SelectItem value="11-50">11&ndash;50</SelectItem>
                    <SelectItem value="50+">50+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full h-12 text-[15px] font-medium"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Joining…" : "Join the Waitlist"}
              </Button>
            </form>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default WaitlistForm;
