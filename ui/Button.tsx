import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "header";

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center gap-2.5 rounded-full bg-[#35108C] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(53,16,140,0.28)] transition hover:-translate-y-0.5 hover:bg-[#3B0F9E]",
  secondary:
    "inline-flex items-center justify-center gap-2.5 rounded-full border border-[rgb(120,90,220,0.22)] bg-white/80 px-7 py-3.5 text-sm font-semibold text-[#15104A] shadow-[0_8px_30px_rgba(53,16,140,0.06)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white",
  header:
    "hidden items-center gap-2 rounded-full bg-[#35108C] px-6 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_28px_rgba(53,16,140,0.25)] transition hover:bg-[#3B0F9E] md:inline-flex",
};

type ButtonProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
};

export function Button({ className, variant = "primary", children, href, ...props }: ButtonProps) {
  return (
    <a href={href} className={cn(variantClass[variant], className)} {...props}>
      {children}
    </a>
  );
}
