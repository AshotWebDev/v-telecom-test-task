import React from "react";
import PieChartCard from "../../molecules/PieChartCard/PieChartCard";
import AreaChartCard from "../../molecules/AreaChartCard/AreaChartCard";
import BarChartCard from "../../molecules/BarChartCard/BarChartCard";

function ChartSection() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 auto-rows-[500px] pt-4">
      <div className="h-full">
        <PieChartCard />
      </div>

      <div className="md:col-span-3 lg:col-span-2 h-full">
        <AreaChartCard />
      </div>

      <div className="md:col-span-3 lg:col-span-1 h-full">
        <BarChartCard />
      </div>
    </div>
  );
}

export default ChartSection;
