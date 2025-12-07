export default function Loading() {
  return (
    <div>
      <div className="h-8 w-48 bg-zinc-800 rounded animate-pulse mb-6" />
      <div className="h-4 w-96 bg-zinc-800 rounded animate-pulse mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="border border-zinc-800 rounded-lg overflow-hidden"
          >
            <div className="h-40 bg-zinc-800 animate-pulse" />
            <div className="p-4 space-y-3">
              <div className="h-5 w-24 bg-zinc-800 rounded animate-pulse" />
              <div className="h-10 w-full bg-zinc-800 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
