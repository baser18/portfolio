"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "./Container";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/colophon", label: "How I built this" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[var(--background)]/80 backdrop-blur-xl">
      <Container>
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4"
        >
          {/* Logo */}
          <Link
            href="/"
            className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent font-bold tracking-tight text-lg"
          >
            Basiru Andrew
          </Link>

          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm sm:ml-auto">
            {links.map(({ href, label }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "font-medium text-foreground relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gradient-to-r after:from-violet-400 after:to-cyan-400"
                        : "text-muted hover:text-foreground transition-colors duration-150"
                    }
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
