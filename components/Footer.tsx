import Container from "./Container";
import { profile, socials } from "@/content/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border">
      <Container className="flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}. Built with Next.js &amp; TypeScript.
        </p>
        <ul className="flex gap-4">
          {socials.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="hover:text-foreground"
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
