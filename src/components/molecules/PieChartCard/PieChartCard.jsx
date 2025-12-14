import React, { useContext } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { pieData } from "@/data/chartsData";
import { ThemeContext } from "@/contexts/ThemeProvider";

const PieChartCard = () => {
  const { mode } = useContext(ThemeContext);

  return (
    <div className="bg-white dark:bg-[#2A3142] rounded-md  px-6 py-8 h-full flex flex-col transition-colors duration-300">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 text-center">
        Monthly Earnings
      </h3>

      <div className="flex justify-center gap-8 mb-6 text-2xl font-bold">
        <span className="text-gray-900 dark:text-gray-100">
          $56241
          <span className="text-sm font-normal text-gray-600 dark:text-gray-300 block">
            Marketplace
          </span>
        </span>
        <span className="text-gray-900 dark:text-gray-100">
          $23651
          <span className="text-sm font-normal text-gray-600 dark:text-gray-300 block">
            Total Income
          </span>
        </span>
      </div>

      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={110}
              paddingAngle={4}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: mode === "dark" ? "#1f2937" : "#ffffff",
                color: mode === "dark" ? "#f3f4f6" : "#1f2937",
                border: "none",
                fontWeight: 600,
              }}
              labelStyle={{ fontWeight: 600, color: mode === "dark" ? "#fff" : "#1f2937" }}
              itemStyle={{color: mode === "dark" ? "#fff" : "#1f2937" }}
            />
            <Legend
              verticalAlign="bottom"
              height={56}
              wrapperStyle={{ color: mode === "dark" ? "#f3f4f6" : "#1f2937" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PieChartCard;
