import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/lingoflow-logo.jpg";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center ${className}`} aria-label="LingoFlow home">
      <img
        src={logoImg}
        alt="LingoFlow"
        className="h-9 w-auto rounded-md mix-blend-multiply dark:mix-blend-screen dark:invert"
      />
    </Link>
  );
}
