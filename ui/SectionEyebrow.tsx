import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

type SectionEyebrowProps = HTMLAttributes<HTMLParagraphElement> & {
  children: ReactNode;
};

export function SectionEyebrow({ className, children, ...props }: SectionEyebrowProps) {
  return (
    <p className={cn("text-xs font-bold uppercase", className)} {...props}>
      {children}
    </p>
  );
}
