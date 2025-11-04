import { IconTrendingUp, IconTrendingDown } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CardDataState } from "@/src/shared/types/CardDataState";
import { cn } from "@/lib/utils";

interface SectionCardsProps {
  data: CardDataState[];
}

export function CardStats({ data }: SectionCardsProps) {
  return (
    <div className="grid grid-cols-4 gap-5">
      {data.map((card, index) => {
        const Icon = card.trend === "up" ? IconTrendingUp : IconTrendingDown;
        const MainIcon = card.icon;

        return (
          <Card key={index} className="group" data-slot="card">
            <CardHeader>
              <div className="flex items-center gap-2">
                {" "}
                <div
                  className={cn(
                    " rounded-full w-9 h-9 flex items-center justify-center overflow-hidden",
                    card.trend === "up"
                      ? "text-primary bg-primary/20"
                      : "text-red-800 bg-red-800/20"
                  )}
                >
                  <MainIcon
                    size={20}
                    className="group-hover:scale-110 duration-300 transition-transform"
                  />
                </div>
                <CardDescription className="text-base">
                  {card.title}
                </CardDescription>
              </div>

              <div className="flex flex-col gap-2">
                {" "}
                <div className="flex items-center justify-between">
                  {" "}
                  <CardTitle
                    className={cn(
                      "text-3xl",
                      card.trend === "up" ? "text-primary" : "text-red-800"
                    )}
                  >
                    {card.value}
                  </CardTitle>
                  <Badge
                    variant="outline"
                    className={cn(
                      "border-none",
                      card.trend === "up"
                        ? "text-primary bg-primary/20"
                        : "text-red-800 bg-red-800/20"
                    )}
                  >
                    <Icon />
                    {card.trendValue}
                  </Badge>
                </div>
                <span className="text-xs"> {card.subtitle}</span>
              </div>
            </CardHeader>
          </Card>
        );
      })}
    </div>
  );
}
