import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const WaitlistForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    showsPerYear: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // TODO: Replace this URL with your Microsoft Forms submission URL
  // To get this URL: Create a form at forms.office.com, go to Share > Get a link to fill out your form > Copy the link
  // Then replace "YOUR_MICROSOFT_FORMS_URL" with that link
  const MICROSOFT_FORMS_URL = "YOUR_MICROSOFT_FORMS_URL";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Check if Microsoft Forms URL is configured
    if (MICROSOFT_FORMS_URL === "YOUR_MICROSOFT_FORMS_URL") {
      toast({
        title: "Configuration Needed",
        description: "Please configure your Microsoft Forms URL in the code.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Create form data for Microsoft Forms
      const formDataToSubmit = new FormData();
      formDataToSubmit.append('firstName', formData.firstName);
      formDataToSubmit.append('lastName', formData.lastName);
      formDataToSubmit.append('email', formData.email);
      formDataToSubmit.append('company', formData.company || '');
      formDataToSubmit.append('showsPerYear', formData.showsPerYear || '');

      const response = await fetch(MICROSOFT_FORMS_URL, {
        method: 'POST',
        body: formDataToSubmit,
        mode: 'no-cors' // Microsoft Forms requires this
      });

      // With no-cors mode, we can't check the response status
      // So we assume success if no error was thrown
      
      // Success message
      toast({
        title: "Welcome to the Waitlist! 🎉",
        description: "You'll be the first to know when Exhibitors.ai launches.",
      });

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        company: "",
        showsPerYear: ""
      });

    } catch (error) {
      console.error('Submission error:', error);
      toast({
        title: "Submission Failed",
        description: "Something went wrong. Please try again or contact us directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="waitlist" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-gradient-card shadow-glow border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Join the Waitlist
              </CardTitle>
              <p className="text-lg text-muted-foreground">
                Be the first to try the AI lead platform built for exhibitors
              </p>
            </CardHeader>
            
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      First Name *
                    </label>
                    <Input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      placeholder="Enter your first name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Last Name *
                    </label>
                    <Input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      placeholder="Enter your last name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="you@company.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Company
                  </label>
                  <Input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    How many shows do you exhibit at every year?
                  </label>
                  <Select value={formData.showsPerYear} onValueChange={(value) => setFormData({...formData, showsPerYear: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select number of shows" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10</SelectItem>
                      <SelectItem value="11-50">11-50</SelectItem>
                      <SelectItem value="50+">50+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  type="submit" 
                  variant="waitlist" 
                  size="lg" 
                  className="w-full text-lg py-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Joining..." : "Join Waitlist - Be First to Launch"}
                </Button>
              </form>

              <div className="mt-8 text-center">
                <div className="text-sm text-muted-foreground mb-4">
                  Contact Us
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-sm font-medium">📞</span>
                    <a href="tel:+14158413027" className="text-primary hover:underline">
                      (415) 841-3027
                    </a>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-sm font-medium">✉️</span>
                    <a href="mailto:sales@exhibitors.ai" className="text-primary hover:underline">
                      sales@exhibitors.ai
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WaitlistForm;