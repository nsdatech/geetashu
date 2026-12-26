/** First focusable element on every page. Every page renders a `#main` target. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed top-3 left-3 z-100 inline-flex h-12 -translate-y-20 items-center rounded-pill bg-esp-950 px-6 text-ui font-medium text-on-dark focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
