import { CardDataState } from "@/src/shared/types/CardDataState";
import { Activity, ChartBar, UserCheck, Users } from "lucide-react";

export const stats: CardDataState[] = [
  {
    title: "Total Revenue",
    value: "$1,250.00",
    trend: "up",
    trendValue: "+12.5%",
    subtitle: "Trending up this month",
    icon: ChartBar,
  },
  {
    title: "New Customers",
    value: "1,234",
    trend: "down",
    trendValue: "-20%",
    subtitle: "Down 20% this period",
    icon: Users,
  },
  {
    title: "Active Accounts",
    value: "45,678",
    trend: "up",
    trendValue: "+12.5%",
    subtitle: "Strong user retention",
    icon: UserCheck,
  },
  {
    title: "Growth Rate",
    value: "4.5%",
    trend: "up",
    trendValue: "+4.5%",
    subtitle: "Steady performance increase",
    icon: Activity,
  },
];
