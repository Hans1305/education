import { Skeleton } from "@/components/ui/skeleton"

export function DashboardSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 animate-pulse">
      <header className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <Skeleton className="h-10 w-72 mb-2" />
            <Skeleton className="h-6 w-48" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
      </header>

      <section className="mb-12">
        <div className="border rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-6 w-1/4" />
            </div>
            <Skeleton className="h-4 w-full mb-4" />
             <div className="flex justify-between">
                {[...Array(10)].map((_, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                        <Skeleton className="h-16 w-16 rounded-full" />
                        <Skeleton className="h-4 w-12" />
                    </div>
                ))}
             </div>
        </div>
      </section>

      <section className="mb-12">
        <Skeleton className="h-8 w-64 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="border rounded-lg">
                <div className="p-4 bg-gray-200 h-28 rounded-t-lg">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2 mt-2" />
                </div>
                <div className="p-4">
                    <Skeleton className="h-4 w-1/4 mb-4" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-8 w-full mt-4" />
                </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
