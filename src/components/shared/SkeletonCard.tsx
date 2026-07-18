import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export function SkeletonCard() {
  return (
    <Card className="bg-glass backdrop-blur-md border border-white/8 rounded-xl h-[260px] flex flex-col relative overflow-hidden">
      {/* Shimmer effect overlay */}
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent z-10" />
      
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <div className="flex flex-col gap-4">
          <div className="h-6 w-20 bg-surface rounded animate-pulse" />
          <div className="flex gap-3">
            <div className="h-10 w-10 bg-surface rounded-lg animate-pulse" />
            <div className="flex flex-col gap-2">
              <div className="h-5 w-32 bg-surface rounded animate-pulse" />
              <div className="h-3 w-20 bg-surface rounded animate-pulse" />
            </div>
          </div>
        </div>
        <div className="h-6 w-6 bg-surface rounded-full animate-pulse" />
      </CardHeader>
      
      <CardContent className="flex-1">
        <div className="flex flex-col gap-2 mt-4">
          <div className="h-3 w-full bg-surface rounded animate-pulse" />
          <div className="h-3 w-4/5 bg-surface rounded animate-pulse" />
        </div>
      </CardContent>
      
      <CardFooter className="pt-4 border-t border-white/5 flex justify-between">
        <div className="h-6 w-16 bg-surface rounded-full animate-pulse" />
        <div className="h-4 w-24 bg-surface rounded animate-pulse" />
      </CardFooter>
    </Card>
  );
}
