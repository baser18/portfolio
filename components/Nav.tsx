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
    <header className="border-b border-border">
      <Container>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
          <Link href="/" className="font-semibold tracking-tight">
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
                        ? "font-medium text-foreground underline underline-offset-4"
                        : "text-muted hover:text-foreground"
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
