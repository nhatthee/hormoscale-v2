"use client";

import { cn } from "@/lib/utils";
import {
  BarChart3,
  BookOpen,
  Calculator,
  FileText,
  LineChart,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type NavLinkItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  href: "/calculator";
};

type NavDisabledItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  disabled: true;
};

type NavConfigItem = NavLinkItem | NavDisabledItem;

const navItems: NavConfigItem[] = [
  { id: "calculator", label: "Calculator", icon: Calculator, href: "/calculator" },
  { id: "reports", label: "Reports", icon: FileText, disabled: true },
  { id: "tracking", label: "Tracking", icon: LineChart, disabled: true },
  { id: "resources", label: "Resources", icon: BookOpen, disabled: true },
];

function isCalculatorRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return pathname === "/calculator" || pathname.startsWith("/calculator/");
}

function desktopNavItemClass(active: boolean, disabled?: boolean) {
  return cn(
    "group relative flex w-full flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 text-[10px] font-semibold tracking-wide transition-all duration-200",
    active
      ? [
          "border border-[rgba(165,180,252,0.35)] bg-[rgba(99,102,241,0.18)] text-white",
          "shadow-[0_0_20px_rgba(99,102,241,0.25),inset_0_1px_0_rgba(255,255,255,0.08)]",
          "backdrop-blur-md",
        ]
      : disabled
        ? "cursor-not-allowed border border-transparent text-[#64748B] opacity-55"
        : "border border-transparent text-[#94A3B8] hover:border-[rgba(165,180,252,0.2)] hover:bg-[rgba(99,102,241,0.08)] hover:text-[#E2E8F0] hover:shadow-[0_0_16px_rgba(99,102,241,0.12)]",
  );
}

function mobileBottomNavItemClass(active: boolean, disabled?: boolean) {
  return cn(
    "relative flex min-h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 transition-all duration-200",
    active
      ? [
          "text-[#E0E7FF]",
          "bg-[rgba(99,102,241,0.14)]",
          "shadow-[0_0_14px_rgba(99,102,241,0.2),inset_0_1px_0_rgba(255,255,255,0.06)]",
        ]
      : disabled
        ? "cursor-not-allowed text-[#64748B] opacity-70"
        : "text-[#94A3B8] active:bg-[rgba(99,102,241,0.08)]",
  );
}

function NavIconWrap({
  active,
  disabled,
  mobile,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  mobile?: boolean;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "grid place-items-center rounded-lg transition-colors duration-200",
        mobile ? "size-8" : "size-9",
        active
          ? mobile
            ? "bg-[rgba(255,255,255,0.12)] text-[#C7D2FE]"
            : "bg-[rgba(255,255,255,0.1)] text-[#C7D2FE]"
          : disabled
            ? "bg-[rgba(255,255,255,0.03)] text-inherit"
            : "bg-[rgba(255,255,255,0.04)] text-inherit group-hover:bg-[rgba(99,102,241,0.12)] group-hover:text-[#A5B4FC]",
      )}
    >
      {children}
    </span>
  );
}

function SidebarNavItem({
  item,
  isActive,
  layout,
}: {
  item: NavConfigItem;
  isActive: boolean;
  layout: "sidebar" | "bottom";
}) {
  const Icon = item.icon;
  const isBottom = layout === "bottom";
  const disabled = "disabled" in item;

  const content = isBottom ? (
    <>
      {isActive ? (
        <span
          className="absolute inset-x-2 top-0 h-0.5 rounded-full bg-[#A5B4FC] shadow-[0_0_6px_rgba(165,180,252,0.7)]"
          aria-hidden
        />
      ) : null}
      <NavIconWrap active={isActive} disabled={disabled} mobile>
        <Icon className="size-[17px]" strokeWidth={1.75} aria-hidden />
      </NavIconWrap>
      <span className="max-w-full truncate text-center text-[10px] font-semibold leading-tight">
        {item.label}
      </span>
      {disabled ? (
        <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
          Soon
        </span>
      ) : null}
    </>
  ) : (
    <>
      {isActive ? (
        <span
          className="absolute -left-0.5 top-1/2 h-8 w-0.5 -translate-y-1/2 rounded-full bg-[#A5B4FC] shadow-[0_0_8px_rgba(165,180,252,0.8)]"
          aria-hidden
        />
      ) : null}
      <NavIconWrap active={isActive} disabled={disabled}>
        <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
      </NavIconWrap>
      <span className="hidden lg:block">{item.label}</span>
      {disabled ? (
        <span className="hidden text-[8px] font-medium uppercase tracking-wider text-[#64748B] lg:block">
          Soon
        </span>
      ) : null}
    </>
  );

  const className = isBottom
    ? mobileBottomNavItemClass(isActive, disabled)
    : desktopNavItemClass(isActive, disabled);

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={`${item.label} — coming soon`}
        title={`${item.label} — coming soon`}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      href={item.href}
      scroll={false}
      prefetch={isActive ? false : undefined}
      aria-current={isActive ? "page" : undefined}
      title={item.label}
      className={cn(className, !isBottom && "group")}
      onClick={(e) => {
        if (isActive) {
          e.preventDefault();
        }
      }}
    >
      {content}
    </Link>
  );
}

function SettingsControl({ layout }: { layout: "sidebar" | "bottom" }) {
  const isBottom = layout === "bottom";
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      title="Settings — coming soon"
      className={cn(
        isBottom
          ? mobileBottomNavItemClass(false, true)
          : "flex cursor-not-allowed flex-col items-center gap-1.5 rounded-xl border border-transparent px-2 py-2.5 text-[10px] font-semibold text-[#64748B] opacity-55",
      )}
      onClick={(e) => e.preventDefault()}
    >
      <NavIconWrap active={false} disabled mobile={isBottom}>
        <Settings className="size-[17px]" strokeWidth={1.75} aria-hidden />
      </NavIconWrap>
      <span
        className={cn(
          "font-semibold",
          isBottom ? "text-center text-[10px]" : "hidden lg:block",
        )}
      >
        Settings
      </span>
      {isBottom ? (
        <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
          Soon
        </span>
      ) : null}
    </button>
  );
}

export default function CalculatorSidebar() {
  const pathname = usePathname();
  const onCalculator = isCalculatorRoute(pathname);

  return (
    <>
      <aside className="hidden min-h-screen w-[72px] shrink-0 flex-col border-r border-[#1E293B] bg-[#0F111A] lg:flex xl:w-[88px]">
        <div className="flex flex-col items-center px-2 pb-4 pt-5">
          <Link
            href="/calculator"
            scroll={false}
            className="mb-6 grid size-10 place-items-center rounded-xl border border-[rgba(165,180,252,0.25)] bg-[rgba(99,102,241,0.15)] text-[#A5B4FC] shadow-[0_0_16px_rgba(99,102,241,0.15)] transition hover:shadow-[0_0_20px_rgba(99,102,241,0.25)]"
            aria-label="Calculator hub"
          >
            <BarChart3 className="size-5" strokeWidth={1.75} aria-hidden />
          </Link>
          <nav className="flex w-full flex-col gap-1.5" aria-label="Calculator hub">
            {navItems.map((item) => (
              <SidebarNavItem
                key={item.id}
                item={item}
                isActive={item.id === "calculator" && onCalculator}
                layout="sidebar"
              />
            ))}
          </nav>
        </div>
        <div className="mt-auto flex flex-col items-center px-2 pb-5">
          <SettingsControl layout="sidebar" />
        </div>
      </aside>

      <nav
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#1E293B] bg-[#0F111A]/97 px-1 py-1.5 backdrop-blur-lg lg:hidden"
        aria-label="Calculator hub"
        style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-lg items-stretch justify-between gap-0.5">
          {navItems.map((item) => (
            <SidebarNavItem
              key={item.id}
              item={item}
              isActive={item.id === "calculator" && onCalculator}
              layout="bottom"
            />
          ))}
          <SettingsControl layout="bottom" />
        </div>
      </nav>
    </>
  );
}
