import { FormSkeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div>
      <div className="h-8 w-48 bg-zinc-800 rounded animate-pulse mb-6" />
      <FormSkeleton />
    </div>
  );
}
