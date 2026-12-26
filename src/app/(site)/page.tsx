// Placeholder on the hero's espresso, so the transparent header has its real
// background. The home page sections are built in P8–P10.
export default function HomePage() {
  return (
    <section className="flex min-h-[70svh] items-center bg-esp-900 pt-22 text-on-dark">
      <div className="wrap section-y">
        <h1 className="font-serif text-display">Gee Tashu Furniture</h1>
        <p className="mt-6 text-lead text-on-dark-muted">
          The Perfect Sitting System
        </p>
      </div>
    </section>
  );
}
