import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <div className="relative h-8 w-8 rounded-lg bg-gradient-primary shadow-glow">
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 8h14M5 12h9M5 16h6" />
            <path d="M16 14l4 4-4 4" opacity="0.6" />
          </svg>
        </div>
      </div>
      <span className="font-display text-xl font-bold tracking-tight">LingoFlow</span>
    </Link>
  );
}
