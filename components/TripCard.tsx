import Link from "next/link";
import { Trip, TripStatus } from "@/types";

interface TripCardProps {
  trip: Trip;
  index: number;
}

const statusConfig: Record<TripStatus, { label: string; className: string }> = {
  imminent: { label: "Imminent", className: "text-amber-400" },
  planned: { label: "Planned", className: "text-emerald-600" },
  "in-planning": { label: "In Planning", className: "text-slate-500" },
  completed: { label: "Completed", className: "text-muted" },
};

function formatDateRange(
  startDate: string,
  endDate: string,
  status: TripStatus
): string {
  if (status === "in-planning") return "August 2026";
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const [startDay, startMonth, startYear] = startDate.split("/");
  const [endDay, endMonth] = endDate.split("/");
  const startM = months[parseInt(startMonth) - 1];
  const endM = months[parseInt(endMonth) - 1];
  if (startMonth === endMonth) {
    return `${startDay}–${endDay} ${startM} ${startYear}`;
  }
  return `${startDay} ${startM} → ${endDay} ${endM} ${startYear}`;
}

export default function TripCard({ trip, index }: TripCardProps) {
  const { label, className } = statusConfig[trip.status];
  const formattedDate = formatDateRange(
    trip.startDate,
    trip.endDate,
    trip.status
  );
  const indexStr = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/trips/${trip.slug}`}
      className="group block p-7 sm:p-10 transition-colors duration-200 hover:bg-surface"
    >
      <div className="flex items-start justify-between mb-10">
        <span className="text-[11px] tracking-[0.25em] text-muted font-sans uppercase">
          {indexStr}
        </span>
        <span
          className={`text-[11px] tracking-[0.25em] uppercase font-sans ${className}`}
        >
          {label}
        </span>
      </div>

      <h2 className="font-serif text-[1.75rem] sm:text-4xl font-normal text-cream leading-tight mb-5 group-hover:text-accent transition-colors duration-200">
        {trip.title}
      </h2>

      <p className="text-sm text-muted font-sans leading-relaxed mb-8 line-clamp-2">
        {trip.summary}
      </p>

      <div className="border-t border-wire pt-5 space-y-2.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted font-sans">
          <span>{formattedDate}</span>
          {trip.durationDays > 0 && (
            <>
              <span className="text-wire">·</span>
              <span>{trip.durationDays} days</span>
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {trip.countries.map((country) => (
            <span
              key={country}
              className="text-[12px] text-cream/50 font-sans"
            >
              {country}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5">
          {trip.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-[11px] text-muted/60 font-sans tracking-[0.08em] uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
