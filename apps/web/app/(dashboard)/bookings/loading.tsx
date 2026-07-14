export default function Loading() {
  return (
    <div className="space-y-4">
      <div className="h-10 w-60 animate-pulse rounded bg-slate-200" />

      <div className="grid gap-4 md:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-28 animate-pulse rounded-2xl bg-slate-200"
          />
        ))}
      </div>

      <div className="h-96 animate-pulse rounded-2xl bg-slate-200" />
    </div>
  );
}