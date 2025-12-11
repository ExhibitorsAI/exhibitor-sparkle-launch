import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleJoinBeta = () => {
    window.open('https://5j5ywgl6e54.typeform.com/to/C9LUHQ2t', '_blank');
    setIsMenuOpen(false);
  };

  const navLinks = [
    { label: "Home", sectionId: "hero" },
    { label: "Solutions", sectionId: "problem" },
    { label: "Examples", sectionId: "examples" },
    { label: "Pricing", sectionId: "pricing" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              Exhibitors.ai
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button 
                key={link.sectionId}
                onClick={() => scrollToSection(link.sectionId)}
                className="text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
            <Button 
              variant="hero" 
              size="sm"
              onClick={handleJoinBeta}
            >
              Join Beta
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <Button 
              variant="hero" 
              size="sm"
              onClick={handleJoinBeta}
            >
              Join Beta
            </Button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-64 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col space-y-3 pb-4 border-t border-border pt-4">
            {navLinks.map((link) => (
              <button 
                key={link.sectionId}
                onClick={() => scrollToSection(link.sectionId)}
                className="text-foreground hover:text-primary transition-colors text-left py-2 px-2 rounded-lg hover:bg-muted/50"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;