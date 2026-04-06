import { trips } from "@/data/trips";
import TripCard from "@/components/TripCard";

function daysUntil(dateStr: string): number {
  const [d, m, y] = dateStr.split("/").map(Number);
  const target = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function sortTrips() {
  return [...trips].sort((a, b) => {
    if (a.status === "in-planning" && b.status !== "in-planning") return 1;
    if (b.status === "in-planning" && a.status !== "in-planning") return -1;
    const [ad, am, ay] = a.startDate.split("/").map(Number);
    const [bd, bm, by] = b.startDate.split("/").map(Number);
    return (
      new Date(ay, am - 1, ad).getTime() - new Date(by, bm - 1, bd).getTime()
    );
  });
}

export default function Home() {
  const sorted = sortTrips();
  const imminent = trips.find((t) => t.status === "imminent");
  const countdown = imminent ? daysUntil(imminent.startDate) : null;
  const upcoming = trips.filter(
    (t) => t.status !== "completed" && t.status !== "in-planning"
  ).length;

  return (
    <main className="min-h-screen bg-ink">
      {/* Masthead */}
      <header className="border-b border-wire px-6 sm:px-10 lg:px-16 pt-12 pb-10 sm:pt-16 sm:pb-14">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[11px] tracking-[0.3em] text-muted font-sans uppercase">
              Guilherme Moretão · Nantes
            </p>
            <p className="text-[11px] tracking-[0.25em] text-muted font-sans uppercase">
              2026 Season
            </p>
          </div>

          <h1 className="font-serif text-6xl sm:text-8xl lg:text-9xl font-normal text-cream leading-none tracking-tight mb-8">
            Triplanner
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 border-t border-wire pt-7">
            <p className="text-sm text-muted font-sans leading-relaxed max-w-sm">
              {upcoming} trips ahead. Road trips, city breaks, and slow travel
              across Europe and beyond.
            </p>
            {imminent && countdown !== null && (
              <p className="text-[11px] tracking-[0.2em] text-amber-400 font-sans uppercase shrink-0">
                Next departure: {imminent.title} in {countdown} day
                {countdown !== 1 ? "s" : ""}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Section label */}
      <div className="border-b border-wire px-6 sm:px-10 lg:px-16 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <p className="text-[11px] tracking-[0.3em] text-muted font-sans uppercase">
            Departures
          </p>
          <p className="text-[11px] tracking-[0.2em] text-muted font-sans uppercase">
            {trips.length} trips
          </p>
        </div>
      </div>

      {/* Grid */}
      <section>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y divide-wire sm:divide-y-0">
            {sorted.map((trip, index) => (
              <div
                key={trip.slug}
                className={`border-b border-wire ${
                  index % 2 === 0 ? "sm:border-r sm:border-r-wire" : ""
                }`}
              >
                <TripCard trip={trip} index={index} />
              </div>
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
          <p className="text-[11px] text-muted/40 font-sans tracking-wide">
            Dates in DD/MM/YYYY
          </p>
        </div>
      </footer>
    </main>
  );
}
