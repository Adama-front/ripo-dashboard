import { stats } from "@/src/infrastructure/mocks/stats";
import { CardStats } from "@/src/presentation/components/home/CardStats";
import { ChartAreaInteractive } from "@/src/presentation/components/home/ChartAreaInteractive";
import React from "react";

const DashboardPage = () => {
  return (
    <div className="flex flex-col gap-5">
      <CardStats data={stats} />
      <ChartAreaInteractive />
    </div>
  );
};

export default DashboardPage;
