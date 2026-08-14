export default function ItemDetailLoading() {
  return (
    <div className="flex flex-col gap-6">
      <div className="h-4 w-24 animate-pulse rounded-full bg-border" />
      <div className="flex flex-col gap-8 md:flex-row md:items-start">
        <div className="mx-auto w-full max-w-[13rem] shrink-0 md:mx-0">
          <div className="aspect-[2/3] animate-pulse rounded-2xl bg-border" />
        </div>
        <div className="flex w-full flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            <div className="h-6 w-16 animate-pulse rounded-full bg-border" />
            <div className="h-6 w-20 animate-pulse rounded-full bg-border" />
          </div>
          <div className="h-10 w-3/4 animate-pulse rounded-xl bg-border" />
          <div className="h-4 w-64 animate-pulse rounded-full bg-border" />
          <div className="h-28 w-full animate-pulse rounded-2xl bg-border" />
          <div className="flex gap-2.5">
            <div className="h-10 w-24 animate-pulse rounded-full bg-border" />
            <div className="h-10 w-24 animate-pulse rounded-full bg-border" />
          </div>
        </div>
      </div>
    </div>
  );
}