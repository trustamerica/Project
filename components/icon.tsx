import {
  Construction,
  Gauge,
  Globe,
  HandCoins,
  HardHat,
  HeartHandshake,
  HeartPulse,
  Landmark,
  Lock,
  Milestone,
  Rocket,
  ShieldCheck,
  Split,
  Sunset,
  Ticket,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  gauge: Gauge,
  globe: Globe,
  "shield-check": ShieldCheck,
  "trending-up": TrendingUp,
  zap: Zap,
  "hand-coins": HandCoins,
  split: Split,
  lock: Lock,
  "heart-pulse": HeartPulse,
  ticket: Ticket,
  "hard-hat": HardHat,
  rocket: Rocket,
  "user-heart": HeartHandshake,
  construction: Construction,
  bridge: Milestone,
  sunset: Sunset,
  landmark: Landmark,
};

export function PolicyIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Landmark;
  return <Icon className={className} aria-hidden="true" />;
}
