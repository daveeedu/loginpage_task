import { cn } from '@/utils/cn';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

export default function Skeleton({
  className,
  variant = 'text',
  width,
  height,
}: SkeletonProps) {
  const variantStyles = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-xl',
  };

  return (
    <div
      className={cn('animate-pulse bg-gray-200', variantStyles[variant], className)}
      style={{ width, height }}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-[#E2E2E2] p-6 shadow-sm">
      <Skeleton variant="circular" width={80} height={80} className="mx-auto mb-4" />
      <Skeleton className="w-32 mx-auto mb-2" />
      <Skeleton className="w-48 mx-auto mb-1" />
      <Skeleton className="w-24 mx-auto" />
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="p-8 space-y-6">
      <Skeleton className="w-64 h-8" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} variant="rectangular" height={120} />
        ))}
      </div>
      <Skeleton variant="rectangular" height={300} />
    </div>
  );
}
