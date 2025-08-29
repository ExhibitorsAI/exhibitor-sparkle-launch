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

  // TODO: Replace this URL with your Google Apps Script web app URL
  // Instructions for setup are in GOOGLE_SHEETS_SETUP.md
  const GOOGLE_SHEETS_URL = "https://script.google.com/macros/s/AKfycbyjVgdGt-JAMYPXgR0eNFFsb5Y7v-qUjHwgTuPUECGq4ShB2Pa66oEg8RKPKifFB74WkA/exec";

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

    setIsSubmitting(true);

    try {
      console.log('Saving waitlist submission:', formData);
      
      // Prepare submission data
      const submissionData = {
        ...formData,
        timestamp: new Date().toISOString(),
        id: Date.now()
      };

      // Try to send to Google Sheets
      if (GOOGLE_SHEETS_URL) {
        try {
          await fetch(GOOGLE_SHEETS_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(submissionData)
          });
          console.log('Data sent to Google Sheets');
        } catch (sheetError) {
          console.error('Failed to send to Google Sheets:', sheetError);
        }
      }
      
      // Save to localStorage as backup
      const existingSubmissions = JSON.parse(localStorage.getItem('waitlistSubmissions') || '[]');
      existingSubmissions.push(submissionData);
      localStorage.setItem('waitlistSubmissions', JSON.stringify(existingSubmissions));
      
      // For debugging - log the submission
      console.log('Waitlist submission saved:', submissionData);
      
      // Success message
      toast({
        title: "Welcome to the Waitlist! 🎉",
        description: "You'll be the first to know when Exhibitors.ai launches. Your submission has been recorded.",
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