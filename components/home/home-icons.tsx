import {
  BarChart3,
  Activity,
  CalendarDays,
  ShieldCheck,
  Lock,
  FlaskConical,
  Gauge,
  Beaker,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FloatingIconKey, TrustIconKey, TrackingIconKey } from "@/data/home";

export const trustIconMap: Record<TrustIconKey, LucideIcon> = {
  "shield-check": ShieldCheck,
  lock: Lock,
  flask: FlaskConical,
};

export const floatingIconMap: Record<FloatingIconKey, LucideIcon> = {
  "bar-chart-3": BarChart3,
  activity: Activity,
  "calendar-days": CalendarDays,
};

export const trackingIconMap: Record<TrackingIconKey, LucideIcon> = {
  gauge: Gauge,
  flask: FlaskConical,
  beaker: Beaker,
  sparkles: Sparkles,
};
