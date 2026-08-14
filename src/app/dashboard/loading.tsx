export default function DashboardLoading() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <div className="h-9 w-64 animate-pulse rounded-xl bg-border" />
        <div className="h-4 w-72 animate-pulse rounded-full bg-border" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-20 animate-pulse rounded-2xl bg-border sm:h-24"
          />
        ))}
      </div>
      <div className="flex flex-col gap-4">
        <div className="h-6 w-44 animate-pulse rounded-lg bg-border" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[2/3] animate-pulse rounded-2xl bg-border" />
          ))}
        </div>
      </div>
    </div>
  );
}