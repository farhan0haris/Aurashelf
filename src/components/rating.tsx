"use client";

const STAR_PATH =
  "M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z";

export function Stars({ value }: { value: number | null }) {
  if (value == null) {
    return (
      <span className="text-xs text-muted" aria-label="Unrated">
        Not rated
      </span>
    );
  }
  return (
    <span
      className="flex items-center gap-0.5 text-sm text-amber-500"
      aria-label={`${value} out of 5 stars`}
      role="img"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 24 24"
          className={`h-4 w-4 ${n <= value ? "fill-current" : "fill-transparent stroke-current stroke-[1.5] opacity-40"}`}
          aria-hidden="true"
        >
          <path d={STAR_PATH} />
        </svg>
      ))}
    </span>
  );
}

export function StarsInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (rating: number) => void;
}) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-label={`Rate ${n} star${n === 1 ? "" : "s"}`}
          className="rounded p-0.5 text-amber-500 transition-transform hover:scale-110"
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-7 w-7 ${n <= value ? "fill-current" : "fill-transparent stroke-current stroke-[1.5] opacity-40"}`}
            aria-hidden="true"
          >
            <path d={STAR_PATH} />
          </svg>
        </button>
      ))}
      <input type="hidden" name="rating" value={value === 0 ? "" : value} />
    </div>
  );
}