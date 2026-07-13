import Container from "./Container";
import { profile, socials } from "@/content/profile";

export default function Footer({ className = "" }: { className?: string }) {
  const year = new Date().getFullYear();

  return (
    <footer className={`mt-auto border-t border-border ${className}`}>
      {/* Gradient line at the very top of the footer */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/40 to-transparent"
      />
      <Container className="flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year}{" "}
          <span className="text-foreground font-medium">{profile.name}</span>.
          Built with Next.js &amp; TypeScript.
        </p>
        <ul className="flex gap-5">
          {socials.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="hover:text-violet-400 transition-colors duration-150"
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
