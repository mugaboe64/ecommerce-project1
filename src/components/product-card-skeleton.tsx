import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProductCardSkeletonProps {
  variant?: "default" | "minimal";
}

export function ProductCardSkeleton({
  variant = "default",
}: ProductCardSkeletonProps) {
  const isMinimal = variant === "minimal";

  return (
    <Card
      className={cn(
        "relative w-full overflow-hidden gap-0 py-0",
        isMinimal && "border-none bg-transparent shadow-none"
      )}
    >
      <Skeleton
        className={cn("aspect-square w-full", isMinimal && "rounded-xl mb-2")}
      />
      <CardContent
        className={cn(isMinimal ? "px-2 py-2 space-y-1" : "p-3 space-y-2")}
      >
        <Skeleton className={cn("h-4 w-3/4", isMinimal && "h-3.5")} />
        {!isMinimal && (
          <div className="space-y-1">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-2/3" />
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-3 w-8" />
        </div>
        {!isMinimal && (
          <div className="pt-2 flex gap-2">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-10" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
