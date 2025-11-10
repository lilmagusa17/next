import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AppCardProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  noPadding?: boolean;
};

export default function AppCard({
  children,
  className,
  innerClassName,
  noPadding = false,
}: AppCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-shadow hover:shadow-md",
        className
      )}
      data-cy="app-card"
    >
      <div
        className={cn(
          "rounded-[18px]",
          noPadding ? undefined : "p-6 md:p-7",
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}
