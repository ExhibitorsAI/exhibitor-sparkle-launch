import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="text-center max-w-sm">
        <div className="font-serif text-[96px] md:text-[120px] font-light text-primary leading-none mb-6 tracking-[-0.02em]">
          404
        </div>
        <h1 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-3">
          This page isn't here.
        </h1>
        <p className="text-[15px] text-ink-secondary leading-[1.7] mb-8">
          The link may be broken, or the page may have moved.
        </p>
        <a
          href="/"
          className="inline-flex items-center gap-1 text-[14px] font-medium text-primary hover:underline"
        >
          Return home <span aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
};

export default NotFound;
