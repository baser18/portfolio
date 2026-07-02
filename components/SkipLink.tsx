/**
 * Skip-to-content link. Visually hidden until focused, letting keyboard and
 * screen-reader users jump past the navigation straight to the main content.
 */
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
    >
      Skip to main content
    </a>
  );
}
