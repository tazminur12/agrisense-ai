import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-krishi-mist dark:bg-krishi-dark-border",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
