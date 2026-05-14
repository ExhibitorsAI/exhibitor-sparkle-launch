import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const handleJoinBeta = () => {
    window.open("https://5j5ywgl6e54.typeform.com/to/C9LUHQ2t", "_blank");
    setIsMenuOpen(false);
  };

  const navLinks = [
    { label: "Home", sectionId: "hero" },
    { label: "Solutions", sectionId: "problem" },
    { label: "Examples", sectionId: "examples" },
    { label: "Pricing", sectionId: "pricing" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="h-full mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="font-serif text-xl tracking-tight text-foreground">
          Exhibitors.ai
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.sectionId}
              onClick={() => scrollToSection(link.sectionId)}
              className="text-xs font-medium uppercase tracking-[0.08em] text-ink-muted hover:text-foreground transition-colors"
            >
              {link.label}
            </button>
          ))}
          <Button
            size="sm"
            className="h-8 px-[18px] text-xs font-medium"
            onClick={handleJoinBeta}
          >
            Join Beta
          </Button>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <Button
            size="sm"
            className="h-8 px-[18px] text-xs font-medium"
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

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-background/95 backdrop-blur-md ${
          isMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col py-4 px-6 gap-1 border-t border-border/50">
          {navLinks.map((link) => (
            <button
              key={link.sectionId}
              onClick={() => scrollToSection(link.sectionId)}
              className="text-left py-3 px-2 text-xs font-medium uppercase tracking-[0.08em] text-ink-muted hover:text-foreground hover:bg-muted rounded-md transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
