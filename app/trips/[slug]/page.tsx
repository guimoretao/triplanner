import { trips } from "@/data/trips";
import { TripStatus } from "@/types";
import { notFound } from "next/navigation";
import Link from "next/link";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return trips.map((trip) => ({ slug: trip.slug }));
}

export function generateMetadata({ params }: Props) {
  const trip = trips.find((t) => t.slug === params.slug);
  if (!trip) return { title: "Not Found — Triplanner" };
  return {
    title: `${trip.title} — Triplanner`,
    description: trip.summary,
  };
}

const statusConfig: Record<TripStatus, { label: string; className: string }> = {
  imminent: { label: "Imminent", className: "text-amber-400" },
  planned: { label: "Planned", className: "text-emerald-600" },
  "in-planning": { label: "In Planning", className: "text-slate-500" },
  completed: { label: "Completed", className: "text-muted" },
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatDate(dateStr: string): string {
  const [d, m, y] = dateStr.split("/");
  return `${d} ${MONTHS[parseInt(m) - 1]} ${y}`;
}

export default function TripPage({ params }: Props) {
  const trip = trips.find((t) => t.slug === params.slug);
  if (!trip) notFound();

  const { label, className } = statusConfig[trip.status];
  const isDateless = trip.status === "in-planning";

  return (
    <main className="min-h-screen bg-ink">
      {/* Nav */}
      <nav className="border-b border-wire px-6 sm:px-10 lg:px-16 py-5">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="text-[11px] tracking-[0.25em] text-muted hover:text-cream transition-colors font-sans uppercase"
          >
            ← Triplanner
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <header className="border-b border-wire px-6 sm:px-10 lg:px-16 pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-5">
            <span className={`text-[11px] tracking-[0.3em] uppercase font-sans ${className}`}>
              {label}
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal text-cream leading-none tracking-tight mb-8">
            {trip.title}
          </h1>

          <p className="text-[15px] text-muted font-sans leading-relaxed max-w-2xl mb-12">
            {trip.summary}
          </p>

          {/* Meta grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 border-t border-wire">
            <div className="pt-6 pr-6">
              <p className="text-[10px] tracking-[0.25em] text-muted uppercase font-sans mb-2">
                Departure
              </p>
              <p className="text-sm text-cream font-sans">
                {isDateless ? "TBD" : formatDate(trip.startDate)}
              </p>
            </div>
            <div className="pt-6 pr-6">
              <p className="text-[10px] tracking-[0.25em] text-muted uppercase font-sans mb-2">
                Return
              </p>
              <p className="text-sm text-cream font-sans">
                {isDateless ? "TBD" : formatDate(trip.endDate)}
              </p>
            </div>
            {trip.durationDays > 0 && (
              <div className="pt-6 pr-6">
                <p className="text-[10px] tracking-[0.25em] text-muted uppercase font-sans mb-2">
                  Duration
                </p>
                <p className="text-sm text-cream font-sans">{trip.durationDays} days</p>
              </div>
            )}
            <div className="pt-6">
              <p className="text-[10px] tracking-[0.25em] text-muted uppercase font-sans mb-2">
                {trip.countries.length === 1 ? "Country" : "Countries"}
              </p>
              <p className="text-sm text-cream font-sans leading-snug">
                {trip.countries.join(", ")}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Route */}
      {trip.route && trip.route.length > 0 && (
        <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
          <div className="max-w-5xl mx-auto">
            <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-7">
              Route
            </p>
            <div className="flex flex-wrap gap-y-2 gap-x-0 items-center">
              {trip.route.map((stop, i) => (
                <span key={stop} className="flex items-center">
                  <span
                    className={`text-sm font-sans ${
                      i === 0 || i === trip.route!.length - 1
                        ? "text-cream"
                        : "text-muted"
                    }`}
                  >
                    {stop}
                  </span>
                  {i < trip.route!.length - 1 && (
                    <span className="text-wire text-sm mx-2">→</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tags */}
      <section className="px-6 sm:px-10 lg:px-16 py-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-6">
            Tags
          </p>
          <div className="flex flex-wrap gap-2">
            {trip.tags.map((tag) => (
              <span
                key={tag}
                className="border border-wire px-3.5 py-1.5 text-[11px] text-muted font-sans tracking-[0.1em] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-wire px-6 sm:px-10 lg:px-16 py-7">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-[11px] text-muted font-sans tracking-wide">
            Personal trip planning · All budgets in EUR · Distances in km
          </p>
          <Link
            href="/"
            className="text-[11px] text-muted/50 hover:text-muted transition-colors font-sans tracking-wide"
          >
            ← Back to all trips
          </Link>
        </div>
      </footer>
    </main>
  );
}
