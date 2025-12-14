import React, { useState, useContext } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from "recharts";
import { barChartData } from "@/data/chartsData";
import { ThemeContext } from "@/contexts/ThemeProvider";

function BarChartCard() {
  const [activeIndex, setActiveIndex] = useState(null);
  const { mode } = useContext(ThemeContext);

  return (
    <div className="bg-white dark:bg-[#2A3142] rounded-md shadow-sm p-6 w-full h-full transition-colors duration-300">
      <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Monthly Earnings
      </h3>

      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="text-xl font-bold text-gray-900 dark:text-gray-100">
            $2548
          </div>
          <div className="text-sm text-gray-400 dark:text-gray-300 mt-1">
            Marketplace
          </div>
        </div>

        <div className="text-right">
          <div className="text-xl font-bold text-gray-900 dark:text-gray-100">
            $6985
          </div>
          <div className="text-sm text-gray-400 dark:text-gray-300 mt-1">
            Total Income
          </div>
        </div>
      </div>

      <div className="h-[80%]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barChartData} barCategoryGap="25%">
            <CartesianGrid
              vertical={false}
              stroke={mode === "dark" ? "#374151" : "#f1f5f9"}
            />

            <XAxis
              dataKey="year"
              interval={0}
              angle={-45}
              textAnchor="end"
              height={50}
              tick={{
                fill: mode === "dark" ? "#9ca3af" : "#94a3b8",
                fontSize: 11,
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              domain={[0, 240]}
              ticks={[0, 60, 120, 180, 240]}
              tick={{
                fill: mode === "dark" ? "#9ca3af" : "#94a3b8",
                fontSize: 12,
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              cursor={{ fill: "transparent" }}
              formatter={(value) => [`${value}`, "Series A"]}
              labelStyle={{
                fontWeight: 600,
                color: mode === "dark" ? "#ffffff" : "#1f2937",
              }}
              contentStyle={{
                backgroundColor: mode === "dark" ? "#1f2937" : "#ffffff",
                color: mode === "dark" ? "#ffffff" : "red",
                border: "none",
                fontWeight: 600,
              }}
              itemStyle={{
                color: mode === "dark" ? "#9ca3af" : "#94a3b8",
                fontSize: 12,
              }}
            />

            <Bar
              dataKey="blue"
              stackId="a"
              barSize={18}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <Bar
                dataKey="gray"
                stackId="a"
                barSize={18}
                fill={mode === "dark" ? "#4b5563" : "#e5e7eb"}
                isAnimationActive={false}
                style={{ pointerEvents: "none" }}
              />
              {barChartData.map((_, index) => (
                <Cell
                  key={index}
                  fill={
                    index === activeIndex
                      ? mode === "dark"
                        ? "#22d3ee"
                        : "#0891b2"
                      : mode === "dark"
                      ? "#0e7490"
                      : "#06b6d4"
                  }
                  onMouseEnter={() => setActiveIndex(index)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default BarChartCard;
