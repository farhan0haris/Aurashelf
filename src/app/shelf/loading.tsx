function CardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-3">
      <div className="aspect-[2/3] animate-pulse rounded-xl bg-border" />
      <div className="flex flex-col gap-2 px-1 pb-1">
        <div className="h-4 w-3/4 animate-pulse rounded-full bg-border" />
        <div className="h-3 w-1/2 animate-pulse rounded-full bg-border" />
        <div className="h-3 w-1/3 animate-pulse rounded-full bg-border" />
      </div>
    </div>
  );
}

export default function ShelfLoading() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <div className="h-8 w-40 animate-pulse rounded-xl bg-border" />
        <div className="h-4 w-64 animate-pulse rounded-full bg-border" />
      </div>
      <div className="h-11 w-full animate-pulse rounded-xl bg-border" />
      <div className="h-11 w-full animate-pulse rounded-xl bg-border" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}