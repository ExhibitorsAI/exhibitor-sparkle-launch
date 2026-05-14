import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{
        background: "var(--bg-page)",
        borderColor: "var(--border-light)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-5">
        <div className="font-serif text-[16px] text-ink-secondary">
          Exhibitors.ai
        </div>

        <nav className="flex items-center gap-6 flex-wrap justify-center">
          <a
            href="#problem"
            className="text-[12px] text-ink-secondary hover:text-foreground transition-colors"
          >
            Solutions
          </a>
          <a
            href="#examples"
            className="text-[12px] text-ink-secondary hover:text-foreground transition-colors"
          >
            Examples
          </a>
          <a
            href="#pricing"
            className="text-[12px] text-ink-secondary hover:text-foreground transition-colors"
          >
            Pricing
          </a>
          <Link
            to="/auth"
            className="text-[12px] text-ink-secondary hover:text-foreground transition-colors"
          >
            Sign In
          </Link>
          <a
            href="mailto:sales@exhibitors.ai"
            className="text-[12px] text-ink-secondary hover:text-foreground transition-colors"
          >
            Contact
          </a>
        </nav>

        <div className="text-[12px] text-ink-secondary">
          &copy; {year} Exhibitor Tech, Inc.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
