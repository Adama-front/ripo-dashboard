import { LucideIcon } from "lucide-react";

type Trend = "up" | "down";
export interface CardDataState {
  title: string;
  value: string | number;
  trend: Trend;
  trendValue: string;
  subtitle: string;
  icon: LucideIcon;
}
