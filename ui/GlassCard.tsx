import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function GlassCard({ className, children, ...props }: GlassCardProps) {
  return (
    <div className={cn(className)} {...props}>
      {children}
    </div>
  );
}
