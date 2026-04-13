import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  hover?: boolean;
  className?: string;
}

export function Card({ children, hover = false, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-action-border bg-action-card p-6",
        hover &&
          "transition-shadow duration-200 hover:shadow-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}
